import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { deviceProfile, assessDevice, platformInventory } from '../src/devices.mjs';
import { auditMachine, auditFleet } from '../src/machines.mjs';
import { auditAndroid } from '../src/android.mjs';

test('every guided platform starts unverified and even full manual answers never pass automatic coverage', () => {
  for (const platform of ['iphone', 'ipad', 'android', 'chromebook', 'chromeos-flex', 'windows']) {
    const profile = deviceProfile(platform), now = Date.now();
    const blank = assessDevice({ platform, deviceId: 'Test device' }, { now });
    assert.equal(blank.status, 'incomplete'); assert.equal(blank.coverage.reviewed, 0);
    const observations = Object.fromEntries(profile.checks.map(v => [v.id, { status: 'secure', observedAt: new Date(now).toISOString() }]));
    const full = assessDevice({ platform, deviceId: 'Test device', observations }, { now });
    assert.equal(full.status, 'reviewed'); assert.equal(full.coverage.complete, false); assert.equal(full.coverage.automatic, 0);
    observations[profile.checks[0].id].status = 'needs-attention';
    assert.equal(assessDevice({ platform, deviceId: 'Test device', observations }, { now }).status, 'at-risk');
    observations[profile.checks[0].id].observedAt = '2000-01-01T00:00:00Z';
    assert.equal(assessDevice({ platform, deviceId: 'Test device', observations }, { now }).status, 'incomplete');
  }
  assert.equal(deviceProfile('chromeos-flex').checks.some(v => v.id === 'verified-boot'), false);
  assert.equal(deviceProfile('ipad').checks.some(v => v.id === 'sharing-safety'), false);
  assert.equal(platformInventory().platforms.length, 8);
});
test('forged automatic evidence, arbitrary notes, unknown checks and invalid answers are rejected', () => {
  for (const observation of [false, 0, null, { status: 'secure', evidence: 'automatic' }, { status: 'passed' }, { status: 'secure', recoveryKey: 'canary' }, { status: 'secure', observedAt: { secret: 'canary' } }]) assert.throws(() => assessDevice({ platform: 'ios', deviceId: 'phone', observations: { updates: observation } }));
  assert.throws(() => assessDevice({ platform: 'ios', deviceId: 'phone', observations: { fabricated: {} } }));
  assert.throws(() => assessDevice({ platform: 'ios', deviceId: 'phone', automatic: true }));
  assert.throws(() => assessDevice({ platform: 'unknown', deviceId: 'phone' }));
});
const windowsFixture = (command, args) => {
  assert.equal(command, 'powershell.exe'); assert.ok(!args.includes('-ExecutionPolicy'));
  const query = args.at(-1);
  assert.ok(!query.includes('KeyProtector'));
  const value = query.includes('NetFirewall') ? ['Domain', 'Private', 'Public'].map(Name => ({ Name, Enabled: 'True' })) : query.includes('MpComputer') ? { AntivirusEnabled: true, RealTimeProtectionEnabled: true, AMRunningMode: 'Normal', AntivirusSignatureAge: 0 } : query.includes('BitLocker') ? { ProtectionStatus: 1, EncryptionPercentage: 100 } : query.includes('SecureBoot') ? true : [{ LocalAddress: '127.0.0.1', LocalPort: 3000 }];
  return { ok: true, output: JSON.stringify(value) };
};
test('Windows native checks collect bounded posture and keep patch/rule coverage honest', async () => {
  const report = await auditMachine({ platform: 'win32', hostname: 'fixture', execute: windowsFixture });
  assert.equal(report.status, 'incomplete'); assert.equal(report.coverage.observed, 6);
  assert.equal(report.checks.find(v => v.id === 'firewall').state, 'review');
  assert.equal(report.checks.find(v => v.id === 'encryption').state, 'pass');
  const disabled = await auditMachine({ platform: 'win32', execute: (cmd, args) => args.at(-1).includes('SecureBoot') ? { ok: true, output: 'false' } : windowsFixture(cmd, args) });
  assert.equal(disabled.status, 'at-risk');
  for (const output of ['broken', '{}', 'null', '"secret-canary"']) {
    const missing = await auditMachine({ platform: 'win32', execute: () => ({ ok: true, output }) });
    assert.equal(missing.coverage.observed, 0); assert.equal(missing.status, 'incomplete'); assert.ok(!JSON.stringify(missing).includes('secret-canary'));
  }
});
test('Android requires an explicitly authorized device and never upgrades properties to full posture', () => {
  const calls = [];
  const execute = (cmd, args) => { calls.push([cmd, args]); return { ok: true, output: args[0] === 'devices' ? 'List of devices attached\nfixture\tdevice\n' : args.at(-1).endsWith('verifiedbootstate') ? 'green' : args.at(-1).endsWith('flash.locked') ? '1' : args.at(-1).endsWith('crypto.state') ? 'encrypted' : '2026-09-01' }; };
  const report = auditAndroid({ serial: 'fixture', execute });
  assert.equal(report.status, 'incomplete'); assert.equal(report.coverage.observed, 4);
  assert.ok(calls.slice(1).every(([, args]) => args[0] === '-s' && args[1] === 'fixture' && args[2] === 'shell' && args[3] === 'getprop' && args.length === 5));
  assert.throws(() => auditAndroid({ serial: 'fixture;whoami', execute }));
  assert.throws(() => auditAndroid({ serial: 'absent', execute }));
  assert.throws(() => auditAndroid({ serial: 'fixture', execute: () => ({ ok: true, output: 'fixture\tunauthorized' }) }));
  const locked = auditAndroid({ execute: () => ({ ok: true, output: 'orange' }) }); assert.equal(locked.status, 'at-risk');
});
test('mobile mesh peers remain missing fleet coverage and receive a device review route', async () => {
  const mesh = { isMeshAvailable: () => true, getMeshPeers: () => [{ hostname: 'phone', os: 'iOS', online: true }], execMeshCommand: () => { throw new Error('must not run shell on phone'); } };
  const report = await auditFleet({ mesh }); assert.equal(report.status, 'incomplete'); assert.equal(report.machines[0].assessment.platform, 'ios');
});
test('CLI exposes guides and rejects fake proof without returning secrets', () => {
  const entry = ['--input-type=module', '-e', "import {run} from './cli.mjs'; await run(['node','total-recall','security',...process.argv.slice(1)]);"];
  const guide = spawnSync(process.execPath, [...entry, 'device', '--platform', 'iphone', '--device', 'phone', '--json'], { encoding: 'utf8' });
  assert.equal(guide.status, 1); assert.equal(JSON.parse(guide.stdout).schema, 'security-device/v1');
  const bad = spawnSync(process.execPath, [...entry, 'device', '--platform', 'ios', '--device', 'phone', '--answers-json', JSON.stringify({ updates: { status: 'secure', password: 'secret-canary' } }), '--json'], { encoding: 'utf8' });
  assert.equal(bad.status, 1); assert.ok(!bad.stdout.includes('secret-canary')); assert.equal(JSON.parse(bad.stdout).status, 'failed');
});
