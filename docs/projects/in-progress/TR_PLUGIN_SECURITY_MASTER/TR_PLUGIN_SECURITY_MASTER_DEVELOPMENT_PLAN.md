# TR_PLUGIN_SECURITY_MASTER — Development Plan

> **Project Prefix**: `TR_PLUGIN_SECURITY_MASTER`
> **Kanban State**: 🏗️ In Progress
> **Author**: Claude
> **Date**: 2026-12-05
> **Based on audit**: [TR_PLUGIN_SECURITY_MASTER_AUDIT.md](TR_PLUGIN_SECURITY_MASTER_AUDIT.md) (Complete, `25a741c`)

---

## Phase A. Ungated code acceptance (no approval needed)

1. **M-01** Prove effective-registry coverage through the installed CLI. Add negative cases for a missing registry, unavailable peer and runtime denial. Verify redaction and fleet completeness on authorized targets. Requires Core host registry and `tr-plugin-mesh`.
2. **M-02** Inspect the native Home on the dark dashboard at 360, 768 and 1280 px. Confirm no simulated state. Requires Core dashboard.
3. **M-04** Run isolated acceptance against real loopback routes (replay, tamper, CSRF mismatch, rate limit, bot path, scoring and error results). Verify the generated and standalone dependency contract, README and capabilities. Requires `tr-plugin-auth`.

## Phase B. Release hold

4. **M-03** BLOCKED. Await operator authorization for push and package publication. Starts only after M-01, M-02 and M-04 record evidence.

## Phase C. Credential boundary (gated)

5. **M-05** BLOCKED. Obtain explicit approval before any product change.
6. **M-06** BLOCKED. Revisit a metadata-only native warnings view only if the owner makes existing warnings available without an unlock or an agent-run check. External dependency: Chrome and Apple Passwords.
7. **M-07** Verify warning provenance, allowlist and unavailable outcomes on fictional fixtures (S-001).
8. **M-08** Verify no warning operation consults Auth list or catalog or secret-derived fields (S-002). Requires `tr-plugin-auth`.
9. **M-09** Verify warnings and credential status never use environment, transfer or mesh endpoints (S-004). Requires `tr-plugin-auth` and `tr-plugin-mesh`.
10. **M-10** Prove one-use exact-browser-action admission and native custody on synthetic entries (S-003). Requires Core extension and a separately reviewed local broker.
11. **M-11** Separate the authority from the extension package and broad Brain token (S-005). Requires Core `extension/manifest.json` and `src/server/routes/extension.mjs`.
12. **M-12** Prove denial, disabled or absent behavior, capture isolation, recovery and rollback (S-006).

## Phase D. Verification

13. **M-13** Record fixture output and the owner experience across CLI and browser boundaries.
14. **M-14** Independent review of source, package, runtime and policy evidence.
15. **M-15** BLOCKED. Obtain a separately scoped owner decision naming the exact test account, duration, intervention and rollback before any real trial.

## Risks

Local fixture passes are comparison evidence, not pilot readiness. Every phase records fixture revisions, commands and pass, fail and deny counts. Run gates on the Mac mini.
