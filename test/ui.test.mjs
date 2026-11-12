import test from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import { assessDevice } from '../src/devices.mjs';

const settle = () => new Promise(resolve => setImmediate(resolve));

test('Home automatically reads metadata, keeps assessments deliberate, and renders redacted evidence', async () => {
  const dom = new JSDOM('<!doctype html><body></body>');
  const saved = Object.fromEntries(['HTMLElement', 'customElements', 'document'].map(key => [key, globalThis[key]]));
  Object.assign(globalThis, {
    HTMLElement: dom.window.HTMLElement,
    customElements: dom.window.customElements,
    document: dom.window.document,
  });

  try {
    await import('../ui/home.js');
    const home = document.createElement('tr-security-home');
    const calls = [];
    home.host = {
      async run(action, args) {
        calls.push([action, args]);
        if (action === 'status') {
          return {
            plugin: 'security', host_platform: 'darwin', auth_integration: 'auth',
            device_coverage: { platforms: [{ platform: 'darwin' }, { platform: 'ios' }] },
            secret: 'private-status-canary',
          };
        }
        if (action === 'machine' && args.includes('--apply-permissions')) {
          return { status: 'review-required', remediation: { status: 'verified', changed: 1, actions: [{ path: '/private/file' }] } };
        }
        if (action === 'machine') {
          throw new Error(JSON.stringify({
            status: 'at-risk', coverage: { observed: 1, total: 2 }, hostname: 'private-machine',
            checks: [{ id: 'firewall', state: 'fail', remediation: '<img src=x onerror=alert(1)>' }],
          }));
        }
        if (action === 'device') {
          const at = args.indexOf('--answers-json');
          const observations = at < 0 ? {} : JSON.parse(args[at + 1]);
          throw new Error(JSON.stringify(assessDevice({ platform: 'ios', deviceId: 'private-device-label', observations })));
        }
        if (action === 'probe') {
          throw new Error('Diagnostic prefix\n' + JSON.stringify({ status: 200, ok: true, security_headers: { hsts: false }, endpoint: 'private-endpoint' }));
        }
        throw new Error('untrusted diagnostic private-canary');
      },
    };
    document.body.append(home);
    await settle();
    const root = home.shadowRoot;
    assert.deepEqual(calls, [['status', ['--json']]]);
    assert.equal(root.querySelector('#platform').textContent, 'macOS');
    assert.equal(root.querySelector('#profiles').textContent, '2');
    assert.equal(root.querySelector('#auth').textContent, 'Bundled Auth');
    assert.equal(root.querySelector('#report-state').textContent, 'No assessment requested');
    assert.ok(!root.textContent.includes('private-status-canary'));

    root.querySelector('[data-action=machine]').click();
    await settle();
    assert.deepEqual(calls[1], ['machine', ['--json']]);
    assert.equal(root.querySelector('#report-state').textContent, 'At risk');
    assert.equal(root.querySelector('#checks').textContent, 'Firewall · Needs attention');
    assert.ok(!root.textContent.includes('private-machine'));
    assert.equal(root.querySelectorAll('img').length, 0);
    assert.ok(!root.textContent.includes('onerror='));

    const repair = root.querySelector('#repair');
    repair.click();
    assert.equal(calls.length, 2);
    root.querySelector('#repair-confirm').click();
    repair.click();
    await settle();
    assert.deepEqual(calls[2], ['machine', ['--apply-permissions', '--json']]);
    assert.ok(!root.textContent.includes('/private/file'));
    assert.ok(repair.disabled);

    const website = root.querySelector('#web-form button');
    assert.equal(website.type, 'button');
    website.click();
    assert.equal(calls.length, 3);
    root.querySelector('#website').value = 'http://invalid.example';
    website.click();
    assert.match(root.querySelector('#report-state').textContent, /authorized HTTPS/);
    assert.equal(calls.length, 3);
    root.querySelector('#website').value = 'https://authorized.example';
    website.click();
    await settle();
    assert.deepEqual(calls[3], ['probe', ['--url', 'https://authorized.example/', '--json']]);
    assert.equal(root.querySelector('#report-state').textContent, 'Review required');
    assert.match(root.querySelector('#facts').textContent, /0 of 1/);
    assert.ok(!root.textContent.includes('private-endpoint'));

    root.querySelector('#device-label').value = 'Test phone';
    const enter = new dom.window.KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true });
    assert.equal(root.querySelector('#device-label').dispatchEvent(enter), false);
    await settle();
    assert.equal(root.querySelector('#device-review').hidden, false);
    assert.equal(root.querySelector('#report-state').textContent, 'Incomplete');
    const selects = [...root.querySelectorAll('#device-checks select')];
    assert.ok(selects.length > 5);
    selects[0].value = 'needs-attention';
    selects[0].dispatchEvent(new dom.window.Event('change'));
    root.querySelector('#evaluate-device').click();
    await settle();
    assert.equal(root.querySelector('#report-state').textContent, 'At risk');
    const args = calls.at(-1)[1];
    const observations = JSON.parse(args[args.indexOf('--answers-json') + 1]);
    assert.deepEqual(Object.keys(observations), ['updates']);
    assert.ok(observations.updates.observedAt);
    assert.ok(!root.textContent.includes('private-device-label'));

    root.querySelector('[data-action=fleet]').click();
    await settle();
    assert.equal(root.querySelector('#report-state').textContent, 'Assessment unavailable. No result was established.');
    assert.ok(!root.textContent.includes('private-canary'));
  } finally {
    for (const [key, value] of Object.entries(saved)) {
      if (value === undefined) delete globalThis[key];
      else globalThis[key] = value;
    }
    dom.window.close();
  }
});
