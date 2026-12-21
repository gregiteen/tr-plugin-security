# SECURITY_CARD — Technical Architecture

## Cross-owner AI control integration — 2026-12-17 (IC-v2)

**Proposed interfaces:** IC-05/08/09. Shared research design: `tr-plugin-ai-safety:research/ai-control-integration-20261217.md` (SHA-256 `f4eb1188083a6fad1fa4992cba21f0324352a68176a0368a95728a4e4e49bf98`).

Security owns boundary inventory and verification with Cloudroom/resource owners; Auth/SSSS permission; alerts advisory.


> **Project Prefix**: `SECURITY_CARD`
> **Kanban State**: 🏗️ In Progress
> **Author**: Antigravity
> **Date**: 2026-10-25
> **Audit Reference**: `docs/projects/in-progress/SECURITY_CARD/SECURITY_CARD_AUDIT.md`
> **PRD Reference**: `docs/projects/in-progress/SECURITY_CARD/SECURITY_CARD_PRD.md`

---

## 1. System Overview
The `<tr-security-card>` custom element serves as the administrative interface for host and fleet security management. It communicates with the host environment using the standard Total Recall plugin host API (`this.host.run(action, args)`).

```mermaid
flowchart TD
  Host["Dashboard Host"] --> Card["tr-security-card Custom Element"]
  Card --> Actions["Action Dispatcher (execute)"]
  Actions --> HostRun["host.run('machine' | 'fleet' | 'scan' | 'harden')"]
  HostRun --> AuditCLI["Security Plugin CLI Runtime"]
  AuditCLI --> Posture["Posture Assessment Engine"]
  Posture --> Result["Audit Response Object"]
  Result --> Formatter["Structured Table & Finding Renderer"]
  Formatter --> ShadowDOM["Shadow DOM Presentation Layer"]
```

## 2. Component Design & Tokens
The card defines its own bespoke design token set under `--face-*` custom properties while integrating system tokens:

```css
:host {
  --face-bg: #180d11;
  --face-bg-subtle: #251017;
  --face-bg-surface: #11070a;
  --face-border: #f43f5e;
  --face-border-subtle: rgba(244, 63, 94, 0.28);
  --face-text: #f1f5f9;
  --face-text-muted: #fda4af;
  --face-text-heading: #fecdd3;
  --face-accent: #f43f5e;
  --face-accent-hover: rgba(244, 63, 94, 0.22);
  --face-accent-glow: rgba(244, 63, 94, 0.35);
  --face-danger: #fb7185;
  --face-success: #34d399;
  --face-warning: #fbbf24;
}
```

The host tokens `--text-primary` and `--border` are consumed via fallback chains:
- `color: var(--text-primary, var(--face-text));`
- `border-color: var(--border, var(--face-border-subtle));`

## 3. Motion & Responsive Constraints
- Transitions are scoped to background and border-color mutations.
- `@media (prefers-reduced-motion: reduce)` disables animations and sets transition durations to zero.
- All interactive controls enforce `min-height: 44px`.
- Scrollable table containers wrap tabular audit outputs to support narrow mobile screens.

## 4. Error Handling & State Machine
The component transitions through explicit states:
- `idle`: Initial ready state with action buttons enabled.
- `checking`: Controls disabled with aria-busy set to true.
- `success`: Structured findings and check rows rendered in the findings table.
- `error`: Actionable error description displayed inside the status bar.

## 5. Security & Trust Boundaries
- The card face never accepts passwords or private keys.
- Secret scans redact token values before presentation in the interface.
- CLI communication traverses the validated host interface without arbitrary shell execution.

## Security CLI, scanning and website enforcement — 2026-11-05

Use the generic installed-plugin registry to enumerate targets, Auth to resolve scoped signing material and the mesh to run authorized collectors. Separate read-only assessment from confirmed hardening. Extract composable server middleware with explicit dependency and credential injection only if it is verified as a standalone artifact. Feed the card typed coverage and enforcement results from the same paths.

The Security Home supersedes the card and its generated panel. Its native element requests only `status --json` on mount through the dashboard command bridge. It projects named platform, declared mode and count fields. Explicit operator controls call the existing CLI handlers and show safe summaries. Treat failing CLI exits with structured reports as evidence of risk or incomplete coverage. Reserve generic error states for requests without usable evidence. Browser-private commands are excluded by manifest metadata. The read-only Network entry rejects the Machine permission-apply flag before collection.

## Focused operator blocks — 2026-11-08

Bind explicit type-button controls to the host command bridge. Validate the group and run the same handler for the primary textbox's Enter key.

Store focused SSSS blocks in `ui/chunks` and reuse the owner commands, selected-brain access policy and existing design. Bind only verified output pointers. Keep privileged and sensitive controls behind existing safeguards.

## Local quick-start evidence — 2026-11-21

The README describes the existing owner CLI at [the command entry](../../../../cli.mjs#L887). Evidence is kept separately so the same verified capture and its boundary can be shared by all five project documents. See [Local quick-start evidence](evidence/local-quick-start.md).

## macOS volume access diagnosis

Use macOS diskutil property lists for device and APFS metadata and open each requested directory under the CLI process to measure read access. Report mount and access outcomes independently.
