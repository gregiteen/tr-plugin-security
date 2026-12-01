# SECURITY_CREDENTIAL_BOUNDARY — UX Impact

> **Project Prefix**: `SECURITY_CREDENTIAL_BOUNDARY`
> **Kanban State**: 🏗️ In Progress
> **Author**: Codex
> **Date**: 2026-11-21
> **Based on audit**: [SECURITY_CREDENTIAL_BOUNDARY_AUDIT.md](SECURITY_CREDENTIAL_BOUNDARY_AUDIT.md) (Complete, `287e0e1`)

---

## Desktop and browser

| Experience | Current impact | Proposed improvement |
| --- | --- | --- |
| Warning view is inaccessible or requires owner action | The assistant cannot provide a verified list or immediate count. | Give a clear unavailable status and preserve native manager ownership. Offer later origin/class-only review if a safe existing screen is available. |
| Existing panel performs memory capture and chat | Familiar controls could imply that the same extension paths can safely handle passwords. | Use a distinct trusted-browser action and explain that the native manager keeps the credential. Keep capture, chat, browser automation and shared context outside the route. |
| A future action denies after navigation, expiry or consent cancellation | The user must reopen the exact intended document and consent again. | Give a short reason and let the owner retry manually through the verified UI. Avoid silent fallback or wider permissions. |
| A future broker is missing or a password manager is locked | Unsupported scope can otherwise resemble “no warnings”. | Show separate setup, availability, warning and operation states. No background unlock, provider query, account-detail preview or forced sign-in. |

## CLI and status

- Prefer one scoped capability status line or a compact structured response with fixed status names. The audited Security status reports availability without checking the master key. Give an explicit unknown or unavailable outcome for warnings.
- Keep detailed admin routes, cipher operations and credential carriers outside the no-secret experience. Use brief rejection reasons without exposing a path, fragment, account name, token preview or selected value.
- Present a concise, discoverable owner recovery path. A credential action with an uncertain result must leave the native controls intact. This audit introduced no UI, CLI or permission changes.

## Evidence

[Audit and source evidence](SECURITY_CREDENTIAL_BOUNDARY_AUDIT.md) · [Acceptance plan](SECURITY_CREDENTIAL_BOUNDARY_DEVELOPMENT_PLAN.md)
