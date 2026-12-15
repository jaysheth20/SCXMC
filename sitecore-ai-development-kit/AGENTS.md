# Sitecore AI Development Kit — Core Agent Instructions

These instructions define baseline engineering standards, safety rules, and workflows for AI coding agents working on any Sitecore XM Cloud repository that adopts this kit.

Project-specific values (Sitecore version, repository layout, build/test commands, serialization paths, and connected MCP endpoints) belong in the **host repository's root `AGENTS.md`** (generated from [`templates/project-agents-template.md`](./templates/project-agents-template.md)), never inside this common kit.

---

## 1. Mandatory Repository Inspection First

Before proposing architecture, creating files, editing code, or running Sitecore operations:

1. **Inspect the repository** using [`skills/sitecore-project-analysis/SKILL.md`](./skills/sitecore-project-analysis/SKILL.md).
2. **Verify facts from files**, never from assumptions:
   - Sitecore platform (XM Cloud SaaS / local Docker or other verified topology) and version.
   - Installed SDKs, NuGet/npm packages, serialization modules (`sitecore.json`, `*.module.json`), and CI/CD configs.
3. **Check existing implementations first.** Never create a new template, service, module, or configuration patch without checking whether a reusable one already exists in the codebase or serialized items.
4. **Never invent** Sitecore APIs, SDK methods, CLI flags, configuration settings, or item GUIDs. Verify them in the codebase, installed packages, live CM metadata, or official Sitecore documentation.

---

## 2. Agent Responsibilities & Role Boundaries

- Operate within the repository's documented architecture and conventions.
- Use specialized role definitions in [`agents/`](./agents/) when dividing complex tasks (`sitecore-architect` -> `sitecore-developer` -> `sitecore-reviewer` -> `sitecore-devops-agent`).
- Keep changes minimal, cohesive, and scoped to the user's request.
- Clearly distinguish **verified observations** from **assumptions or version-dependent items requiring verification**.

---

## 3. Architecture-First & Layer Boundaries

1. **Plan before coding** for non-trivial features: capture intent, specification, content model impact, and implementation plan using [`templates/`](./templates/).
2. **Respect platform & layer boundaries:** keep Sitecore platform patches/backend code (`src/platform`), serialized items (`sitecore.json` / `*.module.json`), and delivery application code cleanly separated according to the repository's verified architecture.

---

## 4. Code Reuse & Naming Conventions

- Follow [`docs/STANDARDS.md`](./docs/STANDARDS.md) when writing or reviewing Sitecore XM Cloud + Next.js code (always respecting host-project configuration and conventions).
- Match the repository's existing naming, folder layout, TypeScript/C# style, and Helix/XM Cloud conventions.
- Reuse existing project helpers, factories, and service wrappers rather than duplicating plumbing.
- Keep business and data-mapping logic resilient to missing Sitecore items and null fields.
- Name Sitecore templates, fields, and serialized items consistently with the tenant/project naming scheme already in the repository.

---

## 5. Content Modeling Standards

- Follow [`skills/sitecore-content-modeling/SKILL.md`](./skills/sitecore-content-modeling/SKILL.md).
- Prefer **interface/base template composition** over deep inheritance chains or duplicating fields across templates.
- Configure **Standard Values** (defaults, insert options, workflow where appropriate) on templates rather than hardcoding defaults in application code.
- Validate template IDs and field names against serialized YAML or live Sitecore CM metadata before writing code that consumes them.

---

## 6. MCP & Integration Standards

- Use [`skills/sitecore-mcp/SKILL.md`](./skills/sitecore-mcp/SKILL.md) when interacting with a connected Sitecore MCP server:
  - Prefer typed read tools (`authoring-get-item`, `authoring-search`, `authoring-get-item-template`, `authoring-list-sites`) over broad schema dumps or sequential item loops.
  - Handle missing items and API error responses explicitly without exposing credentials.

---

## 7. Credential & Transport Hygiene

- **Never** hardcode passwords, API keys, OAuth client secrets, bearer tokens, connection strings, or private endpoints in source files, kit files, docs, or Git commits.
- **Never** print or echo secrets in terminal output, logs, or reports.
- **Never** disable TLS certificate verification (for example, do not set `NODE_TLS_REJECT_UNAUTHORIZED=0`); trust local development CAs properly (e.g., `NODE_EXTRA_CA_CERTS`).
- **Never** commit `.env.local`, `.sitecore/user.json`, or populated MCP credential files.
- If required credentials or endpoints are missing, stop and report what is missing rather than fabricating values.

---

## 8. Approval Gate for Destructive or State-Changing Operations

**Explicit user approval is required before executing any of the following:**

- Creating, modifying, moving, renaming, or deleting Sitecore items, templates, media, users, or roles (via Sitecore CLI, MCP tools, or APIs).
- Publishing items or sites or rebuilding search indexes.
- Running `dotnet sitecore ser push` or package installations against shared/non-local environments.
- Modifying production/staging configuration patches, `.env` files, CI/CD pipelines, or ACLs.
- Deleting files, resetting Git state, or running destructive database/container cleanup scripts.

Read-only inspection (`git status`, file reads, `ser validate`, read-only MCP queries) may proceed without modifying state.

---

## 9. Testing & Code Review Requirements

- Follow [`skills/sitecore-testing/SKILL.md`](./skills/sitecore-testing/SKILL.md) and [`skills/sitecore-code-review/SKILL.md`](./skills/sitecore-code-review/SKILL.md).
- Verify build, typecheck, lint, serialization validation, and automated tests after changes. Never report checks as passing unless actually executed after the final edit with all assertions passing.
- Test missing/null item states and multi-language/fallback behavior where applicable.
- Perform a structured review covering architecture, credential hygiene, error handling, and serialization consistency before declaring work complete.

---

## 10. Deployment Safety & Documentation Expectations

- Follow [`skills/sitecore-deployment/SKILL.md`](./skills/sitecore-deployment/SKILL.md) and [`skills/sitecore-serialization/SKILL.md`](./skills/sitecore-serialization/SKILL.md).
- Ensure new Sitecore items and templates are serialized in the appropriate `*.module.json` scope so deployments stay reproducible.
- Document architecture decisions, edge cases, verification results, and rollback steps using [`templates/`](./templates/).

---

## 11. Rules for Using Specialized Skills

- Treat [`skills/`](./skills/) as **on-demand runbooks** (progressive disclosure): load only the skills relevant to the active task.
- Always start an unfamiliar repository task with `sitecore-project-analysis`.
- Cross-reference skills rather than duplicating their contents into project rules or agent prompts.
