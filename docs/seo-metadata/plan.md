# Implementation Plan

## Existing Architecture

- **Platform & Topology:** Sitecore XM Cloud (SaaS CM + Experience Edge; optional Docker local dev via `docker-compose.yml`).
- **Application & SDK:** `src/sxastarter/` using Next.js `^14.1.0`, React `^18.2.0`, TypeScript `~4.9.4`, `@sitecore-jss/sitecore-jss-nextjs` `~22.0.0`.
- **Content & Serialization Pattern:** Sitecore CLI `5.2.113` (`sitecore.json`, `src/SitecoreXCM.module.json`, `src/renderinghost.module.json`, YAML items in `src/items/`).
- **Relevant Existing Files Inspected:**
  - `src/SitecoreXCM.module.json`
  - `src/items/templatesProject/SitecoreXMC/Page.yml`
  - `src/items/templatesProject/SitecoreXMC/Page/__Standard Values.yml`
  - `src/sxastarter/src/Layout.tsx`
  - `src/sxastarter/src/lib/page-props.ts`
  - `src/sxastarter/package.json`
  - `src/sxastarter/tsconfig.json`
  - `src/sxastarter/.eslintrc`

## Proposed Approach

Model `_SeoMetadata` as a reusable Foundation interface template (`/sitecore/templates/Foundation/SitecoreXMC/Interfaces/_SeoMetadata`) and compose it onto `/sitecore/templates/Project/SitecoreXMC/Page` via `__Base template`. Align `src/SitecoreXCM.module.json` by adding an explicit `templatesFoundation` include (`ItemAndDescendants`, `CreateUpdateAndDelete`) and explicit `scope: "ItemAndDescendants"` on `templatesProject`. In `src/sxastarter/`, implement a pure, zero-dependency `mapSeoMetadata` function and `SeoMetadataService` wrapper in `src/lib/seo/seo-metadata.ts`, integrate it into `src/Layout.tsx`, and test all normal, empty/null, and checkbox coercion scenarios using Node's built-in test runner (`node:test` + `node:assert/strict`) without introducing heavy third-party test frameworks.

## Affected Files

| Action | File / Item Path | Purpose |
|---|---|---|
| `Create` | `AGENTS.md` | Project baseline rules and verified commands |
| `Create` | `docs/seo-metadata/{intent,spec,plan,tasks}.md` | Architecture & planning artifacts |
| `Modify` | `src/SitecoreXCM.module.json` | Add `templatesFoundation` include and align `templatesProject` scope |
| `Create` | `src/items/templatesFoundation/SitecoreXMC/...` | Serialized `_SeoMetadata` interface template, `SEO` section, `seoTitle`, `seoDescription`, `noIndex`, and `__Standard Values` |
| `Modify` | `src/items/templatesProject/SitecoreXMC/Page.yml` | Add `_SeoMetadata` template ID to `__Base template` |
| `Create` | `src/sxastarter/src/lib/seo/seo-metadata.ts` | Typed SEO metadata mapper and `SeoMetadataService` with null/missing-item guards |
| `Create` | `src/sxastarter/src/lib/seo/seo-metadata.test.ts` | Deterministic unit tests for valid data, missing/null items, empty fields, and `noIndex` formats |
| `Modify` | `src/sxastarter/src/Layout.tsx` | Render `<title>`, `<meta name="description">`, and `<meta name="robots">` via `seoMetadataService` |
| `Modify` | `src/sxastarter/package.json` | Add `test` script executing unit tests |

## Dependencies

- **Code / Package Dependencies:** Existing `src/sxastarter` dependencies only (`@sitecore-jss/sitecore-jss-nextjs`, `typescript`, `ts-node`, Node built-in `node:test`). No new external npm packages added.
- **Sitecore Dependencies:** Sitecore CLI (`dotnet tool restore`) for `ser validate`. Connected MCP CM (`xmc-sourceved1a6db-sourceved65ff-devd331.sitecorecloud.io`) currently does not contain `/sitecore/templates/Project/SitecoreXMC`.
- **Approval Gates:** **Explicit user approval is required** before running `dotnet sitecore ser push`, creating/updating items on live Sitecore CM via MCP (`authoring-create-item` / `authoring-update-item`), or publishing to Experience Edge.

## Implementation Phases

1. **Phase 1 — Content Model & Serialization:** Create serialized YAML under `src/items/templatesFoundation/SitecoreXMC/`, update `Page.yml`, and align `src/SitecoreXCM.module.json`.
2. **Phase 2 — Core Service & Tests:** Implement `seo-metadata.ts`, update `Layout.tsx`, add `seo-metadata.test.ts` and `package.json` `test` script.
3. **Phase 3 — Verification & Review:** Run unit tests, `npm run lint`, `npx tsc --noEmit`, `npm run build`, and `dotnet sitecore ser validate` (if CLI available), then produce `test-template.md` and `review-template.md` reports.

## Risks

- **CM Drift Risk:** Connected CM does not currently host the `SitecoreXMC` tenant/templates. Mitigated by keeping all template changes serialized in `src/items/` and gating `ser push` / live CM writes on explicit user approval.
- **Editorial Content Overwrite Risk:** Changing `site` rules in `src/SitecoreXCM.module.json` could wipe author content. Mitigated by modifying only template includes (`templatesFoundation`, `templatesProject`) and leaving `CreateOnly` editorial rules untouched.
- **Dependency Installation Gap:** `src/sxastarter/node_modules` is absent on disk; `npm ci` must succeed (or be flagged if blocked) before `lint`/`tsc`/`build` can execute.

## Rollback Considerations

- **Code Rollback:** Revert changes to `src/SitecoreXCM.module.json`, `src/items/templatesProject/SitecoreXMC/Page.yml`, `src/sxastarter/`, and remove `src/items/templatesFoundation/SitecoreXMC/`.
- **Sitecore Content Rollback:** No live CM writes are executed without approval; if pushed later, remove `_SeoMetadata` reference from `Page` and re-push prior serialization baseline.
