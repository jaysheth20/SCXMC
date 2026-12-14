# Example: Greenfield (From-Scratch) Sitecore XM Cloud Development

This guide demonstrates how to use the **Sitecore AI Development Kit** to build a **new Sitecore XM Cloud project from scratch**—from an empty repository through architecture, base content modeling, serialization, MCP wiring, testing, review, and CI/CD readiness.

> All names, paths, and identifiers below are generic placeholders aligned with Sitecore XM Cloud.

---

## Phase 0: Initialize Repository & Install the Kit

1. **Create the repository and exclude sensitive files first** (`.env.local`, `.sitecore/user.json`, `*.pem`, populated MCP credential files).
2. **Add `sitecore-ai-development-kit/`** following [`../docs/installation-guide.md`](../docs/installation-guide.md) (Git submodule, copy, or junction).
3. **Wire your AI tool** following [`../docs/compatibility.md`](../docs/compatibility.md):
   - **Antigravity:** Create `.agents/skills.json` pointing to `sitecore-ai-development-kit/skills`.
   - **Codex:** Link `sitecore-ai-development-kit/skills` into `.agents/skills/`.
   - **Claude Code:** Create `CLAUDE.md` importing `@AGENTS.md` and `@sitecore-ai-development-kit/AGENTS.md`, and link `.claude/skills/`.
4. **Generate your project `AGENTS.md`:** Run [`../skills/sitecore-project-analysis/SKILL.md`](../skills/sitecore-project-analysis/SKILL.md) against [`../templates/project-agents-template.md`](../templates/project-agents-template.md).

---

## Phase 1: Architecture & Platform Decisions (`sitecore-architect`)

Before creating templates or code, capture the greenfield baseline using [`../templates/intent-template.md`](../templates/intent-template.md), [`../templates/spec-template.md`](../templates/spec-template.md), and [`../templates/plan-template.md`](../templates/plan-template.md).

### Sample Greenfield Intent & Architecture Summary

- **Project:** `BrandSite` (new corporate web platform built from scratch)
- **Chosen Platform:** **Sitecore XM Cloud** (SaaS CM + Experience Edge)
- **Target Repository Layout:**
  ```text
  BrandSite/
  ├── AGENTS.md                        # Project-specific profile (generated from template)
  ├── sitecore.json                    # Sitecore CLI serialization root
  ├── xmcloud.build.json               # XM Cloud build & post-actions config
  ├── .env.example                     # Documented env keys (no real secrets)
  ├── sitecore-ai-development-kit/     # Shared reusable kit (unmodified)
  └── src/
      ├── Foundation.module.json       # Shared base templates & config items
      ├── Project.module.json          # Site templates, tenant root, safe seed content
      ├── items/                       # Serialized Sitecore YAML
      ├── platform/                    # Minimal CM customizations (only if needed)
      └── app/                         # Delivery application & data services
  ```

---

## Phase 2: Base Content Model & Serialization Setup (`sitecore-architect`)

Using [`../skills/sitecore-content-modeling/SKILL.md`](../skills/sitecore-content-modeling/SKILL.md) and [`../skills/sitecore-serialization/SKILL.md`](../skills/sitecore-serialization/SKILL.md), design the initial schema cleanly before creating content pages:

1. **Create Core Interface Templates (Reusable Building Blocks):**
   - `/sitecore/templates/Foundation/BrandSite/Interfaces/_SeoMetadata` (`seoTitle`, `seoDescription`, `noIndex`)
   - `/sitecore/templates/Foundation/BrandSite/Interfaces/_Navigation` (`navigationTitle`, `hideFromNavigation`)
   - `/sitecore/templates/Foundation/BrandSite/Interfaces/_PageBase` (inherits `_SeoMetadata` and `_Navigation`, with `__Standard Values` defining defaults and insert options)
2. **Create Concrete Page Templates:**
   - `/sitecore/templates/Project/BrandSite/Pages/HomePage` (inherits `_PageBase`)
   - `/sitecore/templates/Project/BrandSite/Pages/ContentPage` (inherits `_PageBase`)
3. **Configure `sitecore.json` and `*.module.json` Safely:**
   - Developer-owned schema (`/sitecore/templates/Foundation/BrandSite`, `/sitecore/templates/Project/BrandSite`): `scope: "ItemAndDescendants"`, `allowedPushOperations: "CreateUpdateAndDelete"`.
   - Initial starter content (`/sitecore/content/BrandSite/Home`): `scope: "SingleItem"`, `allowedPushOperations: "CreateOnly"` so future deployments never overwrite editor content.
4. **Approval Gate:** Validate locally (`dotnet sitecore ser validate`) and request explicit user approval before running `dotnet sitecore ser push` to a new CM instance.

---

## Phase 3: Environment, MCP & Core Application Setup (`sitecore-developer`)

Using [`../skills/sitecore-xm-cloud-development/SKILL.md`](../skills/sitecore-xm-cloud-development/SKILL.md), [`../skills/sitecore-mcp/SKILL.md`](../skills/sitecore-mcp/SKILL.md), and [`../AGENTS.md`](../AGENTS.md):

1. **Configure Environment Template (`.env.example` — keys only):**
   - Document required environment variable names (e.g., `SITECORE_EDGE_CONTEXT_ID`, `SITECORE_API_KEY`) without committing actual secret values.
   - For local Docker HTTPS certificates, document `NODE_EXTRA_CA_CERTS` rather than disabling TLS verification (`NODE_TLS_REJECT_UNAUTHORIZED=0` is forbidden).
2. **Connect Sitecore MCP (Optional, Read-Only Verification First):**
   - Point `npx -y @antonytm/mcp-sitecore-server@<version>` at your dev CM with environment-scoped `AUTHORING_CLIENT_ID` / `AUTHORING_CLIENT_SECRET` stored in untracked local MCP config.
   - Verify with `config`, `authoring-introspect-schema`, and `authoring-list-sites` before reading CM items or templates.
3. **Implement Core Application Data Layer:**
   - Create a shared configuration/service wrapper with explicit timeouts, null-item handling, and clean error logging that never prints credentials.

---

## Phase 4: Baseline Tests, Code Review & CI/CD (`sitecore-reviewer`, `sitecore-devops-agent`)

1. **Set Up Baseline Automated Checks ([`../skills/sitecore-testing/SKILL.md`](../skills/sitecore-testing/SKILL.md)):**
   - Unit tests covering valid item payloads, missing/null items, and error responses.
   - Scripts for lint, typecheck (`tsc --noEmit`), production build (`npm run build` / `dotnet build`), and `dotnet sitecore ser validate`.
   - Record all executed results in [`../templates/test-template.md`](../templates/test-template.md).
2. **Run Greenfield Architecture & Code Review ([`../skills/sitecore-code-review/SKILL.md`](../skills/sitecore-code-review/SKILL.md)):**
   - Confirm zero secrets in Git (`git status`, `.gitignore` check).
   - Confirm `CreateOnly` protects `/Home` content and `CreateUpdateAndDelete` is limited to developer-owned templates.
   - Document findings in [`../templates/review-template.md`](../templates/review-template.md).
3. **Configure Deployment Pipeline ([`../skills/sitecore-deployment/SKILL.md`](../skills/sitecore-deployment/SKILL.md)):**
   - Validate `xmcloud.build.json` (`nodeVersion`, `path`, `buildCommand`, `postActions`) and CI PR checks (`lint` + `test` + `build` + `ser validate`).
   - Document environment variable keys, post-deploy smoke checks, and initial rollback baseline before requesting deployment approval.

---

## Ready-to-Use Prompt Sequence for Scratch Development

Run these prompts sequentially as you build a new project from scratch:

1. **Bootstrap:** *"Read `sitecore-ai-development-kit/skills/sitecore-project-analysis/SKILL.md`, inspect this new repository, and generate our root `AGENTS.md` from `sitecore-ai-development-kit/templates/project-agents-template.md`."*
2. **Architecture & Content Model:** *"Act as `sitecore-architect`. Create Intent, Spec, and Plan documents for the initial XM Cloud project foundation, interface templates, page templates, Standard Values, and `*.module.json` serialization rules. Do not push to Sitecore until I approve."*
3. **Implementation & Tooling:** *"Act as `sitecore-developer`. Set up the core data services, MCP verification, and baseline tests following `AGENTS.md` and `sitecore-xm-cloud-development`."*
4. **Verify, Review & CI:** *"Act as `sitecore-reviewer` and `sitecore-devops-agent`. Run all build, lint, serialization validation, and test checks, produce Test and Review reports, and prepare CI/CD validation."*
