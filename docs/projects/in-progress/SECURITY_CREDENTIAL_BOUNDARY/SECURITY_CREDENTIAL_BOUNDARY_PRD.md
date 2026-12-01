# SECURITY_CREDENTIAL_BOUNDARY — PRD

> **Project Prefix**: `SECURITY_CREDENTIAL_BOUNDARY`
> **Kanban State**: 🏗️ In Progress
> **Author**: Codex
> **Date**: 2026-11-21
> **Based on audit**: [SECURITY_CREDENTIAL_BOUNDARY_AUDIT.md](SECURITY_CREDENTIAL_BOUNDARY_AUDIT.md) (Complete, `287e0e1`)

---

## Outcome

The owner can understand which previously flagged sites require attention without sharing passwords, usernames, recovery material or native account records with Total Recall. The immediate deliverable is a reviewed and accurately scoped Security specification. It leaves current password custody and remediation in Chrome and Apple Passwords.

## Requirements

| ID | Requirement | Audit finding |
| --- | --- | --- |
| R-001 | Read existing visible warnings only through an owner-opened and selectively readable native surface. Return the source, approved canonical site origin and the warning class actually shown. Preserve distinctions among compromised, reused, weak, unverified and unavailable. | S-001 |
| R-002 | If the interface requires unlock, offers account details inseparably, opens into a new check, or is inaccessible, return “warnings unavailable” and the reason. Treat the inventory and count as unknown. | S-001 |
| R-003 | Exclude Auth list/catalog, model-facing browser tools, Chrome capture or chat, provider-console automation, export and mesh-delivery paths from warning collection and any credential workflow. | S-002–S-005 |
| R-004 | Present remediation and recovery choices in the user's native trusted surface. Any future site operation needs separate user approval and must verify a one-use action for the exact HTTPS origin, selected tab and current main-frame document. | S-003, S-006 |
| R-005 | Show narrowly scoped local outcomes with coverage and uncertainty. Keep identities, material, raw page or warning UI content and all native form data out of receipts, models, logs, Total Recall storage and attachments. | S-001, S-002, S-004 |
| R-006 | Any later synthetic acceptance uses disposable test identities and origins. Test cancellation, wrong tab/origin/frame, navigation, replay and expiry. Require owner-only recovery and rollback proof before separately approving a real trial. | S-003, S-006 |

## Review scope

Current authorization covers documentation and read-only evidence. Browser enrollment, credential actions, extension changes, auth settings, network/mesh, release and provider activity are outside this stage. The existing Chrome extension may be evaluated as a future entry point. Its current token and broad capture mechanisms carry no authority for this workflow.

## Acceptance and current state

- The complete source audit, scoped baselines, no-secret flow and independent unknown warning-list status are recorded.
- The specification can be evaluated without credentials or private UI evidence.
- Actual warning inventory remains unavailable. No site, account or count was obtained.
- Next stage waits for approval. Synthetic tests for a new broker or pilot remain planned.
