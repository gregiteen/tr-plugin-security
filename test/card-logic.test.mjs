import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

test('security card exports custom element and adheres to token contracts', async () => {
  const cardPath = path.resolve('ui/card.js');
  const source = fs.readFileSync(cardPath, 'utf8');

  assert.ok(source.includes('customElements.define'), 'Registers custom element');
  assert.ok(source.includes('tr-security-card'), 'Registers tr-security-card tag');
  assert.ok(source.includes('--face-bg'), 'Defines --face-bg token');
  assert.ok(source.includes('--face-accent'), 'Defines --face-accent token');
  assert.ok(source.includes('--text-primary'), 'References host --text-primary');
  assert.ok(source.includes('--border'), 'References host --border');
  assert.ok(source.includes('prefers-reduced-motion'), 'Implements reduced motion media query');
  assert.ok(source.includes('min-height: 44px'), 'Enforces 44px minimum touch target size');
});
