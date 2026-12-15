# Technical & Functional Specification

## Feature Overview

Add a reusable `_SeoMetadata` Sitecore Foundation interface template (`seoTitle`, `seoDescription`, `noIndex`), align Sitecore Content Serialization in `src/SitecoreXCM.module.json`, and implement a typed SEO metadata mapper and service in `src/sxastarter/` wired into `Layout.tsx` with deterministic unit tests.

## Functional Requirements

1. **FR-1 (Content Model & Inheritance):**
   - Define `/sitecore/templates/Foundation/SitecoreXMC/Interfaces/_SeoMetadata` with an `SEO` section containing `seoTitle`, `seoDescription`, and `noIndex`, plus `__Standard Values`.
   - Compose `_SeoMetadata` onto `/sitecore/templates/Project/SitecoreXMC/Page` via `__Base template` so `Page` and its derived templates (`Services Details`, `Services Overview`) inherit SEO fields without duplication.
2. **FR-2 (Metadata Mapping & Fallbacks):**
   - Provide `mapSeoMetadata(route, options?)` and `SeoMetadataService.getMetadata(layoutData, options?)` returning `{ title, description, noIndex, robotsContent }`.
   - Title resolution precedence (all trimmed): `seoTitle` -> `Title` -> `baseMetadataTitle` -> `route.name` -> `options.defaultTitle` (default `'Page'`).
   - Description resolution precedence (all trimmed): `seoDescription` -> `baseMetadataDescription` -> `''`.
   - `noIndex` normalization: handles Sitecore Checkbox representations (`true`, `'1'`, `1`, `'true'` -> `true`; `false`, `'0'`, `0`, `''`, `null`, `undefined` -> `false`).
   - `robotsContent`: `'noindex, nofollow'` when `noIndex` is `true`; `'index, follow'` when `false`.
3. **FR-3 (Null / Missing Item Safety & Layout Integration):**
   - Passing `null` or `undefined` for `layoutData`, `layoutData.sitecore`, `route`, or `route.fields` must return safe defaults without throwing.
   - Update `src/sxastarter/src/Layout.tsx` to render `<title>`, optional `<meta name="description">`, and `<meta name="robots" content="noindex, nofollow">` when `noIndex` is `true`.

## Nonfunctional Requirements

- **Efficiency:** Pure synchronous mapping over already-fetched `LayoutServiceData`; zero extra GraphQL/REST calls or N+1 item fetches.
- **Maintainability:** Foundation interface template separated from Project templates; strict TypeScript (`noImplicitAny`, `@typescript-eslint/no-explicit-any: error`), ESLint, and Prettier (`crlf`, single quotes) compliance.
- **Credential & Transport Safety:** Zero secrets, tokens, or endpoints in source/test/doc files; TLS verification untouched.
- **Observability:** Safe, deterministic fallback values when fields or routes are missing; no sensitive context logged.

## Technical Requirements

- **Platform & SDK:** Sitecore XM Cloud + Next.js `^14.1.0` + React `^18.2.0` + TypeScript `~4.9.4` + `@sitecore-jss/sitecore-jss-nextjs` `~22.0.0` + Sitecore CLI `5.2.113`.
- **Existing Assets Checked:**
  - `src/items/templatesProject/SitecoreXMC/Page.yml` (verified base templates on CM: `Base Page` -> `_Base Site Metadata`, `_Base Open Graph`, `_Navigable`, `_Sitemap`, `_Designable`, `_Taggable` — none define `seoTitle`, `seoDescription`, `noIndex`).
  - `src/SitecoreXCM.module.json` and `src/renderinghost.module.json` (verified no existing `templatesFoundation` include).
  - `src/sxastarter/src/Layout.tsx` and `src/sxastarter/src/lib/page-props.ts` (no existing SEO service or mapper).
- **Target Files:**
  - `src/SitecoreXCM.module.json`
  - `src/items/templatesFoundation/SitecoreXMC/**` (`_SeoMetadata` folder, template, section, fields, `__Standard Values`)
  - `src/items/templatesProject/SitecoreXMC/Page.yml`
  - `src/sxastarter/src/lib/seo/seo-metadata.ts`
  - `src/sxastarter/src/lib/seo/seo-metadata.test.ts`
  - `src/sxastarter/src/Layout.tsx`
  - `src/sxastarter/package.json` (`test` script using built-in Node test runner)

## Sitecore Content Requirements

- **Templates:**
  - `/sitecore/templates/Foundation/SitecoreXMC` (`Template Folder`)
  - `/sitecore/templates/Foundation/SitecoreXMC/Interfaces` (`Template Folder`)
  - `/sitecore/templates/Foundation/SitecoreXMC/Interfaces/_SeoMetadata` (`Template`, inherits `Standard template`)
  - `/sitecore/templates/Foundation/SitecoreXMC/Interfaces/_SeoMetadata/__Standard Values`
  - `/sitecore/templates/Project/SitecoreXMC/Page` (adds `_SeoMetadata` ID to `__Base template`)
- **Fields:**
  | Field Name | Field Type | Shared / Unversioned / Versioned | Required | Validation / Notes |
  |---|---|---|---|---|
  | `seoTitle` | `Single-Line Text` | `Versioned` | No | Sortorder `100`; localized SEO title override |
  | `seoDescription` | `Multi-Line Text` | `Versioned` | No | Sortorder `200`; localized meta description |
  | `noIndex` | `Checkbox` | `Shared` (`1`) | No | Sortorder `300`; default unchecked (`""`) on `__Standard Values` |
- **Serialization:**
  - `src/SitecoreXCM.module.json`: add `templatesFoundation` (`/sitecore/templates/Foundation/SitecoreXMC`, `scope: "ItemAndDescendants"`, `allowedPushOperations: "CreateUpdateAndDelete"`); set explicit `scope: "ItemAndDescendants"` on `templatesProject`.

## API & Integration Requirements

- **Target Surface:** Headless Layout Service (`LayoutServiceData` / `RouteData` from Experience Edge or CM) via `@sitecore-jss/sitecore-jss-nextjs`.
- **MCP / CLI Operations:** Read-only inspection completed (`config`, `authoring-list-sites`, `authoring-get-item`, `authoring-get-item-template`). Any live CM item creation or `dotnet sitecore ser push` is gated on explicit user approval.
- **Authentication:** Not required at runtime inside the pure mapper; existing JSS env keys remain untouched in untracked `.env` files.

## Edge Cases

- `layoutData` is `null` or `undefined`.
- `layoutData.sitecore.route` is `null` (e.g., 404/not-found route) or `route.fields` is `undefined`.
- `seoTitle` / `seoDescription` contain whitespace-only strings (`"   "`).
- `noIndex` arrives as boolean `true`/`false`, string `'1'`/`'0'`/`'true'`/`'false'`, numeric `1`/`0`, or `undefined`.
- Legacy pages populated only with `Title` or SXA `baseMetadataTitle`/`baseMetadataDescription`.

## Acceptance Criteria

- [ ] `src/SitecoreXCM.module.json` and `src/items/templatesFoundation/SitecoreXMC/**` serialize `_SeoMetadata` cleanly and pass `dotnet sitecore ser validate` (if Sitecore CLI is available).
- [ ] `Page.yml` inherits `_SeoMetadata` without breaking existing base template references.
- [ ] `seo-metadata.ts` and `Layout.tsx` compile cleanly with zero `any` types and handle `null`, missing items, empty fields, and valid payloads.
- [ ] Unit tests in `seo-metadata.test.ts`, ESLint, `tsc --noEmit`, and `next build` pass after the final edit.
