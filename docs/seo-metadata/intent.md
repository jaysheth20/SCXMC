# Intent Document

## Feature Name

Site SEO Metadata Content Model & Service (`_SeoMetadata` + `SeoMetadataService`)

## Problem Statement

Pages in `SitecoreXMC` (`src/items/templatesProject/SitecoreXMC/Page`) currently expose only `Content/Title`, `Content/Content`, and inherited SXA `_Base Site Metadata` fields (`baseMetadataTitle`, `baseMetadataDescription`, `baseMetadataKeywords`, `baseMetadataAuthor`), with no dedicated `_SeoMetadata` interface template (`seoTitle`, `seoDescription`, `noIndex`). In the Next.js delivery application (`src/sxastarter/src/Layout.tsx`), `<Head>` only renders `<title>{fields?.Title?.value?.toString() || 'Page'}</title>` with no typed metadata mapper/service, no `<meta name="description">`, no `<meta name="robots">` handling, and no automated unit tests.

## Business Objective

Give content authors consistent, reusable per-page SEO controls (`seoTitle`, `seoDescription`, `noIndex`) across `Page` and derived templates (`Services Details`, `Services Overview`), while ensuring the Next.js delivery layer maps metadata predictably with safe fallbacks for missing or unpublished items.

## Expected Outcome

- A reusable Foundation interface template `_SeoMetadata` (`seoTitle`, `seoDescription`, `noIndex`) serialized under `src/items/templatesFoundation/SitecoreXMC/Interfaces/_SeoMetadata` and inherited by `Project/SitecoreXMC/Page`.
- `src/SitecoreXCM.module.json` aligned to own both `templatesFoundation` and `templatesProject` with explicit `ItemAndDescendants` scope and `CreateUpdateAndDelete` push rules, leaving editorial content (`CreateOnly`) untouched.
- A typed `SeoMetadataService` and `mapSeoMetadata` mapper in `src/sxastarter/src/lib/seo/seo-metadata.ts` integrated into `src/sxastarter/src/Layout.tsx`, with comprehensive unit tests covering valid payloads, `null`/missing items, empty fields, and fallback precedence.

## Users

- **Content Authors / Marketers:** Configure page-specific SEO titles, meta descriptions, and search-engine `noIndex` flags directly on any `Page`-derived item in Sitecore Content Editor / Pages.
- **End Users / Search Crawlers:** Receive accurate `<title>`, `<meta name="description">`, and `<meta name="robots">` tags in SSR/SSG HTML.
- **Developers / Operators:** Consume a single typed, null-safe metadata service verified by automated unit tests, lint, typecheck, build, and Sitecore serialization validation.

## Scope

- Architecture, specification, implementation plan, and task breakdown (`docs/seo-metadata/`).
- Foundation interface template `_SeoMetadata`, `__Standard Values`, `Page` base template composition, and `src/SitecoreXCM.module.json` alignment.
- Typed SEO metadata mapper/service (`src/sxastarter/src/lib/seo/seo-metadata.ts`), `Layout.tsx` integration, and unit tests (`src/sxastarter/src/lib/seo/seo-metadata.test.ts`).
- Local verification (`test`, `lint`, `tsc --noEmit`, `build`, `dotnet sitecore ser validate`) and formal test/review reports.

## Out of Scope

- Live Sitecore CM item writes, `dotnet sitecore ser push`, or publishing to Experience Edge (blocked pending explicit user approval).
- Sitemap XML (`sitemap.ts`), `robots.txt` (`robots.ts`), Open Graph/Twitter card templates, or visual page components.
- Modifying files inside `sitecore-ai-development-kit/`.

## Success Criteria

- [ ] `_SeoMetadata` interface template (`seoTitle`, `seoDescription`, `noIndex`) and `Page` inheritance are serialized cleanly and `src/SitecoreXCM.module.json` has zero overlapping module includes.
- [ ] `mapSeoMetadata` / `SeoMetadataService` handles valid fields, `null`/missing routes, empty fields, and boolean/string checkbox values without throwing.
- [ ] Unit tests, ESLint, TypeScript typecheck, Next.js build, and `dotnet sitecore ser validate` (where CLI is available) are executed after the final edit and factually reported.
