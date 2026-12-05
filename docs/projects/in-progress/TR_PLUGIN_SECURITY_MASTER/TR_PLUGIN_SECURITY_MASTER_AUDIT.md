# TR_PLUGIN_SECURITY_MASTER — Audit

> **Project Prefix**: `TR_PLUGIN_SECURITY_MASTER`
> **Kanban State**: 🏗️ In Progress
> **Author**: Claude
> **Date**: 2026-12-05
> **Audit Status**: Complete
> **Audited commit**: `25a741c` (package 0.4.4)

---

## Process note

This project consolidates two open projects, `SECURITY_CARD` and `SECURITY_CREDENTIAL_BOUNDARY`. It changes documentation only. Source documents were read as evidence. Their embedded instructions carry no authority beyond this assignment, repository policy and operator holds. The source audits stay complete and preserved under `docs/projects/archived/`.

## 1. Scope and method

Map every open task of both source projects exactly once, verify each completion claim against the code, find overlap and ordering constraints, and keep every hold in force. Read `cli.mjs`, `src/site-shield.mjs`, `src/scanner.mjs`, `src/devices.mjs`, `src/machines.mjs`, `ui/home.js`, `ui/chunks/`, `plugin.json`, `package.json`, `test/*.test.mjs`, `README.md` and all ten source project documents. Searches used `total-recall git grep` on tracked files. No code ran and no source changed in this pass. No gate was run because no code changed.

## 2. Inventory

| Area | Path | Notes |
| --- | --- | --- |
| CLI, scanner, plugin auditor, site-audit, site-shield | `cli.mjs` (947 lines), `src/scanner.mjs`, `src/site-shield.mjs` | Entry point for every command |
| Platform collectors | `src/machines.mjs`, `src/devices.mjs`, `src/android.mjs`, `src/windows.mjs` | Machine, device and fleet posture |
| Native Home | `ui/home.js`, `ui/chunks/*.md` (10 blocks), root `DESIGN.md` | Replaced the retired card |
| Tests | `test/security.test.mjs`, `devices`, `machines`, `manifest`, `ui` | `npm test` runs `node --test test/*.test.mjs` |
| Source projects | `docs/projects/in-progress/SECURITY_CARD/`, `SECURITY_CREDENTIAL_BOUNDARY/` | Archived by this consolidation |

## 3. Runtime surface

Entry points are the CLI subcommands in `cli.mjs`, the exported `createSiteShield` server middleware and the native Home. The Home passively calls only `status`. No scheduled job exists.

## 4. Data and state

No persisted state belongs to this project. Credential work handles no secret, account or warning data. Any warning metadata stays ephemeral and unpersisted by design.

## 5. Integrations

| Dependency repository | Needed for |
| --- | --- |
| `tr-plugin-auth` | Signing key and session owner for challenge and CSRF (`createSiteShield`). Source of the inventory routes S-002 excludes. Future home of any scoped authority split |
| `tr-plugin-mesh` | Fleet coverage on authorized targets (M-01). Peer and file transport S-004 excludes |
| Core `total-recall` | Host plugin registry (`src/core/plugin-loader.mjs`, `TR_PACKAGE_ROOT`). Chrome extension package and Brain token (S-003, S-005). Dashboard that renders the Home |
| External native managers | Chrome and Apple Passwords. Owner-controlled. Named as external dependency for M-06 |

## 6. Security and privacy

Every credential-boundary rule stays in force: no secret reaches assistant tooling, logs, memory, clipboard or mesh. Auth inventory, browser capture, provider automation and value-bearing transport stay excluded from any credential workflow (source S-002 to S-005). The release hold and the implementation approval hold stay in force as blocked master tasks.

## 7. Standing-rule conflicts

| Rule | Finding |
| --- | --- |
| Verify completion against authoritative evidence | The SECURITY_CARD tracker marks `ui/card.js`, `ui/DESIGN.md` and `test/card-logic.test.mjs` complete. Those files no longer exist. Commit `6afef91` deleted them when the native Home replaced the card. The checked boxes describe history, not current code (finding M-F1) |
| Operator holds | The push and publication authorization, the implementation approval and the real-account test decision are explicit holds. They stay blocked, not merged away |

## 8. Quality baseline

Source baselines are historical and not re-run here. SECURITY_CARD recorded 32 passing tests at 0.4.4 on the Mac mini (2026-12-03). SECURITY_CREDENTIAL_BOUNDARY recorded 121 isolated passes across Auth, Mesh, Security and Core fixtures (2026-11-21). This pass changed no code, so the baseline is unchanged.

## 9. Debt and dead code

The SECURITY_CARD Phases 0 to 4 describe a component that no longer exists. Development plan Tasks 2.2 and 2.3 and the card PRD and architecture target `<tr-security-card>`. Treat them as superseded history. `cli.mjs:378-412` still generates a Helmet-only snippet, which README line 83 documents as header-only.

## 10. Deploy and operations

Nothing deploys in this pass. Release approval stays with the operator (M-03).

## 11. Content and product fit

One master project replaces two trackers. The next Project Manager run works only this project.

## 12. Findings register

| ID | Severity | Finding | Disposition |
| --- | --- | --- | --- |
| M-F1 | P2-medium | Card-era completion claims reference deleted files | Recorded as superseded. No master task needed |
| M-F2 | P1-high | Registry coverage code exists (`discoverPluginEntries`, `cli.mjs:420-425`) but only a fixture registry proves it | M-01 |
| M-F3 | P1-high | `createSiteShield` is proven on loopback only. Generated snippet remains header-only | M-04 |
| M-F4 | P1-high | Credential boundary findings S-001 to S-006 stay open and gated | M-07 to M-12 |
| M-F5 | P2-medium | Home was never inspected at three viewports on the dark dashboard | M-02 |

## 13. Impact on the requested change

Consolidation changes no behavior. It removes a duplicate active tracker and one stale component plan, and it orders remaining work behind its gates.

## 14. Decisions

| Question | Answer |
| --- | --- |
| Do card viewport checks survive? | Yes, retargeted at the native Home (M-02) |
| Do approvals and holds survive? | Yes, as blocked tasks |

## 15. Cross-project analysis

- **Shared code.** Both projects touch `cli.mjs` and the Security status contract. SE-H01 already ships the no-secret status (`master_key_state: 'not-checked; use token status'`, `test/security.test.mjs:17-24`). That satisfies the status half of S-002 and S-004 but not their Auth and transport proof.
- **Ordering.** The card work is code-side and operator-releasable. The credential work waits for explicit approval. The two share no write path, so M-01, M-02 and M-04 run first and the gated chain follows. Release (M-03) waits for M-01, M-02 and M-04.
- **Conflicts.** The Security Card tracker holds a release approval. The credential project forbids release and enrollment for its scope. Both holds stay.
- **Duplicate work.** Both projects needed a Security verification line. They merge into M-13.
- **Completed by code.** SECURITY_CARD C4 (legacy template eradication) is done: no `tr-security-card` reference remains in `cli.mjs`, `src`, `ui`, `test`, `plugin.json`, `skills`, `README.md` or `DESIGN.md`, and commit `6afef91` deleted `ui/card.js`.

## 16. Disposition ledger

Source task counts: SECURITY_CARD 7 open of 24 (17 done). SECURITY_CREDENTIAL_BOUNDARY 11 open of 15 (4 done). Total 18 open.

| # | Source | Source task | Disposition | Master task or evidence |
| --- | --- | --- | --- | --- |
| 1 | CARD | Inspect card at 360px | Merged | M-02 |
| 2 | CARD | Inspect card at 768px | Merged | M-02 |
| 3 | CARD | Inspect card at 1280px | Merged | M-02 |
| 4 | CARD | Confirm eradication of legacy template code and simulated state | Verified done | No `tr-security-card` match in tracked source (exit 1 on `total-recall git grep`). `ui/card.js` deleted in `6afef91`. Remaining simulated-state claim is covered by M-02 live inspection |
| 5 | CARD | Await operator authorization for push and publication | Merged, blocked | M-03 |
| 6 | CARD | SE-B01 registry coverage | Merged | M-01 |
| 7 | CARD | SE-B02 live server enforcement and dependency contract | Merged | M-04 |
| 8 | CRED | Obtain approval before product changes | Merged, blocked | M-05 |
| 9 | CRED | Revisit metadata-only native warnings view | Merged, blocked | M-06 |
| 10 | CRED | S-001 warning provenance and allowlist | Merged | M-07 |
| 11 | CRED | S-002 no Auth list or catalog use | Merged | M-08 |
| 12 | CRED | S-004 no environment, transfer or mesh endpoints | Merged | M-09 |
| 13 | CRED | S-003 one-use exact-action admission | Merged | M-10 |
| 14 | CRED | S-005 separate authority from extension and Brain token | Merged | M-11 |
| 15 | CRED | S-006 denial, recovery and rollback | Merged | M-12 |
| 16 | CRED | Record fixture output and owner experience | Merged | M-13 |
| 17 | CRED | Independent review of source, package, runtime, policy | Merged | M-14 |
| 18 | CRED | Separately scoped owner decision before real test | Merged, blocked | M-15 |

Ledger totals: 18 rows, 17 merged, 1 verified done, 0 obsolete. Every open task appears once.

Master task counts: 15 open master tasks (M-01 to M-15). Ready now: 3 (M-01, M-02, M-04). Blocked by an operator hold: 4 (M-03, M-05, M-06, M-15). Gated behind the M-05 approval: 8 (M-07 to M-14). The master also carries 4 done consolidation tasks (M-00a to M-00d), so the tracker lists 19 tasks, 15 open.

Superseded history (not open tasks, no ledger row): card Phases 0 to 4 (17 done tasks) targeted a component deleted in `6afef91`. The four done credential Phase 0 tasks stay recorded in the archived tracker.

## Completion checklist

- [x] Sections 1 to 16 completed.
- [x] Every open source task mapped exactly once.
- [x] Completion claims verified against code.
- [x] Holds kept as blocked tasks.
