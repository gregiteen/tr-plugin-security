# TR_PLUGIN_SECURITY_MASTER — PRD

> **Project Prefix**: `TR_PLUGIN_SECURITY_MASTER`
> **Kanban State**: 🏗️ In Progress
> **Author**: Claude
> **Date**: 2026-12-05
> **Based on audit**: [TR_PLUGIN_SECURITY_MASTER_AUDIT.md](TR_PLUGIN_SECURITY_MASTER_AUDIT.md) (Complete, `25a741c`)

---

## Outcome

One project governs the remaining Security plugin work: proven fleet and website enforcement, a verified native Home, and a gated credential boundary that never moves a secret into Total Recall.

## Requirements

| ID | Requirement | Audit finding | Master task |
| --- | --- | --- | --- |
| R-01 | Plugin audit covers the host's effective registry, with redacted findings, proven through the installed CLI, and fleet completeness on authorized targets | M-F2 | M-01 |
| R-02 | The native Home renders usably at 360, 768 and 1280 px on the dark dashboard with no simulated state | M-F5 | M-02 |
| R-03 | Server enforcement is proven live, failures are explicit, and the generated and standalone dependency contract is verified before consumers rely on it | M-F3 | M-04 |
| R-04 | Push and package publication proceed only after explicit operator authorization | holds | M-03 |
| R-05 | Credential work starts only after approval (M-05). Native warnings return origin and class only, or "unavailable" | S-001 | M-06, M-07 |
| R-06 | No Auth inventory, environment, transfer or mesh path serves warnings or credential status | S-002, S-004 | M-08, M-09 |
| R-07 | Any later action broker admits one exact browser action, uses authority separate from the Brain extension token, and proves denial, isolation, recovery and rollback on synthetic data | S-003, S-005, S-006 | M-10 to M-12 |
| R-08 | Evidence, independent review and a separately scoped owner decision precede any real-account test | verification | M-13 to M-15 |

## Out of scope

Card-era requirements (tokenization, reduced motion, `<tr-security-card>`) are superseded history. No source change belongs to the consolidation itself.

## Acceptance

All 15 master tasks closed with evidence, or explicitly held. Holds are never closed by an agent.
