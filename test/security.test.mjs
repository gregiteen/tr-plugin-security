import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createServer } from 'node:http';
import { once } from 'node:events';
import { run, encryptText, decryptText, auditPlugins, createPowChallenge, verifyPowChallenge, solvePowChallenge, generateCsrfToken, verifyCsrfToken, createSiteShield } from '../cli.mjs';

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
  assert.ok(report.active_suite.includes('network'));
  assert.equal(report.host_platform, process.platform);
  assert.equal(report.master_key_state, 'not-checked; use token status');
});
test('read-only Network rejects permission repair before collecting evidence', async () => {
  const { report, exit } = await capture(['network', '--apply-permissions']);
  assert.equal(exit, 1);
  assert.equal(report.status, 'failed');
  assert.match(report.error, /read-only/);
  assert.equal(report.remediation, undefined);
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
  const cwd = process.cwd();
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'security-plugin-fixture-'));
  const previousRoot = process.env.TR_PACKAGE_ROOT;
  t.after(() => {
    process.chdir(cwd);
    if (previousRoot === undefined) delete process.env.TR_PACKAGE_ROOT; else process.env.TR_PACKAGE_ROOT = previousRoot;
    fs.rmSync(root, { recursive: true, force: true });
  });
  const plugin = path.join(root, 'installed/example'); fs.mkdirSync(plugin, { recursive: true });
  const manifest = { id: 'example', secrets: [{ key: 'FIXTURE_SECRET' }] };
  fs.writeFileSync(path.join(plugin, 'plugin.json'), JSON.stringify(manifest));
  fs.mkdirSync(path.join(root, 'src/core'), { recursive: true });
  fs.writeFileSync(path.join(root, 'src/core/plugin-loader.mjs'), `export function discoverPlugins() { return ${JSON.stringify([{ id: 'example', manifest, dir: plugin, scope: 'project', valid: true }])} }`);
  process.env.TR_PACKAGE_ROOT = root;
  process.chdir(root);
  assert.equal((await auditPlugins())[0].status, 'vulnerable');
  await assert.rejects(() => auditPlugins({ harden: true }));
  const { report, exit } = await capture(['plugins']);
  assert.equal(report.status, 'at-risk'); assert.equal(exit, 1);
  assert.equal(report.plugins[0].path, plugin);
  assert.equal(JSON.parse(fs.readFileSync(path.join(plugin, 'plugin.json'))).auth, undefined);
});
test('missing scan target and unsafe credential argv fail closed', async () => {
  assert.equal((await capture(['scan', '/does-not-exist/security-fixture'])).exit, 1);
  assert.equal((await capture(['encrypt', '--passphrase', 'example-only'])).exit, 1);
  assert.equal((await capture(['decrypt', 'fixture-only-payload'])).exit, 1);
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
  fs.writeFileSync(path.join(root, 'src/core/plugin-runtime.mjs'), `export async function loadPluginModule(id, name) { if (id !== 'auth') throw new Error('wrong owner'); if (name === 'host-secrets-store') return { hostSecretsBrainDir: () => 'fixture-brain' }; if (name !== 'secrets-store') throw new Error('wrong store'); return { getSecret: async (brain) => { if (brain !== 'fixture-brain') throw new Error('wrong brain'); return { found: true, value: 'fixture-only-signing-key-123456789012345678' }; } }; }`);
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

  let effects = 0;
  let shield;
  const server = createServer((req, res) => shield(req, res, () => { effects++; res.end('application effect'); }));
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => new Promise(resolve => server.close(resolve)));
  const origin = `http://127.0.0.1:${server.address().port}`;
  shield = await createSiteShield({
    origin, difficulty: 1, maxRequests: 12,
    getSessionId: req => ({ 'session=one': 'one', 'session=two': 'two' })[req.headers.cookie] ?? null,
    getBotSignals: req => ({ honeypot: req.headers['x-fixture-honeypot'] }),
  });
  const submit = (headers = {}, pathname = '/submit') => fetch(origin + pathname, { method: 'POST', headers });
  const rejected = await submit({ cookie: 'session=one' });
  assert.equal(rejected.status, 403);
  assert.equal(rejected.headers.get('x-frame-options'), 'DENY');
  assert.match(rejected.headers.get('content-security-policy'), /frame-ancestors 'none'/);
  assert.equal(rejected.headers.get('strict-transport-security'), 'max-age=31536000');
  const csrf = await fetch(origin + '/_security/csrf', { headers: { cookie: 'session=one' } });
  assert.equal(csrf.status, 200);
  assert.equal(csrf.headers.get('cache-control'), 'no-store');
  const { token: boundToken } = await csrf.json();
  assert.equal((await submit({ cookie: 'session=two', 'x-csrf-token': boundToken })).status, 403);
  assert.equal((await submit({ cookie: 'session=one', 'x-csrf-token': boundToken, origin: 'https://foreign.test' })).status, 403);
  assert.equal((await submit({ cookie: 'session=one', 'x-csrf-token': boundToken })).status, 200);
  const blocked = await submit({ 'x-fixture-honeypot': 'filled' });
  assert.equal(blocked.status, 403);
  assert.match((await blocked.json()).error, /Automated/);
  const challenged = await submit();
  assert.equal(challenged.status, 403);
  const { challenge } = await challenged.json();
  const nonce = solvePowChallenge(challenge.salt, challenge.difficulty).nonce;
  const proof = [challenge.salt, challenge.difficulty, challenge.expires, challenge.signature, nonce].join(':');
  assert.equal((await submit({ 'x-tr-proof': proof }, '/different')).status, 403);
  const outcomes = await Promise.all([submit({ 'x-tr-proof': proof }), submit({ 'x-tr-proof': proof })]);
  assert.deepEqual(outcomes.map(response => response.status).sort(), [200, 403]);
  assert.equal(effects, 2);
  assert.equal((await submit()).status, 403);
  assert.equal((await submit()).status, 403);
  const limited = await submit();
  assert.equal(limited.status, 429);
  assert.ok(Number(limited.headers.get('retry-after')) > 0);
});

test('site-audit cannot pass a bad header or unavailable response and redacts invalid URLs', async () => {
  const original = globalThis.fetch;
  let calls = 0;
  globalThis.fetch = async () => { calls++; return new Response(null, { status: 200, headers: { 'strict-transport-security': 'max-age=0' } }); };
  try {
    const bad = await capture(['site-audit', 'https://site.example.test']);
    assert.equal(bad.exit, 1);
    assert.equal(bad.report.status, 'review-required');
    assert.equal(bad.report.checks.find(item => item.name.includes('Strict-Transport')).status, 'FAIL');
    const invalid = await capture(['site-audit', 'https://fixture:secret-canary@site.example.test']);
    assert.equal(invalid.exit, 1);
    assert.equal(invalid.report.target, null);
    assert.equal(JSON.stringify(invalid.report).includes('secret-canary'), false);
    assert.equal(calls, 1);
  } finally { globalThis.fetch = original; }
});
