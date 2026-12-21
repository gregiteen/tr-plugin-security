# SECURITY_CARD — Project Tracker

> **Project Prefix**: `SECURITY_CARD`
> **Kanban State**: 🏗️ In Progress
> **Author**: Antigravity
> **Date**: 2026-10-25
> **Audit Reference**: `docs/projects/in-progress/SECURITY_CARD/SECURITY_CARD_AUDIT.md`
> **PRD Reference**: `docs/projects/in-progress/SECURITY_CARD/SECURITY_CARD_PRD.md`
> **Architecture Reference**: `docs/projects/in-progress/SECURITY_CARD/SECURITY_CARD_ARCHITECTURE.md`
> **Plan Reference**: `docs/projects/in-progress/SECURITY_CARD/SECURITY_CARD_DEVELOPMENT_PLAN.md`

---

## 1. Project Overview
Modernize `<tr-security-card>` into a 100% tokenized, accessible, and structured security interface with zero validator warnings.

## 2. Phase 0 — Audit & Discoveries
- [x] Complete security card audit (`SECURITY_CARD_AUDIT.md`)
- [x] Identify raw hex values (24 instances)
- [x] Identify unreferenced host tokens (`--text-primary`, `--border`)
- [x] Identify missing reduced motion accessibility rules

## 3. Phase 1 — P0 & P1 Remediation
- [x] Add `--face-*` token block to `ui/card.js` `:host`
- [x] Replace all raw hex colors with token variables
- [x] Bind `--text-primary` and `--border` tokens
- [x] Implement `@media (prefers-reduced-motion: reduce)`
- [x] Update `ui/DESIGN.md` with complete token documentation
- [x] Add unit test suite in `test/card-logic.test.mjs`

## 4. Phase 2 — Verification & Gate Enforcement
- [x] Run `npm test` to verify zero test regressions (29/29 pass)
- [x] Run `record.mjs` to verify zero errors and zero card warnings (21 passed, 0 card warnings)
- [x] Confirm no sentences end with prepositions in document files

---

## 5. Action Log
| Timestamp (UTC) | Agent | Action Description | Outcome |
|---|---|---|---|
| 2026-10-25T19:05:00Z | Antigravity | Authored initial SECURITY_CARD_AUDIT.md | Complete |
| 2026-10-25T19:07:00Z | Antigravity | Authored PRD, ARCHITECTURE, and DEVELOPMENT_PLAN | Complete |
| 2026-10-25T19:07:30Z | Antigravity | Authored SECURITY_CARD_PROJECT_TRACKER.md | Initialized |
| 2026-10-25T19:08:00Z | Antigravity | Tokenized ui/card.js and added reduced-motion query | Complete |
| 2026-10-25T19:08:15Z | Antigravity | Updated ui/DESIGN.md and authored test/card-logic.test.mjs | Complete |
| 2026-10-25T19:08:35Z | Antigravity | Executed npm test and record.mjs validator | 29/29 tests pass, 0 card warnings |
| 2026-11-05T12:37:00Z | Antigravity | Audited live CLI integration: machine scan, plugins scan (34 plugins, real CVE/symlink findings), exit code 1 diagnostic bridge | 30/30 tests pass, verified live card renders real security posture |

## ⏳ Phase 5: Live Visual Inspection & Release Gate
Goal: Verify live visual rendering on dark dashboard and obtain release approval.

- [ ] Inspect card rendering on dark dashboard at 360px mobile viewport
- [ ] Inspect card rendering on dark dashboard at 768px tablet viewport
- [ ] Inspect card rendering on dark dashboard at 1280px desktop viewport
- [ ] Confirm complete eradication of legacy template code and simulated state
- [ ] Await operator authorization for git push and npm package publication

## Security CLI, scanning and website enforcement — 2026-11-05

- [ ] SE-B01. Replace legacy directory scanning with effective registry coverage. Verify scope enforcement and redacted scanning against installed plugins, and fleet completeness on authorized targets.
- [ ] SE-B02. Deliver and prove live server enforcement, failure output and actual audit scoring. Verify generated/standalone dependency contract before card readiness.

## Action Log

| Timestamp (UTC) | Agent | Action | Outcome | Evidence |
| --- | --- | --- | --- | --- |
| 2026-11-05T22:29:09Z | Codex | Audited the current plugin backend and CLI, ran the owner suite on the Mac mini, and updated the five project documents in order | 30 Node tests passed, exit 0. Runtime acceptance remains open. | [Audit](SECURITY_CARD_AUDIT.md) |
| 2026-11-05T23:48:21Z | Codex | Used the effective host plugin registry and Auth owner. Added real HTTP middleware for strict headers, session-bound CSRF, bot denial, one-use route-bound proof and rate limits. Made website grades describe observed HTTPS headers. | Security 0.3.5, disposable Mac mini `npm test` exit 0. 31 Node tests passed, including a real loopback HTTP server. Fleet and deployed consumer verification remain open. | `src/site-shield.mjs`, `cli.mjs`, `test/security.test.mjs` |

## Security Home acceptance

- [x] SE-H01. Native Home, read-only Network boundary, deliberate controls and redacted evidence.
- [x] SE-H02. Hand-authored SSSS coverage, bundled Auth, package and Mini verification.

## Action Log

- 2026-11-08T09:29Z, Codex, SE-H01 and SE-H02. Audited the Security manifest, owner CLI, renderer and published browser and design contracts. Confirmed `status --json` and `platforms --json` on the Mini. Recorded the read-effect mismatch and raw report exposure before authoring.
- 2026-11-08T09:41Z, Codex, SE-H01 and SE-H02. Authored Security 0.3.7 Home, root design and eight SSSS blocks. The owner suite passed 32 tests on the Mini. The first authoring record used the released CLI and could not resolve the chunk command. With the candidate CLI explicitly selected, all 14 authoring checks passed. A disposable candidate install read the real local platform and eight assessment profiles, and coverage returned all 20 operations with 45 non-sensitive data pointers. The package dry run included DESIGN.md, Home and the eight blocks. Privileged assessment and repair results used owner fixtures. Existing fleet and deployed consumer verification remain open.

## Focused operator blocks — 2026-11-08

- [x] Author and validate focused operator blocks and verify installed safe workflows.

| Timestamp (UTC) | Agent | Action | Outcome |
| --- | --- | --- | --- |
| 2026-11-08T23:05Z | Codex | Audited authenticated dashboard read and installed chunk catalog | 8 blocks, no missing operations or catalog diagnostics. The local read returned exit 0. |
| 2026-11-08T23:09Z | Codex | Audited assessment event delivery | The sandbox blocks the submit event and the prior test dispatched that event directly. |
| 2026-11-08T23:16Z | Codex | Validated 10 blocks, verified package contents and exercised the installed dashboard runner | Installed capability status returned exit 0. A disposable guided review returned incomplete with zero of nine observations. Owner suite passed 32 of 32 and verified click, Enter and required-field behavior. Every declared operation remains covered with zero catalog diagnostics. |

## ✅ Phase 6: Local quick-start verification

- [x] Link the [owner quick start](../../../../README.md#quick-start) and record the captured local scenario in [Local quick-start evidence](evidence/local-quick-start.md).


## Cross-owner AI control integration — 2026-12-17 (IC-v2)

**Proposed interfaces:** IC-05/08/09. Shared research design: `tr-plugin-ai-safety:research/ai-control-integration-20261217.md` (SHA-256 `f4eb1188083a6fad1fa4992cba21f0324352a68176a0368a95728a4e4e49bf98`).

G1/G2 disposable boundary fixtures, stop latency and path coverage before G4; no production scan/control changes. Preserve existing checkboxes and prior receipts; no implementation or closure claimed. Track G0–G5 under existing owner tasks.

## Action Log

| Timestamp (UTC) | Agent | Action | Result | Evidence |
| --- | --- | --- | --- | --- |
| 2026-11-21T07:54:46Z | Codex | Verified and linked the local quick start | Exit 0, 6 passed. The fixtures checked unverified manual coverage, bounded Android and Windows reports, and rejection of invented proof. Device and platform behavior used fixtures. No connected device, production host posture, website, remote fleet, Auth store, or permission repair was checked. | [Local quick-start evidence](evidence/local-quick-start.md) |
| 2026-12-03T07:32:37Z | Codex | Reviewed the shipped skill and the Security CLI against the owner's per-plugin hardening decision. | The skill's qualifier leaves an exception that the implementation does not support. The plugin auditor reads the host inventory, checks declarations and source per plugin, and rejects hardening before discovery. Record that boundary in place and bump the shipped skill and package to 0.4.4. | [Skill](../../../../skills/security/SKILL.md), [audit implementation](../../../../cli.mjs#L420), [CLI handler](../../../../cli.mjs#L672) |
| 2026-12-03T07:33:12Z | Codex | Rewrote the shipped skill in place and verified the 0.4.4 package metadata in the Mac mini checkout. | `npm test` exited 0 with 32 passing tests, including the plugin audit fixture. The checkout's `plugins --harden --json` handler returned `failed` and exit 1 with the host root unset. All version fields agree, and test fixture directories were removed. The harness owns the Git handoff. | [Skill](../../../../skills/security/SKILL.md), [audit fixture](../../../../test/security.test.mjs#L52), [manifest](../../../../plugin.json) |
| 2026-12-05T15:15:31Z | Codex | Reviewed the staged volume probe against the installed Security CLI and owner source. | The existing CLI lacks the command. Integrate the read-only diagnostic and verify it on the linked installation. | `total-recall security --help` and the staged owner patch. |
| 2026-12-05T15:20:58Z | Codex | Integrated the read-only macOS volume probe in the linked Security owner checkout. | The Mac mini owner suite passed 34 of 34 tests. Through the installed CLI the unlocked APFS Backup volume returned EPERM with exit 1, and the sibling Logic volume was readable. The probe did not change access. | Command manifest, `src/volumes.mjs`, and `test/volume-probe.test.mjs`. |


## Consolidated Open Tasks (Merged 2026-12-13)

> Merged from archived sibling folders in `docs/projects/archived/consolidated-2026-12-13/` to enforce one active project per repository without losing open tasks.

### From `SECURITY_CREDENTIAL_BOUNDARY` (11 open)
- [ ] Obtain approval before product changes.
- [ ] Revisit a metadata-only native warnings view if the owner can make existing warnings available without an unlock or check performed by an agent.
- [ ] S-001. Verify native warning provenance, allowlist and unavailable outcomes.
- [ ] S-002. Verify no warning metadata operation consults Auth list/catalog or secret-derived fields.
- [ ] S-004. Verify warnings and credential-path status never use environment, transfer or mesh endpoints.
- [ ] S-003. Prove one-use, exact-browser-action admission and native custody using synthetic entries.
- [ ] S-005. Separate the authority from the current extension package and broad Brain token.
- [ ] S-006. Prove denial, disabled/absent behavior, capture isolation, recovery and rollback.
- [ ] Record new fixture output and the owner experience across CLI and browser boundaries.
- [ ] Review source, package, runtime and policy evidence independently.
- [ ] Obtain a separately scoped owner decision before a real test.

| 2026-12-14T04:51:58.779Z | Antigravity | Thoughtfully merged 11 open task(s) from archived sibling project folders into SECURITY_CARD | Verified zero open tasks lost during one-project-per-repo consolidation |
- 2026-12-16T03:51:18.921Z — ChatGPT: Align owner release identity for Core SSSS 0.16.0 dependency cohort (32 passed, 2 skipped, 0 failed; release pending; no standalone plugin publication or deployment.)
- 2026-12-16T04:47:58.188Z — ChatGPT: Verify SSSS 0.17.0 owner release candidate (Isolated owner test suite passed; existing skip count retained. Commit and release pending.)
- 2026-12-17T12:30:50.137Z — ChatGPT: Refine existing five owner documents with research-backed IC-v2 cross-owner interfaces and gates (Documentation readback and scoped diff check; not implementation acceptance)
- 2026-12-21T19:50:27.515Z — Antigravity: Release security 0.4.9: tighten credential-default-review regex to eliminate false-positive vibebrain-remote update blocks (plugin-check ok=true (0 errors/warnings); test/machines.test.mjs 13/13 pass)
