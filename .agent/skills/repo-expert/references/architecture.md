---
name: repo-expert
description: >-
  Use this skill when you need to understand codebase architecture, file
  structure, and runtime topology. MANDATORY: You MUST read the full SKILL.md
  file before executing.
repo_scoped: true
repository_id: "tr-plugin-security"
generated_at: 2026-10-26T01:59:09.195Z
generated_from: tr-plugin-security
---

# tr-plugin-security — Codebase Architecture

> Standalone security suite for Total Recall: static analysis, file and permission hardening schemes, AES-256-GCM encryption tools, and egress audit controls

> **Auto-generated** by `npx total-recall skill generate-expert`. Regenerate anytime to stay current.

## Stack

- **Languages**: JavaScript (15 files), Markdown (11 files)
- **Module system**: module
- **Package manager**: npm

## Directory Structure

```
docs/
  projects/
    in-progress/  (1 items)
scripts/  (1 items)
skills/
  security/  (1 items)
src/  (5 items)
test/  (6 items)
ui/  (3 items)
```

## Agent Skills

- **project-management**: Manage five-file project docs, trackers, GitHub issues and reviews.
- **total-recall**: Operate Total Recall memory, instructions, plugin discovery and runtime; route auth/secrets, OpenWiki, CRM and mesh work to their owning plugins.

## Config Files

- **package.json scripts**: test, build:ui
- .env.example
- AGENTS.md
- CLAUDE.md
- INSTRUCTIONS.md
