import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { run, encryptText, decryptText, auditPlugins, createPowChallenge, verifyPowChallenge, solvePowChallenge, generateCsrfToken, verifyCsrfToken } from '../cli.mjs';

async function capture(args) {
  const original = console.log; const exit = process.exitCode; let output = '';
  console.log = message => { output += message + '\n'; };
  process.exitCode = 0;
  try { await run(['node', 'total-recall', 'security', ...args, '--json']); return { report: JSON.parse(output), exit: process.exitCode }; }
  finally { console.log = original; process.exitCode = exit; }
}
test('status lists machine and fleet functionality without credential or health claims', async () => {
  const { report } = await capture(['status']);
  assert.ok(report.active_suite.includes('machine'));
  assert.ok(report.active_suite.includes('fleet'));
  assert.equal(report.master_key_state, 'not-checked; use token status');
});
test('authenticated encryption rejects tampering and wrong passphrases', () => {
  const encrypted = encryptText('fixture-only-payload', 'fixture-only-key-material-123456789');
  assert.equal(decryptText(encrypted.encoded, 'fixture-only-key-material-123456789'), 'fixture-only-payload');
  assert.throws(() => decryptText(encrypted.encoded, 'wrong-key'));
  assert.throws(() => decryptText(encrypted.encoded.slice(0, -2) + '00', 'fixture-only-key-material-123456789'));
});
test('probe requires an actual target and cannot fabricate HTTP 200', async () => {
  const { report, exit } = await capture(['probe']);
  assert.equal(exit, 1); assert.equal(report.status, 'failed'); assert.equal(report.ok, undefined);
});
test('probe checks actual HTTPS response and missing headers', async () => {
  const original = globalThis.fetch; let observed;
  globalThis.fetch = async (url, options) => { observed = { url, options }; return new Response(null, { status: 403, headers: { 'x-content-type-options': 'nosniff' } }); };
  try {
    const { report, exit } = await capture(['probe', '--url', 'https://example.test']);
    assert.equal(report.status, 403); assert.equal(report.ok, false); assert.equal(exit, 1);
    assert.equal(report.security_headers['content-security-policy'], false);
    assert.equal(observed.options.redirect, 'error');
  } finally { globalThis.fetch = original; }
});
test('plugin audit inspects explicit installed fixture and refuses manifest pseudo hardening', async t => {
  const cwd = process.cwd(); const home = process.env.HOME;
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'security-plugin-fixture-'));
  t.after(() => { process.chdir(cwd); if (home === undefined) delete process.env.HOME; else process.env.HOME = home; fs.rmSync(root, { recursive: true, force: true }); });
  const plugin = path.join(root, '.agent/skills/total-recall/plugins/example'); fs.mkdirSync(plugin, { recursive: true });
  fs.writeFileSync(path.join(plugin, 'plugin.json'), JSON.stringify({ id: 'example', deploy: { access_grants: [] } }));
  process.chdir(root); process.env.HOME = root;
  assert.equal(auditPlugins()[0].status, 'vulnerable');
  assert.throws(() => auditPlugins({ harden: true }));
  const { report, exit } = await capture(['plugins']);
  assert.equal(report.status, 'at-risk'); assert.equal(exit, 1);
  assert.equal(JSON.parse(fs.readFileSync(path.join(plugin, 'plugin.json'))).auth, undefined);
});
test('missing scan target and unsafe credential argv fail closed', async () => {
  assert.equal((await capture(['scan', '/does-not-exist/security-fixture'])).exit, 1);
  assert.equal((await capture(['encrypt', '--passphrase', 'example-only'])).exit, 1);
  assert.equal((await capture(['secure-all', '--apply'])).exit, 1);
});
test('ambient master key cannot bypass an unavailable auth plugin', async t => {
  const previousKey = process.env.SECURITY_MASTER_KEY;
  const previousRoot = process.env.TR_PACKAGE_ROOT;
  t.after(() => {
    if (previousKey === undefined) delete process.env.SECURITY_MASTER_KEY; else process.env.SECURITY_MASTER_KEY = previousKey;
    if (previousRoot === undefined) delete process.env.TR_PACKAGE_ROOT; else process.env.TR_PACKAGE_ROOT = previousRoot;
  });
  process.env.SECURITY_MASTER_KEY = 'EXAMPLE_AMBIENT_CANARY_123456789012345';
  process.env.TR_PACKAGE_ROOT = '/nonexistent/security-test-owner';
  const { report, exit } = await capture(['token', 'status']);
  assert.equal(exit, 1);
  assert.equal(report.status, 'failed');
  assert.ok(!JSON.stringify(report).includes('EXAMPLE_AMBIENT_CANARY'));
});
test('signing uses auth owner, binds CSRF to a session and rejects tampered challenges', async t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'security-auth-contract-'));
  const previous = process.env.TR_PACKAGE_ROOT;
  t.after(() => { if (previous === undefined) delete process.env.TR_PACKAGE_ROOT; else process.env.TR_PACKAGE_ROOT = previous; fs.rmSync(root, { recursive: true, force: true }); });
  fs.mkdirSync(path.join(root, 'src/core'), { recursive: true });
  fs.writeFileSync(path.join(root, 'src/core/plugin-runtime.mjs'), `export async function loadPluginModule(id, name) { if (id !== 'auth' || name !== 'secrets-store') throw new Error('wrong owner'); return { defaultBrainDir: () => 'fixture-brain', getSecret: async () => ({ found: true, value: 'fixture-only-signing-key-123456789012345678' }) }; }`);
  process.env.TR_PACKAGE_ROOT = root;
  const puzzle = await createPowChallenge(1);
  const solution = solvePowChallenge(puzzle.salt, puzzle.difficulty);
  assert.equal((await verifyPowChallenge(puzzle.salt, 1, puzzle.expires, puzzle.signature, solution.nonce)).valid, true);
  assert.equal((await verifyPowChallenge(puzzle.salt, 1, puzzle.expires, '0'.repeat(64), solution.nonce)).valid, false);
  await assert.rejects(createPowChallenge(100));
  const token = await generateCsrfToken('session-one');
  assert.equal(await verifyCsrfToken(token, 'session-one'), true);
  assert.equal(await verifyCsrfToken(token, 'session-two'), false);
  assert.equal(await verifyCsrfToken(token, ''), false);
});
