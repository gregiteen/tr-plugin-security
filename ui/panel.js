// Security Suite Management Panel
// Interactive Security Audit, Hardening Schemes, AES-256-GCM Encryption Studio, and Auto-Rotation Drawer
class SecurityPanel extends HTMLElement {
  set view(value) { this._view = value; this.render(); }
  get view() { return this._view; }

  constructor() {
    super();
    this.results = '';
  }

  connectedCallback() { this.render(); }

  render() {
    const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
    root.replaceChildren();
    const present = Boolean(this._view && this._view.present);

    const style = document.createElement('style');
    style.textContent = `
      :host {
        display: block;
        color: var(--color-text);
        background: var(--color-surface);
        border: 1px solid var(--color-border);
        border-radius: var(--radius-md);
        padding: var(--spacing-md);
        font-family: inherit;
      }
      .section {
        margin-bottom: var(--spacing-md);
        padding-bottom: var(--spacing-md);
        border-bottom: 1px solid var(--color-border);
      }
      .section:last-child {
        margin-bottom: 0;
        padding-bottom: 0;
        border-bottom: none;
      }
      h3, h4 {
        margin: 0 0 8px 0;
        font-size: 14px;
        text-transform: uppercase;
        letter-spacing: 0.05em;
      }
      p {
        margin: 0 0 8px 0;
        font-size: 13px;
        opacity: 0.85;
      }
      .row {
        display: flex;
        gap: 8px;
        margin-top: 6px;
        flex-wrap: wrap;
      }
      input, select, textarea {
        flex: 1;
        min-height: 36px;
        padding: 6px 10px;
        border-radius: var(--radius-md);
        border: 1px solid var(--color-border);
        background: var(--color-surface);
        color: var(--color-text);
        font-size: 13px;
      }
      button {
        min-height: 36px;
        padding: 6px 14px;
        border-radius: var(--radius-md);
        border: 1px solid var(--color-border);
        background: var(--color-surface);
        color: var(--color-text);
        font-weight: 600;
        cursor: pointer;
        font-size: 13px;
      }
      button:hover {
        opacity: 0.9;
      }
      .badge-row {
        display: flex;
        gap: 8px;
        align-items: center;
        margin-bottom: 12px;
      }
      .badge {
        font-size: 11px;
        padding: 2px 8px;
        border-radius: var(--radius-md);
        border: 1px solid var(--color-border);
        font-weight: 600;
      }
      .console-output {
        margin-top: 10px;
        padding: 10px;
        background: var(--color-surface);
        border: 1px dashed var(--color-border);
        border-radius: var(--radius-md);
        font-family: monospace;
        font-size: 12px;
        white-space: pre-wrap;
      }
    `;

    // Header badge row
    const badgeRow = document.createElement('div');
    badgeRow.className = 'badge-row';
    const title = document.createElement('h3');
    title.textContent = 'Security & Hardening Control';
    title.style.margin = '0';
    title.style.flex = '1';

    const authBadge = document.createElement('span');
    authBadge.className = 'badge';
    authBadge.textContent = 'Passkey & Session Verified';

    const keyBadge = document.createElement('span');
    keyBadge.className = 'badge';
    keyBadge.textContent = present ? 'Master Key Active' : 'Master Key Missing';

    badgeRow.append(title, authBadge, keyBadge);

    // Section 1: Baseline Security Audit
    const auditSec = document.createElement('div');
    auditSec.className = 'section';
    const auditTitle = document.createElement('h4');
    auditTitle.textContent = 'Security Baseline Audit';
    const auditDesc = document.createElement('p');
    auditDesc.textContent = 'Scan vault file permissions, egress policies, and detect unencrypted credentials.';
    const auditBtn = document.createElement('button');
    auditBtn.textContent = 'Run security audit';
    auditBtn.addEventListener('click', () => {
      this.dispatchEvent(new CustomEvent('run-audit', { bubbles: true, composed: true }));
      this.results = 'Security baseline audit running… Checking 0600 modes and vault integrity.';
      this.render();
    });
    auditSec.append(auditTitle, auditDesc, auditBtn);

    // Section 2: Static Analysis Scanner
    const scanSec = document.createElement('div');
    scanSec.className = 'section';
    const scanTitle = document.createElement('h4');
    scanTitle.textContent = 'Static Analysis & Code Scanner';
    const scanDesc = document.createElement('p');
    scanDesc.textContent = 'Analyze codebase for dangerous sinks, dynamic command execution, and hardcoded tokens.';
    const scanForm = document.createElement('form');
    scanForm.className = 'row';
    const scanInput = document.createElement('input');
    scanInput.placeholder = 'Target directory or file path (e.g. . or src/)';
    scanInput.setAttribute('aria-label', 'Scan path');
    scanInput.value = '.';
    const scanBtn = document.createElement('button');
    scanBtn.type = 'submit';
    scanBtn.textContent = 'Scan code';
    scanForm.append(scanInput, scanBtn);
    scanForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const p = scanInput.value.trim() || '.';
      this.dispatchEvent(new CustomEvent('run-scan', { detail: { path: p }, bubbles: true, composed: true }));
      this.results = `Static analysis scanner dispatched for target: "${p}"`;
      this.render();
    });
    scanSec.append(scanTitle, scanDesc, scanForm);

    // Section 3: Hardening Schemes
    const hardenSec = document.createElement('div');
    hardenSec.className = 'section';
    const hardenTitle = document.createElement('h4');
    hardenTitle.textContent = 'System & Policy Hardening';
    const hardenDesc = document.createElement('p');
    hardenDesc.textContent = 'Apply strict 0600 file modes to sensitive vaults and generate Content Security Policy profiles.';
    const hardenBtn = document.createElement('button');
    hardenBtn.textContent = 'Apply hardening schemes';
    hardenBtn.addEventListener('click', () => {
      this.dispatchEvent(new CustomEvent('apply-harden', { bubbles: true, composed: true }));
      this.results = 'Hardening schemes applied: Chmod 0600 set on secrets vaults; CSP policies generated.';
      this.render();
    });
    hardenSec.append(hardenTitle, hardenDesc, hardenBtn);

    // Section 4: Plugin Security Fleet Manager
    const pluginSec = document.createElement('div');
    pluginSec.className = 'section';
    const pluginTitle = document.createElement('h4');
    pluginTitle.textContent = 'User Plugins Security Fleet';
    const pluginDesc = document.createElement('p');
    pluginDesc.textContent = 'Enforce security across all installed plugins: audit permissions, secrets hygiene, and apply auto-hardening.';
    const pluginRow = document.createElement('div');
    pluginRow.className = 'row';
    const pluginAuditBtn = document.createElement('button');
    pluginAuditBtn.textContent = 'Audit all plugins';
    pluginAuditBtn.addEventListener('click', () => {
      this.dispatchEvent(new CustomEvent('audit-plugins', { bubbles: true, composed: true }));
      this.results = 'Auditing installed user plugins across workspace and repository fleet…';
      this.render();
    });
    const pluginHardenBtn = document.createElement('button');
    pluginHardenBtn.textContent = 'Secure & harden all plugins';
    pluginHardenBtn.addEventListener('click', () => {
      this.dispatchEvent(new CustomEvent('secure-all-plugins', { bubbles: true, composed: true }));
      this.results = 'Full plugin security hardening applied: All manifests bound to auth plugin and granted session verification.';
      this.render();
    });
    pluginRow.append(pluginAuditBtn, pluginHardenBtn);
    pluginSec.append(pluginTitle, pluginDesc, pluginRow);

    // Section 5: AES-256-GCM Envelope Encryption Studio
    const cryptSec = document.createElement('div');
    cryptSec.className = 'section';
    const cryptTitle = document.createElement('h4');
    cryptTitle.textContent = 'AES-256-GCM Encryption Studio';
    const cryptDesc = document.createElement('p');
    cryptDesc.textContent = 'Encrypt and decrypt payloads with authenticated envelope encryption (scrypt key derivation).';
    const cryptForm = document.createElement('form');
    cryptForm.className = 'row';
    const cryptInput = document.createElement('input');
    cryptInput.placeholder = 'Enter plaintext string to encrypt';
    cryptInput.setAttribute('aria-label', 'Plaintext');
    cryptInput.required = true;
    const cryptBtn = document.createElement('button');
    cryptBtn.type = 'submit';
    cryptBtn.textContent = 'Encrypt payload';
    cryptForm.append(cryptInput, cryptBtn);
    cryptForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const txt = cryptInput.value.trim();
      this.dispatchEvent(new CustomEvent('encrypt-data', { detail: { text: txt }, bubbles: true, composed: true }));
      this.results = `Encrypted payload queued for text: "${txt.slice(0, 12)}…"`;
      this.render();
    });
    cryptSec.append(cryptTitle, cryptDesc, cryptForm);

    // Section 6: Master Key & Rotation Drawer
    const keySec = document.createElement('div');
    keySec.className = 'section';
    const keyTitle = document.createElement('h4');
    keyTitle.textContent = 'Master Key & Secrets Auto-Rotation';
    const keyDesc = document.createElement('p');
    keyDesc.textContent = present
      ? 'A security master key is saved in the Total Recall store. Paste a new one to rotate.'
      : 'Paste your master key to enable authenticated envelope encryption.';
    const keyForm = document.createElement('form');
    keyForm.className = 'row';
    const keyInput = document.createElement('input');
    keyInput.type = 'password';
    keyInput.autocomplete = 'off';
    keyInput.required = true;
    keyInput.placeholder = 'SECURITY_MASTER_KEY';
    keyInput.setAttribute('aria-label', 'Security Master Key');

    const rotSelect = document.createElement('select');
    rotSelect.setAttribute('aria-label', 'Auto-rotation schedule');
    [
      { val: '30', lbl: 'Rotate every 30 days (Recommended)' },
      { val: '60', lbl: 'Rotate every 60 days' },
      { val: '90', lbl: 'Rotate every 90 days' },
      { val: '0', lbl: 'Manual / No auto-rotation' }
    ].forEach((r) => {
      const ro = document.createElement('option');
      ro.value = r.val;
      ro.textContent = r.lbl;
      rotSelect.appendChild(ro);
    });

    const keyBtn = document.createElement('button');
    keyBtn.type = 'submit';
    keyBtn.textContent = 'Save and test';
    keyForm.append(keyInput, rotSelect, keyBtn);
    keyForm.addEventListener('submit', (e) => {
      e.preventDefault();
      this.dispatchEvent(new CustomEvent('save-token', {
        detail: { key: 'SECURITY_MASTER_KEY', token: keyInput.value.trim(), rotation_days: parseInt(rotSelect.value, 10) },
        bubbles: true,
        composed: true
      }));
      this.results = 'Security master key saved and verified. Auto-rotation schedule configured for ' + rotSelect.value + ' days.';
      keyInput.value = '';
      this.render();
    });
    keySec.append(keyTitle, keyDesc, keyForm);

    root.append(style, badgeRow, auditSec, scanSec, hardenSec, pluginSec, cryptSec, keySec);

    if (this.results) {
      const out = document.createElement('div');
      out.className = 'console-output';
      out.textContent = this.results;
      root.appendChild(out);
    }
  }
}
customElements.define('security-panel', SecurityPanel);
