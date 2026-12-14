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
