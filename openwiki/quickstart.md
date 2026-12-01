---
type: guide
title: Quickstart Guide
description: A comprehensive step-by-step guide to onboarding and navigating the OpenWiki hierarchy and features.
tags: [onboarding, guide, OpenWiki]
verified:
  - by: openwiki/0.7.3
    at: 2026-11-12T23:30:56.895Z
sources:
  - id: openwiki-source-23775c3de52f3ab95a13cb8b
    resource: repo://README.md
generated: { by: "openwiki/0.7.3", at: "2026-11-12T23:30:56.895Z" }
---

# Quickstart Guide

Welcome to OpenWiki! This guide will help you get started with navigating and utilizing the OpenWiki system effectively.

## Getting Started

1. **Explore the Wiki Structure**: OpenWiki is organized under the `/openwiki/` directory, where each page is designed to document specific aspects of the system. Key pages include:
   - `/openwiki/architecture/overview.md`: Provides an architectural overview of the system.
   - [Devices Architecture](architecture/devices.md) and [Scanner Architecture](architecture/scanner.md): Explain device assessments and static scanning.

2. **Understand the Navigation**:
   - Use the `ls` tool to explore directories: `ls /openwiki/`.
   - Read files with `read_file`: For example, `read_file /openwiki/architecture/overview.md`.

3. **Edit and Contribute**:
   - Use `edit_file` or `write_file` to update or create new pages.
   - Follow the formatting guidelines and ensure claims are backed by evidence.

## Key Features

- **Claims System**: Every material proposition in the wiki is backed by verifiable claims. Ensure your contributions include relevant claims with evidence.

- **Owner workflow**: Follow the [Security quick start](../README.md#quick-start) to choose an assessment platform and review the evidence.

## Next Steps

- Dive deeper into the system by exploring `/DESIGN.md` and `/README.md` for additional context.
- Contribute by documenting new features or updating existing pages.

Happy exploring!
