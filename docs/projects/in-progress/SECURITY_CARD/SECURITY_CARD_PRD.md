# SECURITY_CARD — Product Requirements Document

## Cross-owner AI control integration — 2026-12-17 (IC-v2)

**Proposed interfaces:** IC-05/08/09. Shared research design: `tr-plugin-ai-safety:research/ai-control-integration-20261217.md` (SHA-256 `f4eb1188083a6fad1fa4992cba21f0324352a68176a0368a95728a4e4e49bf98`).

Declared synthetic filesystem/process/network/credential path inventory, observable allow/deny, independent stop and residual effects, unknown/coverage reporting.


> **Project Prefix**: `SECURITY_CARD`
> **Kanban State**: 🏗️ In Progress
> **Author**: Antigravity
> **Date**: 2026-10-25
> **Audit Reference**: `docs/projects/in-progress/SECURITY_CARD/SECURITY_CARD_AUDIT.md`

---

## 1. Executive Summary
The security plugin provides host hardening, firewall audits, listening port inspection, permission repair, and credential scanning across local machines and the mesh fleet. This document defines the interface requirements for the bespoke `<tr-security-card>` web component, ensuring complete tokenization, dashboard theme integration, accessibility compliance, and structured posture visualization without relying on unstyled text dumps.

## 2. Problem Statement
The current security card face functions effectively but generates validator warnings due to undeclared hex color values, missing dashboard tokens (`--text-primary`, `--border`), unhandled motion preferences, and raw JSON presentation inside a `<pre>` block. The interface must present security metrics, check findings, and remediation controls through an intentional, tokenized surface.

## 3. Goals and Non-Goals
### Goals
- Declare a comprehensive `--face-*` design token block representing the Crimson/Rose security brand palette.
- Reference dashboard host tokens (`--text-primary` and `--border`) to integrate with parent themes.
- Enforce touch target accessibility with controls sized at or above 44px.
- Implement `@media (prefers-reduced-motion: reduce)` rules for motion-sensitive environments.
- Provide structured rendering for check findings, machine status rows, and remediation actions.
- Eliminate all validator warnings in `record.mjs`.

### Non-Goals
- Modifying underlying OS hardening scripts or platform audit collectors.
- Backing up security scan findings to external cloud stores.
- Introducing multi-tenant product language into Greg's operator dashboard.

## 4. User Personas & Core Journeys
### Persona
- **Operator (Greg)**: Audits the security posture of the Mac mini and mesh nodes, scans repos for credentials, checks website SSL certificates, and repairs file permissions.

### User Journeys
1. **Host Posture Check**: Operator clicks "This machine" or "Mesh fleet" to inspect firewall rules, SSH configurations, listening ports, and disk protection status.
2. **Permission Remediation**: Operator runs "Repair SSH permissions" to enforce correct chmod/chown states on sensitive keys and configuration paths.
3. **Targeted Fleet Audit**: Operator inputs a mesh machine name and triggers a remote security assessment over the mesh transport.

## 5. Functional Requirements
- **FR-1**: The card must declare an explicit `--face-*` custom property block at the `:host` root.
- **FR-2**: The component must integrate `--text-primary` and `--border` from the host environment.
- **FR-3**: Interactive controls must maintain a minimum height of 44px.
- **FR-4**: Animations and transitions must respect user reduced motion preferences.
- **FR-5**: Device reviews, port inspections, and scan findings must render inside formatted tables or card lists rather than unstyled text blocks.
- **FR-6**: Fail-closed states (`—`) must appear whenever pending values exist.

## 6. Non-Functional Requirements
- **Performance**: Initial card render time must remain under 50ms.
- **Accessibility**: Full keyboard navigation support across all buttons, inputs, and selects.
- **Reliability**: Failures from the host runner must catch cleanly and display actionable remediation messages.

## 7. Success Criteria & Metrics
- `record.mjs` returns 0 errors and 0 card warnings.
- `npm test` passes 100% of test cases.
- Production UI renders cleanly across mobile, tablet, and desktop viewports.

### FR-Legacy: Legacy Code & Template Eradication
- Eradicate legacy copied template markup including metric strips, terminal deck readouts, and card layout wrappers.
- Prohibit simulated metrics or synthetic interval timers; all values must derive from authentic host execution channels.
- Enforce full design token integration declared in the design specification.

## Security CLI, scanning and website enforcement — 2026-11-05

**SE-R1.** Audit the effective installed registry with real per-plugin evidence for permissions, secrets and source coverage. Machine and fleet CLI outputs must distinguish safe, at risk, incomplete and unavailable. Hardening requires an explicit apply effect, and must re-probe the affected target.

**SE-R2.** The website suite requires real proof-of-work, bot and rate controls, security headers, session-bound CSRF and measured audit scoring. Verify these through an installed server and CLI before advertising shield readiness or activating related card controls.

**SE-R3.** Replace the retired card with a native Security Home and owner DESIGN.md. On opening, show the local runtime platform and available evidence modes from a metadata-only status call. Require deliberate actions for authorized assessments and explicit confirmation for local permission changes. Render aggregate results and named check states without exposing raw reports, credentials, challenge material, host identifiers or file paths.

**SE-R4.** Package intent-grouped SSSS blocks covering every declared CLI operation. Bind only verified non-sensitive fields. Describe terminal-only workflows without publishing private data or browser execution controls. Use the bundled Auth integration for dashboard session verification.

## Focused operator blocks — 2026-11-08

Make the five assessment actions work by click and Enter inside the existing sandbox, preserving input validation and the permission repair confirmation.

Cover routine operator workflows with owner-authored blocks, including machine posture, network and SSH, plugin findings, encryption and evidence. Each block must identify actual operations or output fields and explain the operator's next step.

## Local quick-start evidence — 2026-11-21

The owner README gives operators an ordered first check and next workflow, the expected result, prerequisites, and separately marked live effects. Acceptance for this local update uses the scoped fixture or CLI output in [Local quick-start evidence](evidence/local-quick-start.md).

## macOS volume access diagnosis

Provide a read-only macOS volume probe that reports directory access, the operating system error code, and available APFS mount metadata without exposing filenames or changing privacy settings.
