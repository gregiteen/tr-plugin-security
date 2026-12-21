import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { auditMachine, auditFleet, hardenSshPermissions, parseListeners } from '../src/machines.mjs';
import { scanSource } from '../src/scanner.mjs';

function fixture(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'security-owner-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  return root;
}
const healthyMac = (command) => ({ ok: true, output: ({
  '/usr/libexec/ApplicationFirewall/socketfilterfw': 'Firewall is enabled. (State = 1)',
  '/usr/bin/fdesetup': 'FileVault is On.',
  '/usr/sbin/spctl': 'assessments enabled',
  '/usr/bin/csrutil': 'System Integrity Protection status: enabled.',
  '/usr/sbin/softwareupdate': 'Automatic check is turned on',
  '/usr/sbin/sshd': 'permitrootlogin no\npasswordauthentication no\npermitemptypasswords no\npubkeyauthentication yes',
  '/usr/sbin/lsof': 'p45\nn127.0.0.1:3000\nn[::1]:3000'
})[command] || '' });

test('clean Mac collector reports actual checks and localhost listener scope', async t => {
  const report = await auditMachine({ platform: 'darwin', home: fixture(t), execute: healthyMac });
  assert.equal(report.status, 'passed');
  assert.equal(report.coverage.complete, true);
  assert.equal(report.listeners.length, 4);
  assert.equal(report.listeners.filter(item => item.protocol === 'udp').length, 2);
  assert.ok(report.listeners.every(item => item.scope === 'loopback'));
});
test('disabled firewall, wildcard listener and missing privilege are not a clean bill', async t => {
  const report = await auditMachine({ platform: 'darwin', home: fixture(t), execute: command => command.includes('socketfilterfw') ? { ok: true, output: 'Firewall is disabled.' } : command.endsWith('lsof') ? { ok: true, output: 'n*:5432' } : { ok: false, reason: 'EACCES' } });
  assert.equal(report.status, 'at-risk');
  assert.equal(report.coverage.complete, false);
  assert.equal(report.listeners[0].scope, 'all-interfaces');
  assert.equal(report.checks.find(check => check.id === 'disk-encryption').state, 'unavailable');
});
test('Linux collector identifies effective unsafe SSH and wildcard TCP binds', async t => {
  const report = await auditMachine({ platform: 'linux', home: fixture(t), execute: command => ({ ok: true, output: command === 'ss' ? 'LISTEN 0 128 0.0.0.0:22 0.0.0.0:*\nLISTEN 0 128 [::1]:3000 [::]:*' : command === '/usr/sbin/sshd' ? 'permitrootlogin yes\npasswordauthentication yes\npermitemptypasswords no\npubkeyauthentication yes' : command === 'ufw' ? 'Status: active' : command === 'findmnt' ? '/dev/mapper/root' : command === 'lsblk' ? 'crypt\ndisk' : 'enabled' }) });
  assert.equal(report.status, 'at-risk');
  assert.equal(report.checks.find(item => item.id === 'disk-encryption').state, 'pass');
  assert.equal(report.listeners[0].port, 22);
  assert.equal(parseListeners('unparseable', 'linux').length, 0);
});
test('unsupported platform is incomplete', async t => {
  const report = await auditMachine({ platform: 'freebsd', home: fixture(t), execute: () => { throw new Error('must not execute'); } });
  assert.equal(report.status, 'incomplete');
  assert.equal(report.coverage.complete, false);
});
test('permission hardening verifies modes and leaves symlink targets untouched', t => {
  const home = fixture(t);
  const ssh = path.join(home, '.ssh'); fs.mkdirSync(ssh, { mode: 0o755 });
  const key = path.join(ssh, 'id_ed25519'); fs.writeFileSync(key, 'fixture-only', { mode: 0o644 });
  const outside = path.join(home, 'outside'); fs.writeFileSync(outside, 'fixture-only', { mode: 0o644 });
  fs.symlinkSync(outside, path.join(ssh, 'id_rsa'));
  const result = hardenSshPermissions({ home });
  assert.equal(result.status, 'verified');
  assert.equal(result.changed, 2);
  assert.equal(fs.statSync(key).mode & 0o777, 0o600);
  assert.equal(fs.statSync(outside).mode & 0o777, 0o644);
  assert.equal(hardenSshPermissions({ home }).changed, 0);
});
test('symlink SSH directory is refused', t => {
  const home = fixture(t); const other = path.join(home, 'other'); fs.mkdirSync(other);
  fs.symlinkSync(other, path.join(home, '.ssh'));
  assert.throws(() => hardenSshPermissions({ home }));
});
test('fleet includes offline and forged reports in missing coverage', async () => {
  const mesh = { isMeshAvailable: () => true, getMeshPeers: () => [{ hostname: 'offline', online: false }, { hostname: 'forged', online: true }], execMeshCommand: async () => ({ exitCode: 0, stdout: JSON.stringify({ schema: 'security-machine/v1', hostname: 'different', checks: [], timestamp: new Date().toISOString() }) }) };
  const report = await auditFleet({ mesh });
  assert.equal(report.coverage.selected, 2);
  assert.equal(report.coverage.observed, 0);
  assert.equal(report.status, 'incomplete');
  await assert.rejects(auditFleet({ mesh, target: 'not-discovered' }));
});
test('fleet accepts a fresh risk report with exit one and rejects stale report', async () => {
  const report = { schema: 'security-machine/v1', hostname: 'peer', status: 'at-risk', checks: [{ id: 'firewall', state: 'fail' }], coverage: { complete: true, total: 1, observed: 1 }, timestamp: new Date().toISOString() };
  const mesh = { isMeshAvailable: () => true, getMeshPeers: () => [{ hostname: 'peer', online: true }], execMeshCommand: async () => ({ hostname: 'peer', exitCode: 1, stdout: JSON.stringify(report) }) };
  assert.equal((await auditFleet({ mesh })).status, 'at-risk');
  report.hostname = 'different-os-name';
  assert.equal((await auditFleet({ mesh })).status, 'at-risk');
  report.status = 'passed';
  assert.equal((await auditFleet({ mesh })).coverage.observed, 0);
  report.status = 'at-risk';
  report.timestamp = '2000-01-01T00:00:00Z';
  assert.equal((await auditFleet({ mesh })).coverage.observed, 0);
});
test('scanner reports unsafe source without leaking matched secrets and fails missing targets', t => {
  const root = fixture(t); const canary = 'EXAMPLE_CANARY_CREDENTIAL_12345678';
  fs.writeFileSync(path.join(root, 'bad.mjs'), `const api_key = '${canary}';\neval(input);\nconst secret = process.env.SERVICE_API_KEY;`);
  const findings = scanSource(root);
  assert.ok(findings.some(item => item.rule === 'embedded-credential'));
  assert.ok(findings.some(item => item.rule === 'ambient-credential-bypass-review'));
  assert.ok(!JSON.stringify(findings).includes(canary));
  assert.throws(() => scanSource(path.join(root, 'missing')));
  fs.unlinkSync(path.join(root, 'bad.mjs')); fs.writeFileSync(path.join(root, 'clean.mjs'), 'export const answer = 42;');
  assert.deepEqual(scanSource(root), []);
});


test('scanner reports oversized files and skips generated brain data instead of aborting', t => {
  const root = fixture(t);
  fs.writeFileSync(path.join(root, 'huge.json'), 'x'.repeat(2097153));
  fs.writeFileSync(path.join(root, 'ok.mjs'), 'eval(input);');
  const derived = path.join(root, '.agent', 'skills', 'total-recall', 'memory-derived');
  fs.mkdirSync(derived, { recursive: true });
  fs.writeFileSync(path.join(derived, 'index.json'), 'eval(x)\n' + 'y'.repeat(3000000));
  const findings = scanSource(root);
  assert.ok(findings.some(item => item.rule === 'oversized-file-unscanned' && item.file === 'huge.json'));
  assert.ok(findings.some(item => item.rule === 'code-evaluation' && item.file === 'ok.mjs'));
  assert.ok(!findings.some(item => item.file.includes('memory-derived')));
});
test('scanner flags dynamic credential bypasses and uninspected linked source', t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'security-owner-scan-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  fs.writeFileSync(path.join(root, 'consumer.mjs'), "const credential = process.env[key];\n");
  fs.symlinkSync(path.join(root, 'consumer.mjs'), path.join(root, 'linked.mjs'));
  const findings = scanSource(root);
  assert.ok(findings.some(item => item.rule === 'dynamic-credential-source-review'));
  assert.ok(findings.some(item => item.rule === 'uninspected-symlink'));
  assert.ok(!JSON.stringify(findings).includes('process.env[key]'));
});

test('scanner covers Python and shell credential paths without exposing contents', t => {
  const root = fixture(t);
  fs.writeFileSync(path.join(root, 'consumer.py'), 'import os\nkey = os.getenv("OPENAI_API_KEY")\n');
  fs.writeFileSync(path.join(root, 'consumer.sh'), 'curl -H "Authorization: $SERVICE_TOKEN" https://example.invalid\n');
  const findings = scanSource(root);
  assert.ok(findings.some(item => item.rule === 'python-ambient-credential-review'));
  assert.ok(findings.some(item => item.rule === 'shell-ambient-credential-review'));
  assert.ok(!JSON.stringify(findings).includes('OPENAI_API_KEY'));
});

test('scanner flags fallback credential defaults without false-positiving error guards or env path names', t => {
  const root = fixture(t);
  fs.writeFileSync(
    path.join(root, 'safe.mjs'),
    "const brain = env.TR_SECRETS_BRAIN || join(home, '.agent', 'skills', 'total-recall');\n" +
    "if (!secret.found || !secret.value) throw Error('Credential unavailable');\n"
  );
  assert.deepEqual(scanSource(root), []);
  fs.writeFileSync(
    path.join(root, 'unsafe.mjs'),
    "const secret = process.env.FALLBACK_SECRET || 'dev-secret';\n"
  );
  const findings = scanSource(root);
  assert.ok(findings.some(item => item.rule === 'credential-default-review' && item.file === 'unsafe.mjs'));
});
