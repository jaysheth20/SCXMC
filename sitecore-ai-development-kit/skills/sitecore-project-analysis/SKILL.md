---
name: sitecore-project-analysis
description: >-
  Inspect any Sitecore repository to detect platform, version,
  SDKs, serialization, CI/CD, and existing modules, and generate a project-specific
  AGENTS.md during onboarding. Use at the start of any unfamiliar Sitecore task or
  when installing the kit into a new repository.
---

# Sitecore Project Analysis

## Purpose

Establish a verified, evidence-based baseline of a Sitecore repository before any architecture, modeling, coding, or operational action occurs, and generate a project-specific `AGENTS.md` from the kit template.

## When to Use

- First step when entering an unfamiliar Sitecore repository.
- Onboarding a new or existing Sitecore project to the Sitecore AI Development Kit.
- After major SDK upgrades, platform migrations, or topology changes.

## Required Context

- Read-only access to the repository root and subdirectories.
- Template [`../../templates/project-agents-template.md`](../../templates/project-agents-template.md).

## Relevant Sitecore Concepts

- **Platform Identification Signals:**
  - **XM Cloud:** `xmcloud.build.json`, `Sitecore.XmCloud.*` NuGet packages, `sitecore-xmcloud-cm` Docker images, `Sitecore.DevEx.Extensibility.XMCloud` CLI plugin, `SITECORE_EDGE_CONTEXT_ID`.
  - **Other Topologies:** Separate CM/CD configs or non-XM Cloud runtime packages (report accurately if detected rather than assuming XM Cloud).
- **Application & SDK Signals:**
  - `package.json` dependencies and scripts, `.sln` / `*.csproj` targets, and `.NET` / Node runtime versions.

## Step-by-Step Procedure

1. **Map Top-Level Structure:** List root files, solution files (`*.sln`), `package.json` files, `docker-compose*.yml`, `sitecore.json`, `xmcloud.build.json`, and CI/CD workflows (`.github/workflows/`, `azure-pipelines.yml`).
2. **Detect Sitecore Platform & Version:**
   - Inspect `Packages.props`, `Directory.Build.targets`, or `*.csproj` for exact NuGet package names and versions.
   - Inspect `docker-compose*.yml` and `.env` (variable names only; never print secret values) for image tags and topology.
   - Inspect `sitecore.json` and `.config/dotnet-tools.json` for Sitecore CLI and plugin versions.
3. **Detect Application Stack & SDKs:**
   - Read application `package.json` to identify framework/SDK versions, TypeScript config, lint/test runners, and build scripts.
4. **Inventory Existing Sitecore Assets:**
   - List existing services, data mappers, and helpers.
   - Inspect `*.module.json` and serialized item folders (`src/items/` or equivalent) to map templates, sites, and system modules.
   - Inspect `App_Config/Include/` patches to identify custom pipelines, events, commands, or remoting settings.
5. **Check Existing Agent & MCP Configuration:**
   - Inspect existing `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `.agents/`, `.codex/`, `.claude/` (never overwrite silently).
   - If an MCP server is connected, run read-only `config` check without printing secrets.
6. **Generate or Update Project `AGENTS.md`:**
   - Populate [`../../templates/project-agents-template.md`](../../templates/project-agents-template.md) with verified paths, commands, SDK versions, and platform choice (`UNVERIFIED` for anything not observable in files).

## Implementation Guidelines

- Record exact file paths and observed version numbers; never extrapolate missing versions.
- Separate verified local Docker dev tooling from target cloud/production topology.
- Never inspect or copy secret values from `.env`, `.sitecore/user.json`, or certificate files into generated documentation.

## Best Practices

- Keep the generated project `AGENTS.md` concise (under 15 KB) and cross-reference `sitecore-ai-development-kit/skills/` instead of copying runbooks.
- Re-run this inspection whenever dependencies or serialization modules change significantly.

## Common Mistakes

- Assuming XM Cloud without checking `Sitecore.*` packages, Docker images, or `xmcloud.build.json`.
- Assuming SPE Remoting or Item Service is enabled without checking `App_Config/Include/` or probing endpoints.
- Printing `.env` contents verbatim while reporting discovered environment variables.

## Security Considerations

- Redact all API keys, passwords, client secrets, connection strings, and OAuth tokens when summarizing `.env` or MCP configs.
- Do not run state-changing CLI commands (`ser push`, `publish`, `init.ps1`) during discovery.

## Validation Checklist

- [ ] Platform and version confirmed from project files.
- [ ] Application framework, SDK versions, and build/test commands documented.
- [ ] Serialization tool and module paths mapped.
- [ ] Existing templates, services, and config patches inventoried.
- [ ] Zero secrets or private tokens written into `AGENTS.md` or logs.

## Expected Output

A concise **Repository Architecture Summary** and a populated project-root `AGENTS.md` (with `UNVERIFIED` tags on any gap) ready for downstream Architect, Developer, and Reviewer workflows.
