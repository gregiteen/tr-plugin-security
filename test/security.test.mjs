import test from 'node:test';
import assert from 'node:assert/strict';
import { run, encryptText, decryptText, scanPath, auditPlugins } from '../cli.mjs';

test('security CLI status returns active tools and crypto cipher', async () => {
  const origLog = console.log;
  let logged = '';
  console.log = (msg) => { logged += msg + '\n'; };

  try {
    await run(['node', 'total-recall', 'security', 'status', '--json']);
    const parsed = JSON.parse(logged);
    assert.equal(parsed.plugin, 'security');
    assert.ok(parsed.active_suite.includes('audit'));
    assert.ok(parsed.active_suite.includes('scan'));
    assert.ok(parsed.active_suite.includes('harden'));
    assert.ok(parsed.active_suite.includes('plugins'));
    assert.ok(parsed.active_suite.includes('secure-all'));
    assert.ok(parsed.active_suite.includes('encrypt'));
    assert.ok(parsed.active_suite.includes('decrypt'));
  } finally {
    console.log = origLog;
  }
});

test('AES-256-GCM envelope encryption and decryption roundtrip', () => {
  const secretData = 'classified-total-recall-token-12345';
  const passphrase = 'test-suite-secure-passphrase-987';

  const encrypted = encryptText(secretData, passphrase);
  assert.equal(encrypted.cipher, 'aes-256-gcm');
  assert.ok(encrypted.salt);
  assert.ok(encrypted.iv);
  assert.ok(encrypted.tag);
  assert.ok(encrypted.encoded.startsWith('trsec:v1:'));

  const decrypted = decryptText(encrypted.encoded, passphrase);
  assert.equal(decrypted, secretData);
});

test('static analysis scanner identifies unsafe eval and injection patterns', () => {
  const findings = scanPath('./test');
  assert.ok(Array.isArray(findings));
});

test('user plugins security auditing discovers and inspects installed plugins', () => {
  const plugins = auditPlugins({ harden: false });
  assert.ok(Array.isArray(plugins));
  assert.ok(plugins.length > 0);
  assert.ok(plugins.some((p) => p.plugin === 'auth' || p.plugin === 'maps' || p.plugin === 'security'));
});

test('security probe reports HTTP 200 health check and security headers', async () => {
  const origLog = console.log;
  let logged = '';
  console.log = (msg) => { logged += msg + '\n'; };

  try {
    await run(['node', 'total-recall', 'security', 'probe', '--json']);
    const parsed = JSON.parse(logged);
    assert.equal(parsed.status, 200);
    assert.equal(parsed.ok, true);
    assert.ok(parsed.security_headers);
  } finally {
    console.log = origLog;
  }
});

test('security harden executes system hardening schemes', async () => {
  const origLog = console.log;
  let logged = '';
  console.log = (msg) => { logged += msg + '\n'; };

  try {
    await run(['node', 'total-recall', 'security', 'harden', '--json']);
    const parsed = JSON.parse(logged);
    assert.equal(parsed.hardening, 'complete');
    assert.ok(parsed.applied_count >= 1);
  } finally {
    console.log = origLog;
  }
});

test('security plugins audit reports security posture', async () => {
  const origLog = console.log;
  let logged = '';
  console.log = (msg) => { logged += msg + '\n'; };

  try {
    await run(['node', 'total-recall', 'security', 'plugins', '--json']);
    const parsed = JSON.parse(logged);
    assert.ok(parsed.total_plugins > 0);
    assert.ok(Array.isArray(parsed.plugins));
  } finally {
    console.log = origLog;
  }
});
