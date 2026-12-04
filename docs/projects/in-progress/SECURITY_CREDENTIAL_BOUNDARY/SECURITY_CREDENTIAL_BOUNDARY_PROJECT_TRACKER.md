# SECURITY_CREDENTIAL_BOUNDARY — Project Tracker

> **Project Prefix**: `SECURITY_CREDENTIAL_BOUNDARY`
> **Kanban State**: 🏗️ In Progress
> **Author**: Codex
> **Date**: 2026-11-21
> **Based on audit**: [SECURITY_CREDENTIAL_BOUNDARY_AUDIT.md](SECURITY_CREDENTIAL_BOUNDARY_AUDIT.md) (Complete, `287e0e1`)

---

## Phase 0. Audit and document review

- [x] Verify Security, Auth, Chrome and Mesh code paths at identified revisions.
- [x] Run scoped isolated pre-change baselines and record dependency differences.
- [x] Record that no selective native warning inventory was available. Keep the count unknown.
- [x] Write the audit, PRD, architecture, development plan and tracker in order.
- [ ] Obtain approval before product changes.
- [ ] Revisit a metadata-only native warnings view if the owner can make existing warnings available without an unlock or check performed by an agent.

## Phase 1. Metadata boundary

- [ ] S-001. Verify native warning provenance, allowlist and unavailable outcomes.
- [ ] S-002. Verify no warning metadata operation consults Auth list/catalog or secret-derived fields.
- [ ] S-004. Verify warnings and credential-path status never use environment, transfer or mesh endpoints.

## Phase 2. Isolated action proposal

- [ ] S-003. Prove one-use, exact-browser-action admission and native custody using synthetic entries.
- [ ] S-005. Separate the authority from the current extension package and broad Brain token.
- [ ] S-006. Prove denial, disabled/absent behavior, capture isolation, recovery and rollback.

## Phase 3. Verification

- [ ] Record new fixture output and the owner experience across CLI and browser boundaries.
- [ ] Review source, package, runtime and policy evidence independently.
- [ ] Obtain a separately scoped owner decision before a real test.

## Current handoff

The [audit](SECURITY_CREDENTIAL_BOUNDARY_AUDIT.md) is complete for its original source and fixture scope. The [PRD](SECURITY_CREDENTIAL_BOUNDARY_PRD.md), [architecture](SECURITY_CREDENTIAL_BOUNDARY_ARCHITECTURE.md) and [development plan](SECURITY_CREDENTIAL_BOUNDARY_DEVELOPMENT_PLAN.md) still describe proposed work based on that audit. The Mac mini checkout review below supplements the historical baseline at `287e0e1` and the SSSS update at `241292e`.

The first open item remains **Obtain approval before product changes**. Native warnings are **unavailable** and the count is **unknown**. Revisit only when the owner opens an existing view limited to approved site origins and displayed warning classes, without an agent unlock, a new check or account-detail exposure. Implementation, a real-account trial, enrollment and release each remain subject to their documented approvals. The project stays in progress until the full suite, audit, documented work and final verification are complete.

## Evidence

- [Complete scoped audit and warnings status](SECURITY_CREDENTIAL_BOUNDARY_AUDIT.md)
- [PRD](SECURITY_CREDENTIAL_BOUNDARY_PRD.md)
- [Architecture](SECURITY_CREDENTIAL_BOUNDARY_ARCHITECTURE.md)
- [Development plan](SECURITY_CREDENTIAL_BOUNDARY_DEVELOPMENT_PLAN.md)
- [UX impact assessment](SECURITY_CREDENTIAL_BOUNDARY_UX_IMPACT.md)

## Action Log

| UTC | Actor | Action | Result | Evidence |
| --- | --- | --- | --- | --- |
| 2026-11-21T08:41:55Z | Codex | Ran scoped Auth, Mesh and Security baselines in clean scratch exports. | 76 Auth, 31 Mesh, 3 Security. All passed. Mock transports and synthetic data only. | Audit §8 |
| 2026-11-21T08:43:16Z | Codex | Ran the existing Core browser UI helper suite in a clean export. | 11 passed. Browser process and native data were outside the run. | Audit §8 |
| 2026-11-21T08:45:34Z | Codex | Verified the standalone audit was written and all 14 sections existed. Recorded separately supplied warning UI outcome. | Scoped audit complete. Warning list and count unavailable. | Audit §11 and §14 |
| 2026-11-21T08:46:45Z | Codex | Wrote the PRD, architecture, development plan and tracker in order. | Documentation ready for review. Implementation paused. | This project set |

- 2026-12-01T21:02:12Z — Codex verified the owner dependency update to SSSS 0.14.8. The configured gate commands passed on the Mac mini. Project scaffold repair separately reported a current 0.14.8 receipt.

### 2026-12-04T19:42:13Z — Codex reconciled the handoff and attempted Mac mini verification

- `total-recall project-manager status --repo tr-plugin-security --project SECURITY_CREDENTIAL_BOUNDARY --json` and `total-recall project-manager plan --repo tr-plugin-security --project SECURITY_CREDENTIAL_BOUNDARY --json` each exited `0`. The registered suite has five files, four of fifteen tasks checked, verification false and no next eligible dispatch. The first open item is the product approval. `total-recall meta-harness watch mx8ij82k-b7b38711 --tail 0 --json` exited `0` and linked the existing parent to attempt `mx9dx7wt-9dad6bf8`. The parent retained a historical `auth_unavailable` Decision selection error and the current attempt was running with no pending approval requests. `total-recall recall 'SECURITY_CREDENTIAL_BOUNDARY explicit owner approval product changes' --brain tr-plugin-security --local` exited `0` and returned the audit's awaiting-approval decision. No explicit product approval was found in the assignment, project files or handoff. The existing job owns review and landing of this documentation patch.
- `total-recall git status --porcelain=v1 --untracked-files=all` and `total-recall git rev-parse HEAD HEAD^{tree} origin/main` exited `0`. The assigned worktree began clean at `25a741c79851b770d477eebc686a4a2505333ee7`, tree `c234fe67a4966f06523cc826c60fdf730fcd9208`, matching the local `origin/main` ref. The registered checkout also reported a clean state at that commit and tree. `total-recall git diff 287e0e1..HEAD -- cli.mjs src test ui` exited `0` with no changes. `total-recall git diff 287e0e1..HEAD -- plugin.json` exited `0` and showed the version change from `0.4.1` to `0.4.4`. The package pins and gate configuration changed since the audit. The Dec 1 tracker entry describes `241292e` and provides no current gate receipt.
- `total-recall mesh exec macmini --timeout 20 'hostname && sw_vers -productVersion && uname -m && cd /Users/gregoryiteen/github/tr-plugin-security && total-recall git rev-parse HEAD HEAD^{tree} && total-recall git status --porcelain=v1 --untracked-files=all && total-recall code-quality config check --json && node --version && npm --version'` exited `1` because the target is the current node. `hostname`, `sw_vers -productVersion` and `uname -m` exited `0` and reported `Gregorys-Mac-mini.local`, `27.2.1` and `arm64`. `node --version`, `npm --version` and `npm ls --depth=0` exited `0` with Node `26.14.0`, npm `11.21.3`, SSSS `0.14.8`, jsdom `26.1.0` and Total Recall dev dependency `3.52.20` in the assigned worktree.
- `total-recall code-quality config check --json` exited `1`. The projected config satisfies its schema and both commands resolve. The assigned worktree has no matching SSSS config record. Importing or changing gate configuration was outside this verification.
- The assigned worktree config requires `total-recall code-quality plugin-check` (fast) and `npm run test` (full), with `npm run test` expanding to `node --test test/*.test.mjs`. Source review found manifest and JSDOM checks, synthetic device/scanner/crypto/Auth fixtures, mocked responses and loopback HTTP. No native warnings view, live Auth inventory, provider, peer operation or account trial was exercised. The preliminary `node -p 'require.resolve("helmet")'` probe exited `1` with `MODULE_NOT_FOUND`. The follow-up below resolved whether that probe mattered to the plugin runtime.
- `env -i PATH="$PATH" HOME="$HOME" NPM_CONFIG_OFFLINE=true NPM_CONFIG_USERCONFIG=/dev/null NPM_CONFIG_GLOBALCONFIG=/dev/null TR_CODE_QUALITY_NODE=macmini total-recall code-quality run --tier full` exited `2` before running gates because the sanitized process did not resolve the Mesh alias as the sanctioned host. Replacing only the selector with the verified hostname in `env -i PATH="$PATH" HOME="$HOME" NPM_CONFIG_OFFLINE=true NPM_CONFIG_USERCONFIG=/dev/null NPM_CONFIG_GLOBALCONFIG=/dev/null TR_CODE_QUALITY_NODE=Gregorys-Mac-mini.local total-recall code-quality run --tier full` exited `3` before running gates. A separate Total Recall check held the machine-wide lock. `ps -p 74028,74010,74656 -o pid=,ppid=,etime=,stat=,time=,comm=` and `lsof -a -p 74028,74656 -d cwd -Fn` exited `0` and confirmed a live checker and npm child in the Total Recall repo. `total-recall code-quality report --runs --json` exited `0` and returned an empty receipt list for this worktree.
- `node .agent/skills/project-management/scripts/check-audit.mjs docs/projects` initially exited `1` because the checker expects a plain-text audited commit and `A-nnn` register IDs. It exited `0` after the audit heading field and finding register were corrected. Each `A-nnn` audit ID now maps to its original `S-nnn` reference. The audit handoff records one workstream. This validation covers the document structure and leaves the historical source and test findings intact.

### 2026-12-04T19:44:15Z — Codex verified both configured gates on the Mac mini

- The machine-wide lock cleared. Retrying the verified-host command above started both gates on the assigned worktree. Plugin compliance exited `0`. The test subprocess exited `1` before loading the suite because npm rejected `/dev/null` as both its user and global config. Code Quality exited `2`, receipt `d9cca83b-db5f-4096-9f1a-048ce845c7b0`. `total-recall code-quality report raw test` exited `1` and showed the duplicate path error.
- Used distinct nonexistent npm configuration paths, a minimal inherited environment and offline npm. The exact command exited `0`.

  ```sh
  test ! -e "$PWD/.agent/skills/code-quality/.gate-user-npmrc" && test ! -e "$PWD/.agent/skills/code-quality/.gate-global-npmrc" && env -i PATH="$PATH" HOME="$HOME" NPM_CONFIG_OFFLINE=true NPM_CONFIG_USERCONFIG="$PWD/.agent/skills/code-quality/.gate-user-npmrc" NPM_CONFIG_GLOBALCONFIG="$PWD/.agent/skills/code-quality/.gate-global-npmrc" TR_CODE_QUALITY_NODE=Gregorys-Mac-mini.local total-recall code-quality run --tier full
  ```

- `total-recall code-quality report --runs --json`, `total-recall code-quality report raw plugin-compliance` and `total-recall code-quality report raw test` each exited `0`. Receipt `43ea5170-7f79-4f89-bafd-ce412258e224` ran from `19:43:22.858Z` to `19:43:24.029Z`. Plugin compliance exited `0`. `npm run test` exited `0` with 32 passed, 0 failed and 0 skipped. Both configured gates ran and Code Quality recorded zero findings. Dependencies were already present. The gate configuration digest was `5e1f2f4d9040d93fe7a125f89b3313dface60c8efff827a121eeaf4aa33e3b2c`.
- The tested source was Security `25a741c79851b770d477eebc686a4a2505333ee7`, base tree `c234fe67a4966f06523cc826c60fdf730fcd9208`, with audit and tracker edits in the worktree. The receipt accurately reports `cleanSource: false`. `total-recall git diff --exit-code HEAD -- cli.mjs src ui test plugin.json package.json package-lock.json .agent/skills/code-quality/config.json` exited `0`. `total-recall git status --porcelain=v1 --untracked-files=all` exited `0` and listed only the audit and tracker edits.
- `env -i PATH="$PATH" HOME="$HOME" node --input-type=module -e 'import { run } from "./cli.mjs"; await run(["node", "total-recall", "security", "status", "--json"]);'` exited `0` and returned `master_key_state: "not-checked; use token status"`. Source review of `cli.mjs:378–411` confirmed that the `helmet` import is text in the sample Express snippet. The configured plugin and fixture gates require no dependency fix or additional approval. The scoped status check establishes capabilities only. Native warnings remain unavailable and the count remains unknown.
- The full gate process was joined. `test ! -e .agent/skills/code-quality/.check.lock && test ! -e .agent/skills/code-quality/.gate-user-npmrc && test ! -e .agent/skills/code-quality/.gate-global-npmrc` exited `0`. A temporary-directory check found zero remaining Security fixture directories created during the run. The durable gate receipts are in the checkout's ignored Code Quality reports directory.
- The original tracker checkboxes stand. The owner decision remains open, along with native warning provenance, the proposed metadata and broker acceptance work, independent package/runtime/policy verification, the separately approved real-account trial, enrollment and release. `total-recall git unmerged` exited `0` and listed the two local documentation edits and the unrelated Security Card attempt `23e12dc` on `meta-harness/route-mx8netzp-317a9894-1-codex`. Review and landing of this documentation patch remain with the existing Metaharness job.

### 2026-12-04T19:48:30Z — Claude Code re-verified the workstream on the Mac mini at the committed documentation revision

- Scope: documentation reconciliation and credential-free verification only. No product source, gate configuration, Auth inventory, browser data, native warnings view, peer transfer or real account was touched.
- `hostname` printed `Gregorys-Mac-mini.local`. `total-recall git rev-parse HEAD HEAD^{tree} origin/main` exited `0` with HEAD `350338130e5334a0c111131cf35c22c2617dee09` (the previous attempt's audit and tracker edits committed), tree `10c43fc655b502ebc75d1e5e9b4aafea616dd07d`, and local `origin/main` `25a741c79851b770d477eebc686a4a2505333ee7`. `total-recall git status --porcelain=v1 --untracked-files=all` exited `0` with an empty tree. `total-recall git diff --exit-code 287e0e1 HEAD -- cli.mjs src ui test` exited `0`: product source is unchanged since the audited commit.
- `total-recall project-manager status --repo tr-plugin-security --project SECURITY_CREDENTIAL_BOUNDARY --json` exited `0`: five-file suite present, 4 of 15 tasks done, `verified: false`, next task "Obtain approval before product changes.", job `mx8ij82k-b7b38711` running. `total-recall recall "SECURITY_CREDENTIAL_BOUNDARY owner approval product changes" --brain tr-plugin-security --local` exited `0` and returned only this tracker with the approval item open. No explicit owner approval exists in the assignment, project files, handoff or memory, so the item stays open.
- Ran the configured full tier exactly as follows. The command exited `0`.

  ```sh
  test ! -e "$PWD/.agent/skills/code-quality/.gate-user-npmrc" && test ! -e "$PWD/.agent/skills/code-quality/.gate-global-npmrc" && env -i PATH="$PATH" HOME="$HOME" NPM_CONFIG_OFFLINE=true NPM_CONFIG_USERCONFIG="$PWD/.agent/skills/code-quality/.gate-user-npmrc" NPM_CONFIG_GLOBALCONFIG="$PWD/.agent/skills/code-quality/.gate-global-npmrc" TR_CODE_QUALITY_NODE=Gregorys-Mac-mini.local total-recall code-quality run --tier full
  ```

  Receipt `2ceaa856-000a-4834-ad59-16e8b12c1e56`, `19:47:43.446Z`–`19:47:53.834Z`, revision `350338130e5334a0c111131cf35c22c2617dee09`, `cleanSource: true`, configuration `5e1f2f4d9040d93fe7a125f89b3313dface60c8efff827a121eeaf4aa33e3b2c`. Plugin compliance (`total-recall code-quality plugin-check`) exited `0`. `npm run test` exited `0`. `total-recall code-quality report raw test` exited `0`: 32 tests, 32 passed, 0 failed, 0 skipped. Code Quality cleared a stale machine-wide lock from recycled pid 59361 before it started the run.
- Cleanup: `test ! -e` on `.check.lock` and the two gate npmrc paths exited `0`. The background gate process was joined (exit `0`). The tree was clean afterwards.
- Gates needing more approval: none within this scope. Both configured gates are credential-free fixture and manifest checks. Any real-account trial, enrollment or release remains gated by its documented approval.
- Checkboxes: no new item is supported by current evidence, so none were checked. Native warnings remain **unavailable** and the count **unknown**.
- Remaining blockers: (1) explicit owner approval before product changes; (2) an owner-opened existing warnings view limited to approved origins and warning classes, with no agent unlock or new check; (3) Phase 1 S-001/S-002/S-004 and Phase 2 S-003/S-005/S-006 implementation, which depends on (1); (4) independent source, package, runtime and policy review, plus a separately scoped real-trial decision; (5) review and landing of this documentation patch on `main`. Under the Metaharness `unfinished attempt` commit, `main` remains at `25a741c`. The project stays in progress.
