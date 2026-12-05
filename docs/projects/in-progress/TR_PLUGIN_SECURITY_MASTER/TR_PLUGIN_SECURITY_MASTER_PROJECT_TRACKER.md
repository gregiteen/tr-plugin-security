# TR_PLUGIN_SECURITY_MASTER — Project Tracker

> **Project Prefix**: `TR_PLUGIN_SECURITY_MASTER`
> **Kanban State**: 🏗️ In Progress
> **Author**: Claude
> **Date**: 2026-12-05
> **Based on audit**: [TR_PLUGIN_SECURITY_MASTER_AUDIT.md](TR_PLUGIN_SECURITY_MASTER_AUDIT.md) (Complete, `25a741c`)

Counts: 19 tasks, 4 done, 15 open (3 ready, 4 blocked by hold, 8 gated behind M-05). Sources: SECURITY_CARD 7 open of 24, SECURITY_CREDENTIAL_BOUNDARY 11 open of 15.

---

## Phase 0. Consolidation (done)

- [x] M-00a. Read both source projects and the owning code.
- [x] M-00b. Verify completion claims against code.
- [x] M-00c. Write the disposition ledger. 18 source tasks mapped once.
- [x] M-00d. Archive both source projects with `ARCHIVED.md`.

## Phase A. Ungated code acceptance

- [ ] M-01. Registry coverage through the installed CLI, redaction, negative cases, fleet completeness. (SE-B01) Needs Core host registry, `tr-plugin-mesh`.
- [ ] M-02. Native Home at 360, 768 and 1280 px on the dark dashboard, no simulated state. (Card viewport tasks 1 to 3) Needs Core dashboard.
- [ ] M-04. Live server enforcement, failure output, scoring, generated and standalone dependency contract. (SE-B02) Needs `tr-plugin-auth`.

## Phase B. Release hold

- [ ] M-03. **BLOCKED (operator hold).** Await operator authorization for git push and npm publication. After M-01, M-02, M-04.

## Phase C. Credential boundary (gated)

- [ ] M-05. **BLOCKED (approval gate).** Obtain approval before product changes.
- [ ] M-06. **BLOCKED (external native UI).** Revisit metadata-only native warnings view. Needs Chrome and Apple Passwords owner access without unlock or agent-run check.
- [ ] M-07. Warning provenance, allowlist and unavailable outcomes. (S-001) Gated by M-05.
- [ ] M-08. No Auth list or catalog use. (S-002) Gated by M-05. Needs `tr-plugin-auth`.
- [ ] M-09. No environment, transfer or mesh endpoints. (S-004) Gated by M-05. Needs `tr-plugin-auth`, `tr-plugin-mesh`.
- [ ] M-10. One-use exact-action admission and native custody on synthetic entries. (S-003) Gated by M-05, M-07 to M-09. Needs Core extension, local broker.
- [ ] M-11. Authority separate from extension package and Brain token. (S-005) Gated by M-05. Needs Core extension and route.
- [ ] M-12. Denial, disabled or absent behavior, capture isolation, recovery, rollback. (S-006) Gated by M-10, M-11.

## Phase D. Verification

- [ ] M-13. Fixture output and owner experience across CLI and browser boundaries. Gated by M-12.
- [ ] M-14. Independent review of source, package, runtime and policy. Gated by M-13.
- [ ] M-15. **BLOCKED (owner decision).** Separately scoped owner decision before any real test.

Superseded history: card Phases 0 to 4 (17 done tasks) and the 4 done credential Phase 0 tasks live in the archived trackers.

---

## Action Log

| Timestamp (UTC) | Agent | Action | Outcome | Evidence |
| --- | --- | --- | --- | --- |
| 2026-12-05T13:30:00Z | Claude | Ran Total Recall preflight, loaded project-management, read both source projects and the owning code (`cli.mjs`, `src/site-shield.mjs`, `ui/`, `test/security.test.mjs`) | Source counts confirmed: 7 of 24 and 11 of 15 open. Card claims for `ui/card.js`, `ui/DESIGN.md`, `test/card-logic.test.mjs` found stale: deleted in `6afef91`. No `tr-security-card` reference remains | [Audit §15](TR_PLUGIN_SECURITY_MASTER_AUDIT.md) |
| 2026-12-05T13:40:00Z | Claude | Wrote the master audit, PRD, architecture, development plan and tracker. Mapped 18 open source tasks once each: 17 merged, 1 verified done, 0 obsolete | 15 open master tasks. Release, approval, native-warnings and real-test holds kept as blocked tasks. No source changed and no gate run | [Ledger](TR_PLUGIN_SECURITY_MASTER_AUDIT.md) |
| 2026-12-05T13:45:00Z | Claude | Archived SECURITY_CARD and SECURITY_CREDENTIAL_BOUNDARY to `docs/projects/archived/` with `ARCHIVED.md`. Deleted nothing | Both folders moved whole, including evidence and the UX impact file | `docs/projects/archived/` |
