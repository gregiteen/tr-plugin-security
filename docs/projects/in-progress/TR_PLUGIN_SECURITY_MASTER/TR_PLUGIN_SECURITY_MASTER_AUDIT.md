# TR_PLUGIN_SECURITY_MASTER — Audit

> **Project Prefix**: `TR_PLUGIN_SECURITY_MASTER`
> **Kanban State**: 🏗️ In Progress
> **Author**: Claude, updated by Codex
> **Date**: 2026-12-05
> **Audit Status**: Complete
> **Audited commit**: 25a741c79851b770d477eebc686a4a2505333ee7 (Security 0.4.4)

---

## Process note

The assigned checkout started at `f8a73ef`, which already contained the five master documents and both archive moves. The retry rechecked the original source projects and implementation before extending the master in document order. The retry corrected the inherited disposition for the combined legacy-template and live-state check. The product approvals in the source documents remain in force. Other embedded directions serve as historical evidence.

## 1. Scope and method

Read all five documents in each source project, the Card quick-start evidence and the Credential Boundary UX assessment. Compared their tracker checkboxes with the working Security CLI, modules, Home, ten chunks, manifest, package and gate configuration, and all five test files. Used the tracked history for retired card artifacts and the pinned Core 3.52.20 dependency in this checkout for loader and extension source. The baseline was run at clean `f8a73ef`. Its product tree equals `25a741c`.

The [Card tracker](../../archived/SECURITY_CARD/SECURITY_CARD_PROJECT_TRACKER.md) and [Credential Boundary tracker](../../archived/SECURITY_CREDENTIAL_BOUNDARY/SECURITY_CREDENTIAL_BOUNDARY_PROJECT_TRACKER.md) remain the source records. Auth and Mesh internals are cited at the revisions recorded in the [Credential Boundary audit](../../archived/SECURITY_CREDENTIAL_BOUNDARY/SECURITY_CREDENTIAL_BOUNDARY_AUDIT.md). The retry stayed in the assigned checkout and verified Security’s side of those calls and the local Core dependency. Installed fleet, dashboard viewport, native warnings, live accounts, provider settings and deployment were outside the consolidation.

## 2. Inventory

| Area | Tracked owner files | Evidence |
| --- | --- | --- |
| CLI and configuration | `cli.mjs`, `plugin.json`, `package.json`, lockfile, `.agent/skills/code-quality/config.json` | CLI handler dispatches 20 subcommands; package includes the owner CLI, modules, skill, design and UI |
| Scanning and posture | `src/scanner.mjs`, `src/machines.mjs`, `src/devices.mjs`, `src/android.mjs`, `src/windows.mjs` | Source findings, local collectors, manual reviews and authorized fleet execution |
| Website | `src/site-shield.mjs`, `cli.mjs:251–412,567–595` | Runtime middleware, measured header audit and generated header snippet |
| Home | `ui/home.js`, `ui/chunks/`, `DESIGN.md` | Native panel and ten packaged SSSS blocks |
| Tests | `test/{security,machines,devices,manifest,ui}.test.mjs` | Fake host registry, Auth fixture, loopback middleware server, mocked HTTPS, injected collectors and JSDOM |

## 3. Runtime surface

| Surface | Observed behavior |
| --- | --- |
| `security status --json` and Home mount | Metadata only. `cli.mjs:863–877` reports platform, coverage and an unchecked master key. The Home issues one metadata read on mount and renders bounded evidence from explicit invocations. `ui/home.js:85–169,181–253`, `test/ui.test.mjs:8–114`. The manifest also declares status refresh metadata at `plugin.json:248–251`. |
| `plugins`, `scan`, `audit`, `fleet` | `plugins` imports Core discovery through `TR_PACKAGE_ROOT`; source and declarations yield per-plugin findings and no manifest edits. Fleet loads the Mesh owner and validates coverage, identity and freshness. `cli.mjs:420–475,597–702,737–773`, `src/machines.mjs:116–164`. `audit` also uses the process user’s home for a bounded permission check. |
| `machine`, `network`, `harden`, device review | Network rejects permission apply. Local repair requires explicit confirmation and verifies file metadata. Guided answers and authorized Android reads have bounded coverage. `cli.mjs:704–747,776–782`, `src/{machines,devices,android,windows}.mjs`. |
| `site-audit`, `probe`, `site-shield` | Audit and probe consume authorized HTTPS responses and distinguish non-pass results. The generated snippet has header coverage only and reports `installed: false`. Website runtime is the separately declared `createSiteShield` export. `cli.mjs:251–412,567–595,826–837`, `plugin.json:238–247`. |
| Envelope, token and provider tools | Auth supplies keys. `token status` actually calls Auth inventory. Interactive decrypt intentionally emits plaintext; provider token evaluation is separate from the server middleware’s local bot signals. `cli.mjs:25–38,158–210,251–262,784–860`, `src/site-shield.mjs:66–79`. |

No Security-owned scheduled warning collection was found in the CLI or manifest.

## 4. Data and state

Security’s CLI emits reports. Its browser report shows allowlisted summaries and bounded guided-device content. Website rate limits and consumed proofs are process-local, and the consumer owns authenticated session state. Deploy grants and SSSS categories in the manifest declare capability. They do not establish a persisted warning store. The proposed warnings workflow keeps only ephemeral, owner-readable metadata within its approved boundary. Native record identities and credential values stay with their native managers. `ui/home.js:210–280`, `src/site-shield.mjs:20–49,69–76`, `plugin.json:28–61`.

## 5. Integrations

| Owner | Named dependency | Evidence and master tasks |
| --- | --- | --- |
| Core `total-recall` | Effective registry and activation rules, authenticated dashboard runner, extension package and Brain authority | Pinned 3.52.20: `src/core/plugin-loader.mjs:435–462` discovers shared and bundled entries without project activation filtering. `src/core/plugin-runtime.mjs:48–64` applies activation when requested. `extension/manifest.json:7–9,36–41` and `src/server/routes/extension.mjs:25–62` establish separate capture and Brain authority. M-01, M-02, M-10, M-11. |
| `tr-plugin-auth` | Signing key lookup and scope enforcement. Review and exclude Auth inventory, secret projections and provider automation from credential warnings or actions. | Security `cli.mjs:25–38,251–262,839–848` resolves Auth modules or calls `listSecretsMeta` for the separate token operation. Historical Auth `327d923` paths and fixture evidence in the credential audit. M-01, M-04, M-08, M-09. |
| `tr-plugin-mesh` | Authorized peer discovery, transport identity and remote collector execution for fleet. Boundary review excluding value transport and offline cache. | Security `src/machines.mjs:122–164`. Historical Mesh `f8e47d5` and Auth peer paths in the credential audit. M-01 and M-09. |
| Website consumer | Installed package, trusted session and proxy resolvers, HTTPS, appropriate single-process deployment. Express snippets require the consumer’s Helmet dependency. | `cli.mjs:251–262,378–412`, `src/site-shield.mjs:20–34`, README website installation scope. M-04. |
| Chrome and Apple Passwords | Native custody, selectively visible existing warnings and owner-controlled recovery. | Credential audit §§4, 11 and 14. M-06, M-07, M-10, M-12, M-15. |

## 6. Security and privacy

Source findings omit matched content and still expose locations in the terminal. The Home projects approved aggregate fields, and the manifest marks private operations as sensitive. This code gives the warning workflow no authority to read Auth inventory, credential values or native records. Keep page capture, assistant tools, chat, clipboard, persistence, environment projection, encrypted transfer and Mesh outside any credential workflow. `src/scanner.mjs:4–50`, `cli.mjs:839–848,863–877`, `ui/home.js:210–253`, `plugin.json:165–200`.

## 7. Standing-rule conflicts

| Constraint | Finding |
| --- | --- |
| Effective registry and scope enforcement require runtime proof | The loader integration is present, but Core discovery can return installed entries independently of project activation. The fixture and manifest grant checks do not establish active coverage or actual scope enforcement. A-002. |
| Domain-specific trust | Website signing uses an Auth key, while the consumer verifies sessions. The website’s route-bound proof is a separate mechanism from native credential action authorization. A-003 and A-004. |
| Operator holds | Keep the Card Git push and npm publication approval, credential implementation approval, conditional native warning review, and separately scoped real test approval as blocked tasks. The documentation handoff is separate from product release. A-006. |

## 8. Quality baseline

On `Gregorys-Mac-mini.local` (arm64), `total-recall code-quality run --tier full` ran both configured gates at clean `f8a73ef` before retry edits. The checker exited 0 with zero findings and zero skipped gates. `plugin-compliance` exited 0 and the raw test report showed 32 passes, 0 failures. Receipt `e997c707-5439-4778-a02b-308cc1fae7b7`, 2026-12-05T13:12:02Z. Neither a separate lint gate nor a typecheck is configured.

The historical Card test and validator numbers belong to the retired UI. The credential audit’s 121 passes at its four recorded revisions remain scoped comparison evidence and include the stated dependency differences. This retry checked the Security fixtures and relevant pinned Core source. It did not reproduce the historical multi-owner runs or native warning result.

## 9. Debt and dead code

Commit `6afef91` removed `ui/card.js`, `ui/panel.js`, `ui/DESIGN.md` and `test/card-logic.test.mjs` while introducing the native Home and blocks. Card-specific token names, wrapper and test plans are archival history. Verify the surviving experience at all three requested widths and preserve live-state, keyboard, focus and touch acceptance in M-02. The current website generator still imports Helmet and applies headers only. M-04 retains the installed and standalone consumer proof.

## 10. Deploy and operations

This handoff consists of documentation review and landing. Source, package, deployed instance and running policy each require their own product evidence. The product push and npm publication hold stays in M-03. Credential deployment, enrollment and real-account operations remain subject to separately scoped approval in M-15.

## 11. Content and product fit

The native Home owns Security assessment discovery. Its status reports capabilities; warning availability remains its own question. For owner-reviewed metadata, distinguish existing warnings, no warnings shown and an unavailable surface. Warning inventory and count remain unknown. Keep remediation and recovery in the native manager until the owner authorizes a separate trial.

## 12. Findings register

| ID | Severity | Finding and evidence | Disposition |
| --- | --- | --- | --- |
| A-001 | P2-medium | Card implementation and its validator target were superseded in `6afef91`. The Home loads through `plugin.json:212–232`; its fixture covers status and redaction without measuring installed browser layout. | Preserve verified card retirement and continue installed Home acceptance in M-02. |
| A-002 | P1-high | Security uses the host loader, checks declarations and scans per plugin. Activation, runtime enforcement and actual fleet coverage remain open. `cli.mjs:420–475`, `src/machines.mjs:122–164`, `test/security.test.mjs:52–74`. | M-01. |
| A-003 | P1-high | The signed runtime middleware passes the loopback fixture. The scorecard test mocks HTTPS; the generated contract only covers headers. `test/security.test.mjs:95–171`, `cli.mjs:378–412,587–590`. | M-04. |
| A-004 | P1-high | Existing capability status is safe for passive metadata. Actual native warnings, no-secret exclusions and separate browser authority still need evidence. Credential findings S-001 to S-005, `cli.mjs:839–877`, and pinned Core extension paths in §5. | M-06 to M-11 under their own gates. |
| A-005 | P2-medium | No credential action, recovery, rollback, installed policy or owner acceptance was verified. Credential finding S-006 and the limits in §8. | M-12 to M-15. |
| A-006 | P1-high | Source trackers and credential review scope document outstanding operator approvals. | Hold M-03, M-05, M-06 and M-15. Block downstream product work on its prerequisites. |

## 13. Impact on the requested change

The two projects share `cli.mjs`, Auth and Mesh integration boundaries, redacted evidence and the meaning of status. The Home already consumes the same no-secret capability projection that credential review can reuse. M-02 supplies Home-specific acceptance. M-08 and M-09 retain specific proof that any future metadata path avoids prohibited owners and side effects. Reuse the same evidence format while keeping actual test scope and approval separate. In particular the fleet needs Mesh for posture, and the credential boundary excludes Mesh for warnings or action data. Site Shield needs Auth for signing, and warning paths exclude Auth inventory or value projection.

M-01, M-02 and M-04 can proceed within their authorized assessment scopes before M-03. For the credential lane, M-06 is conditional owner evidence and may stay unavailable while approved synthetic work advances. M-05 precedes credential product changes. M-07 through M-09 and M-11 precede M-10. Isolation, recovery, verification and independent review precede the scoped owner decision in M-15.

## 14. Decisions

| Decision | Default pending evidence or approval |
| --- | --- |
| Product push and publication | Hold M-03 until Card acceptance and explicit operator approval. |
| Credential implementation | Hold M-05 pending an explicit decision on synthetic, no-secret work. |
| Native warnings availability | Keep M-06 blocked until the owner can present existing, selectively visible metadata. |
| Real-account use or enrollment | Hold M-15 for a separately scoped owner decision after independent review. |

## 15. Verification of historical completion claims

| Checked items | Code or historical evidence | Verified scope |
| --- | --- | --- |
| Card Phase 0 audit and three design findings (4) | Archived audit and `1341933:ui/card.js` show the old component, literal colors and absence of the named host-token and reduced-motion rules. | Audit and original gaps are historical. The original validator’s exact occurrence count is reported evidence. |
| Card Phase 1 tokenization, raw colors, host tokens, reduced motion, design and unit test (6) | `6afef91^:ui/card.js:8–36,236`, `ui/DESIGN.md:15–41` and `test/card-logic.test.mjs:6–18` at the same revision. | Token block, bindings, motion rule, design and test existed. A literal shadow color at line 35 and the test’s string checks limit the historical “all raw colors” claim. Current Home supersedes those artifacts. |
| Card Phase 2 tests, validator and prose review (3) | Historical tracker records the retired component’s test and validator counts and editorial review. §8 supplies the observed current receipts. | Historical results are recorded as such. The current package’s gates supersede the retired test and validator receipts. Editorial review is documentation evidence. |
| Card SE-H01, SE-H02 and focused blocks (3) | `cli.mjs:712–715,863–877`, `ui/home.js:85–169,181–280`, `plugin.json:165–232`, design, ten blocks and `test/{manifest,security,ui}.test.mjs`. `package.json:15–24` includes Home and chunks. | Home, read-only Network, deliberate controls and source/package coverage verified. Earlier installed and dry-run receipts are historical. Live dark-dashboard acceptance remains open. |
| Card local quick start (1) | README, archived evidence and `test/devices.test.mjs:8–70` support the six scoped checks included in §8. | Links and bounded fixture behavior, without any live hardware or provider verification. |
| Credential Phase 0 owner paths, baseline, native warning record and document suite (4) | `cli.mjs:25–38,784–877`, `src/machines.mjs:116–164`, pinned Core extension (§5), historical credential audit §§3–8 and 11, and archived document suite. | Current Security and pinned Core source rechecked. Historical Auth and Mesh revisions, baseline and native unavailability are separately sourced records. No current warning count, live coverage or broker completion follows from these records. |

## 16. Disposition ledger

Source task counts are **SECURITY_CARD 7 open of 24 (17 checked)** and **SECURITY_CREDENTIAL_BOUNDARY 11 open of 15 (4 checked)**. IDs follow unchecked checkbox order in each archived source tracker.

| Source task ID | Source task | Disposition | Evidence or remaining acceptance |
| --- | --- | --- | --- |
| CARD-1 | Inspect card rendering on dark dashboard at 360px mobile viewport | Merged into M-02 | Mobile dark-dashboard receipt. |
| CARD-2 | Inspect card rendering on dark dashboard at 768px tablet viewport | Merged into M-02 | Tablet dark-dashboard receipt. |
| CARD-3 | Inspect card rendering on dark dashboard at 1280px desktop viewport | Merged into M-02 | Desktop dark-dashboard receipt. |
| CARD-4 | Confirm complete eradication of legacy template code and simulated state | Merged into M-02 | Commit `6afef91` removed the legacy card and panel. Current Home source and JSDOM verify the passive status projection. The installed dashboard still needs the live-state check. |
| CARD-5 | Await operator authorization for git push and npm package publication | Merged into M-03 | Operator push and npm publication hold. Product release waits for M-01, M-02 and M-04. |
| CARD-6 | SE-B01. Replace legacy directory scanning with effective registry coverage. Verify scope enforcement and redacted scanning against installed plugins, and fleet completeness on authorized targets. | Merged into M-01 | Host-loader integration exists. Active registry coverage, runtime scope and authorized fleet proof remain open. |
| CARD-7 | SE-B02. Deliver and prove live server enforcement, failure output and actual audit scoring. Verify generated/standalone dependency contract before card readiness. | Merged into M-04 | Defensive middleware and the header audit exist. Installed consumer and dependency acceptance remain open. |
| CRED-1 | Obtain approval before product changes. | Merged into M-05 | Explicit approval before credential-product changes. |
| CRED-2 | Revisit a metadata-only native warnings view if the owner can make existing warnings available without an unlock or check performed by an agent. | Merged into M-06 | Existing, selectively visible native metadata and owner involvement required. Warning inventory and count remain unknown. |
| CRED-3 | S-001. Verify native warning provenance, allowlist and unavailable outcomes. | Merged into M-07 | Synthetic provenance, field allowlist and unavailable-state checks after M-05. |
| CRED-4 | S-002. Verify no warning metadata operation consults Auth list/catalog or secret-derived fields. | Merged into M-08 | Current Security capability status avoids Auth. The future warning path still needs proof after M-05. |
| CRED-5 | S-004. Verify warnings and credential-path status never use environment, transfer or mesh endpoints. | Merged into M-09 | Current capability status avoids transport. The future credential path still needs proof after M-05. |
| CRED-6 | S-003. Prove one-use, exact-browser-action admission and native custody using synthetic entries. | Merged into M-10 | Separate authority design in M-11 and metadata-boundary proofs precede synthetic acceptance. |
| CRED-7 | S-005. Separate the authority from the current extension package and broad Brain token. | Merged into M-11 | Core extension authority stays separate. Source and package proof after M-05. |
| CRED-8 | S-006. Prove denial, disabled/absent behavior, capture isolation, recovery and rollback. | Merged into M-12 | Denial, isolation and owner recovery evidence follows M-10 and M-11. |
| CRED-9 | Record new fixture output and the owner experience across CLI and browser boundaries. | Merged into M-13 | Consolidate synthetic evidence and owner experience after M-12. |
| CRED-10 | Review source, package, runtime and policy evidence independently. | Merged into M-14 | Independent review follows M-13 and precedes the owner decision. |
| CRED-11 | Obtain a separately scoped owner decision before a real test. | Merged into M-15 | Separate owner decision after M-14. Real testing, enrollment and publishing stay outside current scope. |

All 18 source tasks have one disposition. 18 merged, 0 verified done, 0 obsolete. M-02 consolidates four related items and carries the already verified source-code portion as evidence.

Master tracker counts are **15 open of 19**, including **3 ready**, **4 blocked by operator or native availability** and **8 blocked by upstream credential tasks**. Four completed consolidation milestones are M-00a through M-00d.

## Completion checklist

- [x] Sections 1–16 record scope, evidence, dependencies and decisions.
- [x] Configured baseline gates passed on the Mac mini before retry edits.
- [x] Source completion claims checked at their evidenced scope and every open task mapped once.
- [x] Holds retained as blocked tasks.
