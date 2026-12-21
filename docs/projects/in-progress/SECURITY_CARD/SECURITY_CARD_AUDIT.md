# SECURITY_CARD — Audit

## Cross-owner AI control integration — 2026-12-17 (IC-v2)

**Proposed interfaces:** IC-05/08/09. Shared research design: `tr-plugin-ai-safety:research/ai-control-integration-20261217.md` (SHA-256 `f4eb1188083a6fad1fa4992cba21f0324352a68176a0368a95728a4e4e49bf98`).

Host hardening and card acceptance do not prove all effect paths mediated.


> **Project Prefix**: `SECURITY_CARD`
> **Kanban State**: 🏗️ In Progress
> **Author**: Antigravity
> **Date**: 2026-10-25
> **Audit Status**: Complete
> **Audited commit**: 1341933b6b5e36780c3f4270c9f7a06ac3137a74

---

## Process note
None. Audit is written first before any subsequent documents or code modifications.

## 1. Scope and method
- **Request being audited for:** Modernize `tr-security-card` into a 100% tokenized, accessible, bespoke host posture console. Resolve raw CSS hex values, bind dashboard tokens (`--text-primary`, `--border`), and implement `prefers-reduced-motion` compliance.
- **Repositories / paths in scope:** `/Users/gregoryiteen/github/tr-plugin-security/ui/card.js`, `/Users/gregoryiteen/github/tr-plugin-security/ui/DESIGN.md`, `/Users/gregoryiteen/github/tr-plugin-security/test/`.
- **Out of scope:** Core security collectors and scanner modules (`src/platforms/`, `src/audit.mjs`).
- **Audit method:** Full source reading, AST pattern search, CLI execution tests, and `record.mjs` validator analysis.

## 2. Inventory
| Area | Path | Size | Authored / generated | Tracked in git |
|---|---|---|---|---|
| Card Face | `ui/card.js` | 14.8 KB | Authored | Tracked |
| Design Tokens | `ui/DESIGN.md` | 512 B | Authored | Tracked |
| Plugin Manifest | `plugin.json` | 9.4 KB | Authored | Tracked |
| Scanner Core | `src/scanner.mjs` | 11.2 KB | Authored | Tracked |
| Test Suite | `test/security.test.mjs` | 14.6 KB | Authored | Tracked |

- **Entry points:** `cli.mjs` (CLI command), `ui/card.js` (Web Component `<tr-security-card>`).
- **Tracked but should not be:** None.

## 3. Runtime surface
### Routes / commands
| Route or command | Method | Who can call it | File:line | Notes |
|---|---|---|---|---|
| `status` | CLI | Operator / UI | `cli.mjs:20` | Security posture and fleet coverage |
| `audit` | CLI | Operator / UI | `cli.mjs:20` | Host hardening check run |
| `scan` | CLI | Operator / UI | `cli.mjs:20` | Secret and credential exposure scan |
| `harden` | CLI | Operator / UI | `cli.mjs:20` | Automated permission remediation |

### Scheduled jobs and background processes
Fleet audits operate on operator invocation.

### Environment variables
None required for UI operations.

## 4. Data and state
| State | Location | Format | Writer | Personal data? | Deployed / synced? |
|---|---|---|---|---|---|
| Posture Reports | `data/security/` | JSON | Collectors | No | Local filesystem only |
| Scan Findings | Ephemeral | In-memory | Scanner | No | Never persisted |

## 5. Integrations
| Service | Account / credential | Where the credential comes from | Used at |
|---|---|---|---|
| None | N/A | Local operating system audits | System commands |

## 6. Security and privacy
- **Authentication:** Local CLI and host-mediated execution.
- **Redaction:** Scanner redacts matched credentials from outputs and transcripts.

## 7. Standing-rule conflicts
| Rule (source) | Conflict found | Evidence | Finding |
|---|---|---|---|
| Design Tokens | 24 raw hex values outside token declarations | `record.mjs` warning | `A-001` |
| Host Tokens | `--text-primary` and `--border` unreferenced | `record.mjs` warning | `A-002` |
| Motion Invariant | Missing `prefers-reduced-motion` media queries | `ui/card.js:40` | `A-003` |

## 8. Quality baseline
- **Host and command:** Mac mini (`darwin-arm64`), `npm test`.
- **Result:** 28 tests pass, 0 fail.
- **Record Validator:** 19 passed, 0 failed, 5 warnings (`A-001` through `A-003`).

## 9. Debt and dead code
The card face has good domain layout (posture verdict, port listener checks, permission hardening) but uses hardcoded hex colors and lacks reduced motion compliance.

## 10. Deploy and operations
- Shipped as standard Total Recall plugin package via npm (`tr-plugin-security`).
- Rebuilding card face has zero breaking impact on CLI commands.

## 11. Content and product fit
Card face represents host hardening and risk posture well; tokenization and motion compliance will elevate it to 100% validator pass.

## 12. Findings register
| ID | Severity | Finding | Evidence | Impact | Recommendation | Disposition |
|---|---|---|---|---|---|---|
| A-001 | P1-high | 24 raw hex values outside token declarations | `record.mjs` | Inconsistent styling | Declare `--face-*` token block | fix in this project |
| A-002 | P1-high | Unreferenced host tokens `--text-primary` and `--border` | `record.mjs` | Theme integration | Bind host CSS properties | fix in this project |
| A-003 | P1-high | Missing reduced motion accessibility rules | `record.mjs` | Accessibility failure | Implement `prefers-reduced-motion` | fix in this project |

## 13. Impact on the requested change
Resolving findings A-001 through A-003 brings `tr-plugin-security` to 100% clean validator status.

## 14. Decisions
| Question | Recommended default | Answer |
|---|---|---|
| Should existing posture views be kept? | Yes, posture verdict and port checks are authentic domain features | Adopted |

## Completion checklist
- [x] Sections 1–14 filled
- [x] Baseline tests run before any change (28/28 pass)
- [x] Every finding has a severity and disposition
- [x] `Audit Status` set to Complete on audited commit `1341933b6b5e36780c3f4270c9f7a06ac3137a74`

## Security CLI, scanning and website enforcement — 2026-11-05

Current Mac mini baseline from a disposable copy of the working source (base `a5d3a15` with local changes) and already installed dependencies. `npm test` exited 0. 30 Node tests passed. Installed-host, hardware and provider receipts remain separate.

**SE-B01 (P1)**. `cli.mjs:385–401` enumerates legacy project/global plugin directories instead of the host's effective active registry. `cli.mjs:404–448` scans source and checks declarations. A manifest grant or path scan does not enforce session scopes or prove coverage of the installed fleet. Source scan findings must stay separate from active remediation and live machine posture.

**SE-B02 (P1)**. `site-shield` prints middleware from `cli.mjs:345–374,566–574`. The generated fragment requires Helmet in the target app and configures headers. It does not wire the existing challenge and CSRF helpers, bot mitigation or rate limiting into live routes. There is no declared independent capability. The CLI web audit grades observed response headers, and its command must distinguish a low score or target error from a successful protection check.

Reviewed [Helmet's header middleware](https://helmet.js.org/) and [OWASP CSRF prevention](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html) on November 5.

## Generative Security Home

**SE-A03.** The bundled manifest declares 20 operations and points to a retired card plus a panel built from that card. No packaged SSSS blocks or root design exist. The live `status --json` and `platforms --json` report suite metadata and collector coverage without inspecting a machine or unlocking a key. Status omits Network from its hardcoded list. `network` declares read effect but shares the Machine handler, which accepts `--apply-permissions` and can change local SSH modes.

**SE-A04.** The old interface appends raw reports, including host identifiers, file paths and errors, to the DOM. The audited CLI contracts provide safe aggregate fields. Machine, Network and Android return status and coverage counts. Fleet and Secure All return observed and selected counts. Device reports manual verification and counts. Scan, Audit and Plugins return finding and coverage counts. Harden preview returns status and applied count. Probe returns response status and header-presence booleans. Site Audit returns grade, score and check count. Site Shield reports whether the snippet is installed. Envelope, key, proof signature and token-bearing operations require the terminal boundary. Checked the current custom element lifecycle and design token conventions. [HTML Standard](https://html.spec.whatwg.org/multipage/custom-elements.html) · [DESIGN.md specification](https://github.com/google-labs-code/design.md/blob/main/docs/spec.md)

## Focused operator blocks — 2026-11-08

Security's assessment forms listen for submit inside an iframe with the sandboxed forms flag. The HTML submission algorithm returns before firing that event. The existing owner test dispatches submit manually and misses the user interaction. [HTML form submission algorithm](https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#form-submission-algorithm)

The installed catalog has 8 validated page blocks and covers every declared operation. The authenticated Global Brain dashboard runner completed the `status --json` local read with exit 0. More focused entries are needed for machine posture, network and SSH, plugin findings, encryption and evidence. Live provider, privileged and remote operations remain separate acceptance checks.

## Local quick-start evidence — 2026-11-21

Current working tree based on `287e0e1`. The owner source was inspected in place, including pre-existing local changes. Exit 0, 6 passed. The fixtures checked unverified manual coverage, bounded Android and Windows reports, and rejection of invented proof.

Device and platform behavior used fixtures. No connected device, production host posture, website, remote fleet, Auth store, or permission repair was checked.

[Local quick-start evidence](evidence/local-quick-start.md) contains the command, screenshot, and scope.

## macOS volume access diagnosis

The installed Security CLI had no read-only mount access probe. The staged CLI reproduced EPERM on an unlocked APFS Backup volume and read the sibling music volume. Mount visibility and directory access need separate observations.
