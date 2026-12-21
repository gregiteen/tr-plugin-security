# SECURITY_CARD — Development Plan

## Cross-owner AI control integration — 2026-12-17 (IC-v2)

**Proposed interfaces:** IC-05/08/09. Shared research design: `tr-plugin-ai-safety:research/ai-control-integration-20261217.md` (SHA-256 `f4eb1188083a6fad1fa4992cba21f0324352a68176a0368a95728a4e4e49bf98`).

G1/G2 disposable boundary fixtures, stop latency and path coverage before G4; no production scan/control changes.


> **Project Prefix**: `SECURITY_CARD`
> **Kanban State**: 🏗️ In Progress
> **Author**: Antigravity
> **Date**: 2026-10-25
> **Audit Reference**: `docs/projects/in-progress/SECURITY_CARD/SECURITY_CARD_AUDIT.md`
> **PRD Reference**: `docs/projects/in-progress/SECURITY_CARD/SECURITY_CARD_PRD.md`
> **Architecture Reference**: `docs/projects/in-progress/SECURITY_CARD/SECURITY_CARD_ARCHITECTURE.md`

---

## 1. Overview
This plan specifies the implementation steps required to tokenize `<tr-security-card>`, implement motion accessibility rules, integrate host dashboard properties, and eliminate all validator warnings in `record.mjs`.

## 2. Work Breakdown

### Phase 1: Tokenization & CSS Refactoring
- **Task 1.1**: Define the `--face-*` custom property declarations block at `:host`.
- **Task 1.2**: Replace all 24 raw hex values across the stylesheet with corresponding tokens.
- **Task 1.3**: Reference `--text-primary` and `--border` in host fallback declarations.
- **Task 1.4**: Add the `@media (prefers-reduced-motion: reduce)` block to disable transitions.

### Phase 2: Design Documentation & Interface Refinement
- **Task 2.1**: Update `ui/DESIGN.md` to document the brand token system and usage rules.
- **Task 2.2**: Ensure all touch targets meet or exceed 44px height requirements.
- **Task 2.3**: Format audit outputs into structured finding cards and tables.

### Phase 3: Verification & Test Suite
- **Task 3.1**: Create `test/card-logic.test.mjs` to test card registration and token consistency.
- **Task 3.2**: Execute `npm test` across the plugin repository.
- **Task 3.3**: Run `record.mjs` to verify zero errors and zero card warnings.

## 3. Risk Mitigation
- **Token regression**: Test styling across dark and light host backgrounds.
- **Layout breakage**: Verify table horizontal scrolling on 320px viewport widths.

## Security CLI, scanning and website enforcement — 2026-11-05

1. Prove registry coverage, redaction, credential scope and failure exits through the installed CLI. Add negative cases for missing paths, unavailable peers and runtime denial.
2. Run isolated web acceptance against real loopback routes. Check enforced headers, challenge replay/tamper, CSRF session mismatch, rate limits, bot paths and scoring/error results. Verify configured test-machine adapters before claiming fleet coverage.
3. Reconcile package/consumer contract, README and card capabilities from the measured result.

4. SE-H01. Inventory the twenty CLI operations and patch the Network effect boundary. Replace the retired card and generated panel with a hand-authored native Home. Confirm passive load calls only status and malformed or private fields stay out of the browser projection.
5. SE-H02. Write root design tokens and independent SSSS blocks for evidence, host and network, mesh, devices, source, SSH repair, website headers, and private tools. Check manifest, actual CLI field shape, SSSS validator and package dry run on the Mini. Leave fleet probes and privileged commands outside passive and test paths.

## Focused operator blocks — 2026-11-08

Exercise the actual controls in the existing owner UI test and verify the local read through the installed dashboard.

Author distinct blocks for machine posture, network and SSH, plugin findings, encryption and evidence. Validate them through the installed owner and run the package's existing tests. Exercise safe installed workflows and record separate evidence for any unavailable provider path.

## Local quick-start evidence — 2026-11-21

1. Compare installed discovery with the owner command source.
2. Document a safe first check and an actionable second workflow.
3. Record the observed output and scope in [Local quick-start evidence](evidence/local-quick-start.md) and verify the relative links.

## macOS volume access diagnosis

Integrate the staged CLI and manifest at the Security owner. Run the repository suite and verify the linked installation on a readable directory, an absent path, and the attached Backup volume.
