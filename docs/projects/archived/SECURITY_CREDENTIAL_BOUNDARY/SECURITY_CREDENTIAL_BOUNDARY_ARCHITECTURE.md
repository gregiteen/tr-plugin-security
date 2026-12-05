# SECURITY_CREDENTIAL_BOUNDARY — Architecture

> **Project Prefix**: `SECURITY_CREDENTIAL_BOUNDARY`
> **Kanban State**: 🏗️ In Progress
> **Author**: Codex
> **Date**: 2026-11-21
> **Based on audit**: [SECURITY_CREDENTIAL_BOUNDARY_AUDIT.md](SECURITY_CREDENTIAL_BOUNDARY_AUDIT.md) (Complete, `287e0e1`)

---

## Boundaries

| Boundary | Existing source | Proposed contract |
| --- | --- | --- |
| Native warnings and secret custody | Chrome and Apple Passwords are the password owners. Current review did not obtain a safe selective warnings surface. | Owner-controlled, existing warning data only. Allowlist site origin, class and observation source. Reject anything with user info or account details. Do not open record detail or calculate a new check. |
| Review status | Security preflight inventory can independently describe local capabilities without opening the master key. | Distinct capability, warning availability and optional future action status. Treat site warning metadata as sensitive. Current scope has no persistence or global indexing. |
| Future trusted browser UI | Existing Chrome extension handles capture and chat and has a Brain identity. | Optional credential action is separate from those flows. The extension renders only intent and result. It receives no value from the local broker. |
| Future local broker | No native messaging broker is declared by the current manifest. | Separate OS-backed custody with a verified extension identity, an approved action and exact current tab/origin/document association. Issue only scoped one-use authorization. Keep stored browser credentials outside general Auth. |
| General Auth, Mesh and Security transfer | Value projection, peer/cache transport and operator plaintext display exist. | These systems cannot provide a password value or action proof to this project. Existing routes remain separate and untouched. |

## Current metadata flow

An explicitly owner-opened existing native warning view can feed a bounded, ephemeral allowlist of origin and warning class only if both are independently readable without unlocking through an assistant or exposing account details. Keep Chrome and Apple provenance. An HTTP path, query, fragment, free-text warning or account title never becomes a site origin. Treat unavailable and no warnings shown as separate results. No warning entries are attached, persisted, synced or committed in the document review.

## Future action flow, conditional on review

1. The trusted browser surface receives deliberate user intent for a single action and obtains the current main-frame origin and bound document identity.
2. A reviewed local broker validates sender identity, owner authorization, exact HTTPS origin, tab and current document before accepting. Authorize the operation only once, with a bounded lifetime and no credential in the request or response. Any redirect, frame change, navigation, cancellation or missing proof denies the operation.
3. The native password-management path handles the credential. Keep capture, screenshots, chat history, model calls, tool text results, external notification, file projection and mesh outside the flow. An unreachable broker or lost consent returns an unavailable status. There is no alternative route that reveals a value.
4. The owner sees a short local receipt. Record only approved status and diagnostic class, without URL paths or stable account identifiers. If a post-action verification boundary is unknown, say so and leave any recovery to the owner.

## Release boundary

Product design is provisional. Existing authority and deployment are unchanged. A newly approved broker requires a tested disable switch, isolation, owner recovery and package/source version verification before any trial. No physical device, installed Chrome, active mesh, crypto transport or provider readiness is certified by the current audit. See the [audit](SECURITY_CREDENTIAL_BOUNDARY_AUDIT.md) for exact code and test evidence.
