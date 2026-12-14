# SECURITY_CREDENTIAL_BOUNDARY — Development Plan

> **Project Prefix**: `SECURITY_CREDENTIAL_BOUNDARY`
> **Kanban State**: 🏗️ In Progress
> **Author**: Codex
> **Date**: 2026-11-21
> **Based on audit**: [SECURITY_CREDENTIAL_BOUNDARY_AUDIT.md](SECURITY_CREDENTIAL_BOUNDARY_AUDIT.md) (Complete, `287e0e1`)

---

## Phase 0. Audit and review

1. Preserve the four audited source revisions and compare clean scratch baselines.
2. Keep native metadata availability independent of code verification. Document the actual unavailable result without a count.
3. Deliver this review sequence. Await explicit approval before scope expands to implementation or a real-account trial.

## Phase 1. Verify the owner-mediated metadata contract

- Resolve a legitimate native warning view if the owner can open existing warnings without starting a new check. Stop at unavailable, unlock or account-detail exposure. S-001.
- Verify display provenance and all field rules on fictional fixtures first. Require only an approved canonical origin and an observed warning class. Output unavailable for unverifiable entries. Check duplicate origins without combining accounts. S-001, S-002.
- Verify that the Security capability status and any warning-only read avoid Auth inventories, browser capture, all known value projections and network side effects. S-002, S-004.

## Phase 2. Evaluate a bounded local action broker

- After implementation approval, design a dedicated local admission and native operation boundary. Test verified sender, selected tab, current main document, origin binding, action, expiry and cancellation using only non-production fixtures. S-003, S-005.
- Test denial without side effects for navigation, redirect, wrong frame, stale authorization and replay. Verify only a small status result and check that dedicated fixture canaries cannot enter logs, browser capture, model or chat traffic, clipboard, attachments, storage, exports or remote copies. S-003, S-004.
- Evaluate disabling the broker and rolling back permissions or package enrollment using a recovery-only fixture. Verify the source and package independently from running policy and operator acceptance. S-005, S-006.

## Phase 3. Verification and review

Record exact fixture revisions, commands, pass/fail/deny counts, affected boundaries and the operator UX result. Existing 121 isolated passes are comparison evidence. Obtain a new approval identifying the exact test account, duration, intervention and rollback before any real trial. Live testing, enrollment and publishing are outside the current work.
