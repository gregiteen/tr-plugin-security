# Security

> Standalone security suite for Total Recall: static analysis, file and permission hardening schemes, AES-256-GCM encryption tools, and egress audit controls

## Sharing

Offer it to your other Total Recall nodes over the mesh:

```bash
npx total-recall plugin share security
```

Peers install it with `npx total-recall plugin install peer:<this-node>/security`.

## Features

- **Identifier**: `security`
- **Version**: 0.1.0
- **SSSS Category**: `security-audits`
- **CLI Command**: `npx total-recall security`
- **UI**: `ui/panel.js` custom element with DESIGN.md tokens
- **API key**: paste it in the plugin UI (`save-token` event) or pipe it to `npx total-recall security token set --stdin`; stored as `SECURITY_MASTER_KEY` in the secrets store
- **Documentation**: Always search and check current official documentation online before authoring integrations.
