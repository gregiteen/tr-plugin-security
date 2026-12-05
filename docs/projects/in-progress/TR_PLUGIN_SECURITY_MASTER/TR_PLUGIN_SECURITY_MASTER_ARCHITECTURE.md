# TR_PLUGIN_SECURITY_MASTER — Architecture

> **Project Prefix**: `TR_PLUGIN_SECURITY_MASTER`
> **Kanban State**: 🏗️ In Progress
> **Author**: Claude, updated by Codex
> **Date**: 2026-12-05
> **Based on audit**: [TR_PLUGIN_SECURITY_MASTER_AUDIT.md](TR_PLUGIN_SECURITY_MASTER_AUDIT.md) (Complete, `25a741c`)

---

## Shipped boundaries

| Domain | Owner source | Contract |
| --- | --- | --- |
| Registry and source evidence | `cli.mjs:420–475,597–702`, `src/scanner.mjs` | Core discovery provides the inventory. Security evaluates declarations and source per plugin, reports bounded findings and refuses manifest hardening. Validate installed activation and actual owner enforcement under M-01. |
| Fleet posture | `cli.mjs:737–747`, `src/machines.mjs:116–164` | Authenticated Mesh transport supplies peer identity for authorized posture checks. Offline or unsupported peers, denied operations and invalid or stale reports limit coverage. |
| Website consumer | `cli.mjs:251–262,378–412,567–595`, `src/site-shield.mjs` | The installed runtime takes signing material from Auth and a verified session ID from the consumer. Challenge and rate state is local to the process. The generated Helmet snippet prints a header configuration. The HTTPS audit grades the actual response it observes. |
| Native Home | `ui/home.js`, `ui/chunks/`, `DESIGN.md`, `plugin.json:212–232` | The dashboard host supplies the command bridge. Home mount requests capability status only. Each assessment has a deliberate control, and repair has a separate confirmation. The browser projects bounded evidence. |
| Credential-related Security entry points | `cli.mjs:784–877` | Passive status is a capability report with the key unchecked. Token status reads Auth metadata, and envelope and private terminal tools have separate authority and outputs. The credential proposal excludes these value-bearing or inventory paths. |

## Proposed credential boundary under approval

The owner-opened native view is the only candidate source of existing warnings. Provenance, an approved canonical site origin and the observed class form the ephemeral metadata contract. Account details, raw page state, fields derived from secret values, storage and remote transport remain outside the contract. Unreadable entries or inseparable details yield a bounded unavailable result. Fixtures can prove those rules independently of the actual warning view.

For any later approved synthetic action, native custody and recovery stay with the password manager. Core’s extension package, capture paths and Brain token remain outside the action’s authority. M-11 establishes the separate authority boundary before M-10 proves an exact, one-use, owner-approved action. Require a local, independently reviewed path bound to the current sender, HTTPS origin, selected tab, main frame and document. A changed target, expired action, replay, cancellation or unavailable dependency denies the action. The local receipt carries only approved status and diagnostic class. M-12 verifies disablement, containment and owner recovery.

## External owner contracts

| Owner | Dependency | Used by |
| --- | --- | --- |
| Core `total-recall` | Active registry semantics, authenticated dashboard command execution, extension manifest and generated package authority | M-01, M-02, M-11, M-10 |
| `tr-plugin-auth` | Owner runtime scope checks, Auth-owned signing and review of excluded credential inventory, projection and provider paths | M-01, M-04, M-08, M-09 |
| `tr-plugin-mesh` | Authorized discovery and execution for posture, transport and peer-cache exclusions for credential data | M-01, M-09 |
| Website consumer | Supported package integration, authenticated session binding, trusted proxy and client identity, and TLS | M-04 |
| Chrome and Apple Passwords | Existing native warnings, custody and owner recovery | M-06, M-07, M-10, M-12, M-15 |

## Ordering and release

Product release remains blocked behind M-01, M-02, M-04 and explicit approval. Credential source changes require M-05, then M-07 through M-09 and M-11 establish the prerequisites for M-10. M-12 follows synthetic admission and isolation. M-13 and M-14 provide review evidence for M-15. M-06 can remain unavailable during approved synthetic work. A real trial requires the independent scope decision in M-15, and enrollment or publication requires explicit approval for the specific operation.
