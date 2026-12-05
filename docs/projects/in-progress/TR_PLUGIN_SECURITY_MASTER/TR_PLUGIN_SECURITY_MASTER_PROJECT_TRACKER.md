# TR_PLUGIN_SECURITY_MASTER — Project Tracker

> **Project Prefix**: `TR_PLUGIN_SECURITY_MASTER`
> **Kanban State**: 🏗️ In Progress
> **Author**: Claude, updated by Codex
> **Date**: 2026-12-05
> **Based on audit**: [TR_PLUGIN_SECURITY_MASTER_AUDIT.md](TR_PLUGIN_SECURITY_MASTER_AUDIT.md) (Complete, `25a741c`)

**19 master tasks, 4 done, 15 open.** Of the open tasks, 3 are ready, 4 are blocked by operator decisions or native availability, and 8 are blocked by upstream credential tasks. Sources: SECURITY_CARD 7 open of 24 and SECURITY_CREDENTIAL_BOUNDARY 11 open of 15.

---

## ✅ Phase 0. Audit and consolidation

- [x] M-00a. Read both source projects and the owning code.
- [x] M-00b. Verify completion claims against code and qualify historical evidence.
- [x] M-00c. Record one disposition for each of the 18 open source tasks.
- [x] M-00d. Archive both source project folders with successor pointers.

## ⏳ Phase 1. Registry, Home and website acceptance

- [ ] M-01. Verify effective registry, redaction, runtime scope checks and authorized fleet coverage through the installed CLI (SE-B01). Depends on the Core registry, `tr-plugin-auth` and `tr-plugin-mesh`.
- [ ] M-02. Verify the installed native Home on the dark dashboard at 360, 768 and 1280 px. Exercise the live-state, layout and accessible-control checks, including the surviving acceptance from the legacy-template task. Depends on the Core dashboard.
- [ ] M-04. Verify live website enforcement, failure output, scoring and the generated and standalone dependency contract in the installed consumer (SE-B02). Depends on `tr-plugin-auth` and the authorized website consumer.

## ⏳ Phase 2. Product release hold

- [ ] M-03. **Blocked by operator hold.** Await explicit authorization for product Git push and npm publication after M-01, M-02 and M-04.

## ⏳ Phase 3. Credential boundaries and synthetic acceptance

- [ ] M-05. **Blocked by operator approval.** Obtain explicit approval before any credential product change.
- [ ] M-06. **Blocked by native warning availability.** Revisit only if the owner can responsibly present existing, selectively readable Chrome or Apple Passwords warning metadata. The warning inventory and count are unknown.
- [ ] M-07. **Blocked by M-05.** Verify fictional warning provenance, allowlist and explicit no-warnings or unavailable outcomes (S-001).
- [ ] M-08. **Blocked by M-05.** Prove the intended warning or capability path avoids Auth list/catalog and secret-derived fields (S-002). Depends on `tr-plugin-auth`.
- [ ] M-09. **Blocked by M-05.** Prove credential-path status and warnings exclude environment, capture, transfer, projection and Mesh endpoints (S-004). Depends on Core, `tr-plugin-auth` and `tr-plugin-mesh`.
- [ ] M-11. **Blocked by M-05.** Establish authority separate from the extension package, capture and Brain token (S-005). Depends on Core.
- [ ] M-10. **Blocked by M-07 through M-09 and M-11.** Prove one-use exact-action admission and native custody on synthetic entries (S-003). Depends on the approved separate local path and native manager.
- [ ] M-12. **Blocked by M-10 and M-11.** Prove denial, disabled or absent behavior, isolation, owner recovery and rollback on synthetic fixtures (S-006).

## ⏳ Phase 4. Verification and independent review

- [ ] M-13. **Blocked by M-12.** Record fixture output and the owner experience across CLI and browser boundaries.
- [ ] M-14. **Blocked by M-13.** Independently review source, package, runtime and policy evidence.
- [ ] M-15. **Blocked by M-14 and separately scoped operator approval.** Record a decision covering the exact test account, duration, intervention and rollback before a real test. Preserve distinct approvals for enrollment, policy changes and publication.

## Evidence

- [Disposition ledger and code evidence](TR_PLUGIN_SECURITY_MASTER_AUDIT.md)
- [SECURITY_CARD archive](../../archived/SECURITY_CARD/ARCHIVED.md) and [local quick-start evidence](../../archived/SECURITY_CARD/evidence/local-quick-start.md)
- [SECURITY_CREDENTIAL_BOUNDARY archive](../../archived/SECURITY_CREDENTIAL_BOUNDARY/ARCHIVED.md) and [UX impact](../../archived/SECURITY_CREDENTIAL_BOUNDARY/SECURITY_CREDENTIAL_BOUNDARY_UX_IMPACT.md)

---

## Action Log

| Timestamp (UTC) | Agent | Action | Outcome | Evidence |
| --- | --- | --- | --- | --- |
| 2026-12-05T13:30:00Z | Claude | Ran Total Recall preflight, loaded project-management, read both source projects and the owning code (`cli.mjs`, `src/site-shield.mjs`, `ui/`, `test/security.test.mjs`) | Source counts confirmed: 7 of 24 and 11 of 15 open. Card claims for `ui/card.js`, `ui/DESIGN.md`, `test/card-logic.test.mjs` found stale: deleted in `6afef91`. No `tr-security-card` reference remains | [Audit §15](TR_PLUGIN_SECURITY_MASTER_AUDIT.md) |
| 2026-12-05T13:40:00Z | Claude | Wrote the master audit, PRD, architecture, development plan and tracker. Mapped 18 open source tasks once each: 17 merged, 1 verified done, 0 obsolete | 15 open master tasks. Release, approval, native-warnings and real-test holds kept as blocked tasks. No source changed and no gate run | [Ledger](TR_PLUGIN_SECURITY_MASTER_AUDIT.md) |
| 2026-12-05T13:45:00Z | Claude | Archived SECURITY_CARD and SECURITY_CREDENTIAL_BOUNDARY to `docs/projects/archived/` with `ARCHIVED.md`. Deleted nothing | Both folders moved whole, including evidence and the UX impact file | `docs/projects/archived/` |
| 2026-12-05T13:12:03Z | Codex | Re-ran the configured full gate on the Mac mini after the prior route reported a machine-wide lock. | Plugin compliance and the 32-test suite passed, with exit 0 and zero findings. The run held the normal lock. | Code Quality receipt `e997c707-5439-4778-a02b-308cc1fae7b7`, clean `f8a73ef` |
| 2026-12-05T13:16:13Z | Codex | Revalidated the inherited consolidation using the archived source trackers, Security code and fixtures, retired card history and pinned Core source. Corrected the audit validator failures and updated the audit, requirements, architecture, plan and tracker in order. | The original 18 open tasks have 18 distinct ledger rows, all merged. The previous verified-done claim conflated legacy source removal with live-state acceptance. M-02 now carries both parts. M-11 precedes M-10, and each hold remains explicit. | [Audit §§7–16](TR_PLUGIN_SECURITY_MASTER_AUDIT.md) and [development plan](TR_PLUGIN_SECURITY_MASTER_DEVELOPMENT_PLAN.md) |
| 2026-12-05T13:17:39Z | Codex | Verified the ledger and dependency order, preserved the archive moves, updated the successor notices and repaired the README links. Ran project validation, next-task discovery and the full Mac mini gates. | All 13 preserved files are byte-identical to their original versions. The audit validator passed, and Project Manager selects only this tracker and M-01. Both configured gates exited 0 with 32 tests passed and zero findings. The diff contains documentation changes only. | Git rename and diff checks against `25a741c`; audit and next-task helper output; Code Quality receipt `319c0e21-e2be-4820-ae75-c80a349a83d4` |
| 2026-12-05T13:17:39Z | Codex | Prepared the documentation for harness-owned review, commit and landing. | This checkout contains the documentation handoff. The product push, publication and credential trial approvals remain blocked. | `f8a73ef` is the inherited consolidation commit; this session's documentation updates are in the assigned worktree. |
