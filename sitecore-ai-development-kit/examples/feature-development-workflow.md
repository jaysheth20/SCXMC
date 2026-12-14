# Example Feature Workflow: Adding a Site SEO Metadata Content Model & Serialization Module

This walkthrough demonstrates how the **Sitecore AI Development Kit** orchestrates instructions, agents, skills, and templates for a core Sitecore XM Cloud feature (**Site SEO Metadata template + Sitecore CLI serialization + service mapper**) without involving UI components.

> All names, paths, and GUIDs below are generic illustrative examples—always inspect and verify against your target repository.

---

## Step 1: Agent Reads Project Instructions

The orchestrating AI agent loads:

1. Host repository `AGENTS.md` (confirming **XM Cloud**, **Sitecore CLI Serialization**, and repository build/test commands).
2. [`../AGENTS.md`](../AGENTS.md) for repository inspection rules, credential rules, and approval gates.

---

## Step 2: Sitecore Architect Analyzes Existing Architecture

Using [`../agents/sitecore-architect.md`](../agents/sitecore-architect.md) and [`../skills/sitecore-project-analysis/SKILL.md`](../skills/sitecore-project-analysis/SKILL.md), the Architect inspects:

- `sitecore.json` and `src/*.module.json` — confirms project templates live under `/sitecore/templates/Project/ExampleSite` (`CreateUpdateAndDelete`) and site settings under `/sitecore/content/ExampleSite/ExampleSite/Settings` (`CreateOnly`).
- `src/platform/` & `src/app/` — confirms no existing `_SeoMetadata` template or metadata mapping helper exists yet.

---

## Step 3: Intent Document Defines the Goal

Following [`../templates/intent-template.md`](../templates/intent-template.md):

```markdown
# Intent Document

## Feature Name
Site SEO Metadata Model & Serialization

## Problem Statement
Pages currently lack standardized SEO title, meta description, and indexing control fields managed cleanly in Sitecore.

## Business Objective
Enable content editors to manage SEO metadata consistently across pages with reproducible serialization across environments.

## Expected Outcome
A reusable `_SeoMetadata` interface template is serialized in source control, inherited by page templates, and mapped safely in application code.

## Users
- Content Authors: Populate SEO title, description, and indexing flags per page item.
- Developers: Read mapped metadata fields cleanly with null/missing-item handling.

## Scope
- `_SeoMetadata` interface template + Standard Values + `*.module.json` serialization update.
- Typed metadata mapper + unit tests.

## Out of Scope
- UI work, sitemap generation rewrite, or third-party analytics integrations.

## Success Criteria
- [ ] `_SeoMetadata` template uses shared/versioned flags correctly and passes `dotnet sitecore ser validate`.
- [ ] Metadata mapper handles populated items, missing items, and empty fields cleanly.
- [ ] Unit tests, lint, typecheck, and build pass.
```

---

## Step 4: Specification & Content Modeling

Following [`../templates/spec-template.md`](../templates/spec-template.md) and [`../skills/sitecore-content-modeling/SKILL.md`](../skills/sitecore-content-modeling/SKILL.md), the **Architect** (`sitecore-architect`) defines:

- **Template:** `/sitecore/templates/Project/ExampleSite/Interfaces/_SeoMetadata`
- **Fields:**
  - `seoTitle` (`Single-Line Text`, Versioned)
  - `seoDescription` (`Multi-Line Text`, Versioned)
  - `noIndex` (`Checkbox`, Shared)
- **Standard Values:** Default `noIndex` unchecked (`0`).
- **Serialization:** Included in `Project.module.json` under `templatesProject` (`CreateUpdateAndDelete`).
- **Approval Gate:** Agent pauses and asks for user approval before pushing or modifying live CM templates.

---

## Step 5: Implementation & Testing

1. **Developer** ([`../agents/sitecore-developer.md`](../agents/sitecore-developer.md)) verifies template/field metadata (via [`../skills/sitecore-mcp/SKILL.md`](../skills/sitecore-mcp/SKILL.md) or serialized YAML) and implements the typed metadata mapper with explicit null and empty-field fallbacks.
2. **Reviewer** ([`../agents/sitecore-reviewer.md`](../agents/sitecore-reviewer.md)) runs unit tests (populated metadata, missing item, empty fields), `dotnet sitecore ser validate`, `npm run lint`, and `npm run build`, recording results in [`../templates/test-template.md`](../templates/test-template.md).

---

## Step 6: Code Review & Release Summary

**Reviewer** ([`../agents/sitecore-reviewer.md`](../agents/sitecore-reviewer.md)) completes [`../templates/review-template.md`](../templates/review-template.md):

- Confirms zero hardcoded secrets or API keys.
- Confirms `Project.module.json` covers `_SeoMetadata` without exposing editorial `/Home` items to `CreateUpdateAndDelete`.
- Confirms all checks passed after the final edit and issues `APPROVED`.
