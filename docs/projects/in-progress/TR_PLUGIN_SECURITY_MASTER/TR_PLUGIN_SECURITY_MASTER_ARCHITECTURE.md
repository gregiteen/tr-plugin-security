# TR_PLUGIN_SECURITY_MASTER — Architecture

> **Project Prefix**: `TR_PLUGIN_SECURITY_MASTER`
> **Kanban State**: 🏗️ In Progress
> **Author**: Claude
> **Date**: 2026-12-05
> **Based on audit**: [TR_PLUGIN_SECURITY_MASTER_AUDIT.md](TR_PLUGIN_SECURITY_MASTER_AUDIT.md) (Complete, `25a741c`)

---

## Domains

| Domain | Owner source | Contract |
| --- | --- | --- |
| CLI and scanner | `cli.mjs`, `src/scanner.mjs`, `src/machines.mjs`, `src/devices.mjs` | Fail closed with exit 1 on missing target, unsafe argv or unavailable owner. Plugin inventory comes from the host through `TR_PACKAGE_ROOT` and `plugin-loader.mjs` (`cli.mjs:420-425`). Hardening of manifests is refused (`cli.mjs:428`) |
| Website enforcement | `src/site-shield.mjs`, exported `createSiteShield` | Strict headers, session-bound CSRF, one-use route-bound proof of work, bot denial, rate limits. Signing key and sessions come from the Auth owner. The generated snippet (`cli.mjs:378-412`) is header-only |
| Native Home | `ui/home.js`, `ui/chunks/`, `DESIGN.md` | Passive load calls only `status`. Private fields stay out of the browser projection |
| Credential boundary (gated) | Design only. No code exists | Native managers keep custody. Security reads at most origin and warning class, ephemeral. Any broker is separate OS-backed custody with one-use exact tab, origin, frame and document admission |

## Cross-repository dependencies

| Repository | Dependency | Used by |
| --- | --- | --- |
| `tr-plugin-auth` | Signing and session owner. Inventory routes excluded from warnings | M-04, M-08 |
| `tr-plugin-mesh` | Fleet and peer execution. Transport excluded from warnings | M-01, M-09 |
| Core `total-recall` | Host registry, dashboard, Chrome extension package and Brain token | M-01, M-02, M-10, M-11 |
| Chrome and Apple Passwords | Owner-opened warning surface | M-06, M-07 |

## Ordering

Ungated code work (M-01, M-02, M-04) precedes the release hold (M-03). The credential chain follows its approval gate: M-05, then M-06 and M-07, then M-08 and M-09, then M-10, M-11, M-12, then M-13, M-14, M-15. No node of the credential chain shares a write path with the ungated work.

## Release boundary

No broker, enrollment, package publication or live account action ships without its own approval. Source, package and running state are verified separately.
