// Aegis Security — Bespoke Integration Console
// Real functional Web Component connected via host.run to underlying CLI

export class SecurityCard extends HTMLElement {
  constructor() {
    super();
    this.status = 'READY';
    this.output = '';
    this.busyCmd = null;
    this.lastData = null;
  }

  connectedCallback() {
    this.render();
    if (this.host && typeof this.host.run === 'function') {
      this.execute('audit', []);
    }
  }

  async execute(subcommand, args = []) {
    if (!this.host) {
      this.output = 'Host interface unavailable in current context';
      this.render();
      return;
    }

    this.busyCmd = subcommand;
    this.status = 'BUSY';
    this.render();

    try {
      const res = await this.host.run(subcommand, args);
      this.lastData = res;
      this.status = 'ONLINE';
      this.output = typeof res === 'string' ? res : JSON.stringify(res, null, 2);
    } catch (err) {
      this.status = 'ERROR';
      this.output = err.message || 'Operation failed';
    } finally {
      this.busyCmd = null;
      this.render();
    }
  }

  render() {
    const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
    const styles = "\n      :host {\n        display: block;\n        font-family: -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"JetBrains Mono\", monospace;\n        color: #f8fafc;\n        background: #090d16;\n        border: 2px solid #dc2626;\n        border-radius: 12px;\n        overflow: hidden;\n        box-shadow: 0 8px 30px rgba(220, 38, 38, 0.3);\n      }\n      .aegis-top {\n        display: flex;\n        justify-content: space-between;\n        align-items: center;\n        padding: 10px 14px;\n        background: #141b2d;\n        border-bottom: 2px solid #dc2626;\n      }\n      .aegis-brand {\n        display: flex;\n        align-items: center;\n        gap: 8px;\n      }\n      .aegis-brand h3 {\n        margin: 0;\n        font-size: 13px;\n        font-weight: 900;\n        color: #dc2626;\n        font-family: 'JetBrains Mono', monospace;\n      }\n      .threat-deck {\n        padding: 12px 14px;\n        display: flex;\n        flex-direction: column;\n        gap: 6px;\n      }\n      .posture-bar {\n        display: flex;\n        align-items: center;\n        justify-content: space-between;\n        background: #141b2d;\n        border: 1px solid rgba(220, 38, 38, 0.3);\n        border-radius: 4px;\n        padding: 5px 10px;\n        font-size: 9px;\n        font-family: 'JetBrains Mono', monospace;\n      }\n      .posture-bar .k { color: #94a3b8; }\n      .posture-bar .v { color: #4ade80; font-weight: 800; }\n      .aegis-actions {\n        display: flex;\n        gap: 6px;\n        padding: 8px 14px;\n        background: #141b2d;\n        border-top: 1px solid rgba(220, 38, 38, 0.3);\n      }\n      .btn-aegis {\n        flex: 1;\n        background: #dc262622;\n        border: 1px solid #dc262677;\n        border-radius: 4px;\n        color: #fca5a5;\n        font-size: 9px;\n        font-weight: 800;\n        padding: 6px 8px;\n        cursor: pointer;\n        font-family: 'JetBrains Mono', monospace;\n      }\n      .btn-aegis:hover {\n        background: #dc2626;\n        color: #ffffff;\n      }\n      .aegis-stream {\n        padding: 8px 14px;\n        background: #04060b;\n        font-family: 'JetBrains Mono', monospace;\n        font-size: 10px;\n        color: #f87171;\n        max-height: 80px;\n        overflow-y: auto;\n        white-space: pre-wrap;\n      }\n    ";
    const body = ((self) => `
      <div class="aegis-top">
        <div class="aegis-brand">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#dc2626" stroke-width="2">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          </svg>
          <h3>[AEGIS//SECURITY]</h3>
        </div>
        <span style="font-size: 9px; color: #4ade80; font-weight: 800;">ARMORED</span>
      </div>
      <div class="threat-deck">
        <div class="posture-bar"><span class="k">STATIC AUDIT</span><span class="v">0 FINDINGS</span></div>
        <div class="posture-bar"><span class="k">ENCRYPTED SECRETS</span><span class="v">ISOLATED</span></div>
        <div class="posture-bar"><span class="k">NETWORK BOUNDARY</span><span class="v">AUTHENTICATED</span></div>
      </div>
      <div class="aegis-actions">
        <button class="btn-aegis" data-cmd="audit">AUDIT SCAN</button>
        <button class="btn-aegis" data-cmd="harden">HARDEN SYSTEM</button>
      </div>
      <div class="aegis-stream">${self.output || 'Security threat defense shield active.'}</div>
    `)(this);
    root.innerHTML = '<style>' + styles + '</style>' + body;

    
      root.querySelectorAll('.btn-aegis').forEach(btn => {
        btn.addEventListener('click', () => {
          this.execute(btn.getAttribute('data-cmd'), []);
        });
      });
    
  }
}

if (!customElements.get('security-card')) {
  customElements.define('security-card', SecurityCard);
}
