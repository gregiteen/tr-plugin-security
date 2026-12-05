# TR_PLUGIN_SECURITY_MASTER — Development Plan

> **Project Prefix**: `TR_PLUGIN_SECURITY_MASTER`
> **Kanban State**: 🏗️ In Progress
> **Author**: Claude, updated by Codex
> **Date**: 2026-12-05
> **Based on audit**: [TR_PLUGIN_SECURITY_MASTER_AUDIT.md](TR_PLUGIN_SECURITY_MASTER_AUDIT.md) (Complete, `25a741c`)

---

## Phase 0. Audit and consolidation

The audit contains the exact source task mapping and the observed Mac mini baseline. Resume work in the [master tracker](TR_PLUGIN_SECURITY_MASTER_PROJECT_TRACKER.md).

## Phase 1. Registry, Home and website acceptance

1. **M-01 — Effective registry and fleet evidence.** Compare plugin auditor results with Core’s effective inventory, including activation and shadowing, through the installed CLI. Preserve per-plugin results and redaction. Verify that missing or invalid inventory, unavailable peers and denied runtime scopes are explicit. Confirm actual ownership checks in the relevant affected plugins before claiming access enforcement. Match discovered, selected and observed fleet counts on authorized targets, using the Core registry and `tr-plugin-mesh`.
2. **M-02 — Native Home acceptance.** Verify the installed dark dashboard at 360, 768 and 1280 px. Exercise keyboard, focus and touch controls and inspect layout and motion preferences. Confirm mount reads only metadata. Check pending, successful, partial and unavailable results against the bridge’s responses and verify package/rendered output contains no legacy template or simulated metrics. Use the existing Home fixture as comparison evidence and the Core dashboard for live checks.
3. **M-04 — Website consumer acceptance.** Preserve the existing loopback middleware evidence. Use an authorized installed consumer to verify the package and standalone dependency contract, trusted session and proxy setup, headers, rejection cases, proof replay protection, CSRF binding, local bot signals, rate limits and measured HTTPS audit scores and errors. Document generated snippet coverage, authenticated runtime dependencies and process boundaries in the consumer contract, README and capabilities. Depends on `tr-plugin-auth` and an authorized consumer.

## Phase 2. Product release hold

4. **M-03 — Blocked.** Await explicit operator Git push and npm publication authorization after M-01, M-02 and M-04. Record source, package and deployed acceptance separately if the operator authorizes those actions.

## Phase 3. Credential boundaries and synthetic acceptance

5. **M-05 — Blocked.** Record explicit approval before any credential product change. Define the synthetic scope and owners. A prior audit or the documentation consolidation confers no such approval.
6. **M-06 — Blocked on native availability.** Revisit only when the owner can present existing, selectively readable warnings from Chrome or Apple Passwords without an agent unlock, a new check or account-detail exposure. Preserve the unknown inventory and count if unavailable. This is an owner evidence check independent of synthetic tests.
7. **M-07 — Blocked on M-05.** Verify fictional warnings for source provenance, canonical origin, allowable classes, duplicates without account correlation, and distinctions among existing warnings, no warnings shown and unavailable.
8. **M-08 — Blocked on M-05.** Prove any warning path and the intended passive capability/status path avoid Auth list/catalog and secret-derived fields. Review the existing Auth and Security entry points for that exclusion.
9. **M-09 — Blocked on M-05.** Verify no browser capture, provider automation, environment projection, file or envelope transfer, Mesh delivery or cached value participates. Record the boundary evidence from `tr-plugin-auth`, `tr-plugin-mesh` and Core.
10. **M-11 — Blocked on M-05.** Establish and review separate local action authority, distinct from Core’s extension package, capture and Brain token. Verify the source and proposed package permissions for the synthetic route.
11. **M-10 — Blocked on M-07 through M-09 and M-11.** Using synthetic entries and disposable identities only, prove one-use admission tied to explicit consent, exact HTTPS origin, selected tab, current main-frame document and native custody. Verify denial on mismatched, expired, cancelled or repeated actions and keep result fields bounded.
12. **M-12 — Blocked on M-10 and M-11.** Verify no side effect on denial, fail-closed behavior when disabled or absent, capture and storage isolation, operator recovery and rollback on recovery-only fixtures. Keep private values outside logs and receipts.

## Phase 4. Verification and independent review

13. **M-13 — Blocked on M-12.** Record fixture revisions, commands, pass/fail/deny counts and owner experience across CLI and browser boundaries. Record unavailable native evidence as unavailable.
14. **M-14 — Blocked on M-13.** Independently review source, package, runtime and policy. Verify the Mac mini gates and the scope of each proof. Preserve any unresolved owner decisions and failed checks.
15. **M-15 — Blocked on M-14 and a separate owner decision.** Real-account work requires approval of the exact test account, duration, intervention, owner recovery and rollback. Any enrollment, policy change or publishing requires its own explicit authorization.

Historical fixtures and the documentation gates establish a comparison baseline. Actual installed, authorized and product release evidence remains tied to its specific environment.
