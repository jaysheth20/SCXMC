# Sitecore XM Cloud + Next.js Coding Standards

## How to Use This Document

- **Audience:** Human developers (especially junior engineers) and AI coding assistants working on Sitecore XM Cloud + Next.js repositories.
- **General vs. Project-Specific Rules:**
  - **General rules** (Sections A–G) apply across projects regardless of router, SDK, or test runner.
  - **Project-specific choices** (package manager, router, Sitecore SDK, lint/test scripts, styling system) vary by repository and are marked **"Check the host project"** — verify `package.json`, lockfiles, `tsconfig.json`, `sitecore.json`, and the repository's root `AGENTS.md` before coding.
- **Precedence:** The host repository's root `AGENTS.md`, linter/formatter configs, and existing code patterns take precedence over generic advice here. For kit-wide safety rules, credential hygiene, and Sitecore approval gates, always follow [`../AGENTS.md`](../AGENTS.md).

---

## A. Coding Style and General Principles

- **Small, focused functions:** Keep functions single-purpose with shallow nesting and early returns so each step is easy to follow and test.
- **Readable over clever:** Prefer straightforward code over one-liners, premature optimization, or speculative abstractions.
- **Meaningful, consistent names:** Name files, components, functions, and variables clearly after what they represent; match the host project's existing casing and folder layout.
- **Reuse before creating:** Check existing components, helpers, and Sitecore templates first; only extract a shared abstraction when duplication is real and the shared contract is clear.

---

## B. Comments and Documentation

- **Comment the *why*, not the *what*:** Explain non-obvious constraints, Sitecore quirks, or business rules instead of narrating syntax.
- **No redundant comments:** Remove comments that simply restate the variable or function name.
- **Delete dead code:** Remove unused imports, variables, and commented-out code blocks — Git history preserves old code.
- **Document complex logic and decisions:** Add concise docstrings or short notes on complex mappers, caching rules, or key architectural choices.
- **Keep docs in sync:** Update relevant READMEs, `.env.example` keys, or project `AGENTS.md` entries when behavior or setup changes.

---

## C. Error Handling and Code Quality

- **Never swallow errors:** Avoid empty `catch` blocks; handle, surface, or return explicit error states without crashing the whole page unnecessarily.
- **Guard null, undefined, and optional values:** Sitecore `route`, `fields`, `datasource`, and individual field `.value` properties can all be missing or empty — handle them explicitly.
- **Avoid unsafe casting and `any`:** Use strict types and type guards instead of `as` casts or `any`; if an escape hatch is unavoidable, document why.
- **Match existing error and API shapes:** Return consistent response/error structures across services and API routes (check existing helpers first).

---

## D. Sitecore XM Cloud and Next.js Standards

- **Inspect before changing:** Review existing templates, fields, renderings, serialized YAML, and sibling components before adding new ones.
- **Never guess Sitecore identifiers:** Read field names, template IDs, rendering names/IDs, item paths, and GraphQL fields from serialized items, generated types, or live schema introspection — never invent them.
- **Stick to one Sitecore SDK (check the host project):** Check `package.json` to see whether the repo uses `@sitecore-jss/sitecore-jss-nextjs` or `@sitecore-content-sdk/nextjs`; do not mix APIs from both.
- **Follow the project's router (check the host project):** Inspect `src/pages/` (Pages Router: `getStaticProps` / `getServerSideProps`) vs. `src/app/` (App Router: Server/Client Components) and follow its existing data-fetching pattern.
- **Use Sitecore field helper components:** Render editable fields through the installed SDK's helpers (`Text`, `RichText`, `Image`, `Link`, etc.) so **Sitecore Pages / Experience Editor** inline editing works; avoid rendering raw `.value` strings where authors expect inline editing.
- **Support editing, preview, and missing datasources:** Guard against missing `fields` or datasources in normal delivery (e.g., render `null` or safe fallback), while preserving intentional empty-state placeholders in editing mode (`pageEditing` / preview).
- **Follow placeholder and component registration conventions (check the host project):** Register new components using the project's existing mechanism (such as an auto-generated component builder or explicit component map) and verify placeholder allow-lists.
- **Reuse existing Edge / GraphQL clients:** Use the repository's existing layout, dictionary, and GraphQL client factories rather than creating duplicate HTTP/GraphQL clients.
- **Respect route caching and rendering strategy:** Keep the route's existing SSG, ISR (`revalidate`), or SSR behavior; do not add uncached per-request Sitecore API calls without a clear requirement.
- **Keep secrets server-side only:** Store Sitecore API keys, Edge tokens, editing secrets, and Authoring OAuth credentials in server-side env vars only; never expose them in `NEXT_PUBLIC_*` variables, client components, or browser bundles, and document new variable names (never real values) in `.env.example`.
- **Manage serialized items cleanly:** Use the project's Sitecore CLI serialization workflow (`sitecore.json` and `*.module.json`); do not hand-edit YAML GUIDs or push serialized items without explicit user approval.
- **Avoid unnecessary dependencies:** Check whether the installed Next.js, React, or Sitecore SDK already provides what you need before adding a new npm package.

---

## E. TypeScript and React Standards

- **Type props and API data:** Define explicit interfaces or types for component props, route fields, and API payloads, reusing shared/generated Sitecore field types from the host project.
- **Keep components focused:** Build small, composable components; reuse the project's existing React hooks and context helpers (`useSitecoreContext` or SDK equivalent).
- **Avoid needless `useEffect` and mirrored state:** Derive display values directly during render instead of syncing props into local state with `useEffect`.
- **Use stable list keys:** Use unique item IDs or stable keys in `.map()` lists — never array indices when items can be added, removed, or reordered.
- **Cover all UI states:** Explicitly handle loading, empty, and error states alongside the happy path.
- **Match project styling and file layout (check the host project):** Check whether the repo uses SCSS/Sass, CSS Modules, Tailwind, or a component library and follow the same naming and folder structure.
- **Apply accessibility basics:** Use semantic HTML elements (`<header>`, `<main>`, `<section>`, `<button>`), meaningful `alt` text on images, and labels on form inputs and interactive controls.

---

## F. What Code Review Should Check

Use this checklist alongside [`../skills/sitecore-code-review/SKILL.md`](../skills/sitecore-code-review/SKILL.md) (`Critical`/`High` issues map to **blocking** feedback; `Medium`/`Low` items map to **suggestions**):

1. **Formatting and consistency:** Code matches the project's ESLint/Prettier rules and local folder/naming style.
2. **Function complexity and size:** Functions and components are small, readable, and free of deep nesting.
3. **Naming and readability:** Identifiers clearly describe intent without misleading abbreviations.
4. **Bugs and incorrect logic:** Edge cases, off-by-one errors, wrong conditions, and async races are handled properly.
5. **TypeScript and type safety:** Strict types are used without unexplained `any` or unsafe type assertions.
6. **Error handling:** Errors are handled explicitly (no empty `catch` blocks) and missing/null Sitecore data does not crash rendering.
7. **Security and leaked secrets:** Zero hardcoded keys, tokens, or private URLs; no secrets in `NEXT_PUBLIC_*` or client code; TLS verification stays enabled.
8. **Dead code and extra dependencies:** No commented-out code, unused imports, or unapproved third-party packages.
9. **Performance and unnecessary API calls:** No N+1 item fetches, unbounded GraphQL queries, or uncached per-request calls breaking SSG/ISR.
10. **Sitecore & Next.js architecture compatibility:** Matches the host router and SDK; inline editing mode works; no guessed template/field IDs or names; serialization scope (`CreateOnly` vs. `CreateUpdateAndDelete`) is intentional; no secret leakage to the client.

**How to give review feedback:**
- Label every comment as **`[Blocking]`** (must fix before merge) or **`[Suggestion]`** (optional improvement).
- Explain **why** the change matters (risk, bug, or maintenance impact) and propose a minimal concrete fix.

---

## G. Examples of Preferred Style

All examples below are generic illustrations; replace field types and SDK imports with what the host project uses.

### 1. Remove Commented-Out / Dead Code

```ts
// Avoid
// const legacyTitle = route?.fields?.OldTitle?.value;
// console.log('debug title', legacyTitle);
export function getTitle(title?: string): string {
  return title?.trim() || 'Untitled';
}

// Prefer
export function getTitle(title?: string): string {
  return title?.trim() || 'Untitled';
}
```

### 2. Keep Simple Logic Simple (Avoid Needless Abstraction)

```ts
// Avoid
class StringFallbackResolver {
  constructor(private readonly fallback: string) {}
  resolve(input?: string | null): string {
    return input && input.trim().length > 0 ? input.trim() : this.fallback;
  }
}

// Prefer
export function resolveText(value?: string | null, fallback = 'Page'): string {
  const trimmed = value?.trim();
  return trimmed ? trimmed : fallback;
}
```

### 3. Split Large Functions Into Focused Helpers

```ts
// Avoid
export function buildPageMeta(route: { name?: string; fields?: Record<string, { value?: unknown }> } | null) {
  let title = 'Page';
  if (route && route.fields && route.fields.seoTitle && typeof route.fields.seoTitle.value === 'string' && route.fields.seoTitle.value.trim()) {
    title = route.fields.seoTitle.value.trim();
  } else if (route && route.name && route.name.trim()) {
    title = route.name.trim();
  }
  let noIndex = false;
  if (route && route.fields && route.fields.noIndex) {
    const raw = route.fields.noIndex.value;
    noIndex = raw === true || raw === 1 || raw === '1';
  }
  return { title, noIndex };
}

// Prefer
function readTrimmedText(value: unknown): string | undefined {
  return typeof value === 'string' && value.trim() ? value.trim() : undefined;
}

function isTruthyFlag(value: unknown): boolean {
  return value === true || value === 1 || value === '1';
}

export function buildPageMeta(route: { name?: string; fields?: Record<string, { value?: unknown }> } | null) {
  const title = readTrimmedText(route?.fields?.seoTitle?.value) ?? readTrimmedText(route?.name) ?? 'Page';
  const noIndex = isTruthyFlag(route?.fields?.noIndex?.value);
  return { title, noIndex };
}
```

### 4. Use Meaningful Names

```ts
// Avoid
const d = items.filter((x) => !x.h);

// Prefer
const visibleNavigationItems = navigationItems.filter((item) => !item.hideFromNavigation);
```

### 5. Proper Error Handling (No Empty `catch`)

```ts
// Avoid
async function loadRouteData(fetchFn: () => Promise<unknown>) {
  try {
    return await fetchFn();
  } catch {
    return null;
  }
}

// Prefer
async function loadRouteData<T>(fetchFn: () => Promise<T>): Promise<{ data: T | null; error?: string }> {
  try {
    return { data: await fetchFn() };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unexpected layout fetch failure';
    return { data: null, error: message };
  }
}
```

### 6. Keep Secrets Server-Side via Environment Variables

```ts
// Avoid (hardcoded key or exposed to browser via NEXT_PUBLIC_*)
const apiKey = 'EXAMPLE-HARDCODED-KEY';
const clientEndpoint = process.env.NEXT_PUBLIC_SITECORE_MANAGEMENT_TOKEN;

// Prefer (server-side only; variable name documented in .env.example)
export function getServerEdgeConfig(): { contextId: string } {
  const contextId = process.env.SITECORE_EDGE_CONTEXT_ID;
  if (!contextId) {
    throw new Error('Missing required SITECORE_EDGE_CONTEXT_ID environment variable.');
  }
  return { contextId };
}
```

### 7. Sitecore Component With Field Helpers and Null-Safe Datasource Check

```tsx
// Illustrative example: verify exact field types and helper imports in your host project's SDK.
import { Field, RichText, RichTextField, Text } from '@sitecore-jss/sitecore-jss-nextjs';

interface BannerFields {
  Heading?: Field<string>;
  Body?: RichTextField;
}

interface BannerProps {
  fields?: BannerFields;
  isEditing?: boolean;
}

export function Banner({ fields, isEditing = false }: BannerProps): JSX.Element | null {
  if (!fields && !isEditing) {
    return null;
  }

  return (
    <section className="banner">
      {fields?.Heading && <Text tag="h2" field={fields.Heading} />}
      {fields?.Body && <RichText field={fields.Body} />}
    </section>
  );
}
```

---

## H. Checks Before Completing a Change

Run only the checks that are actually configured in the host repository, and report the exact commands and observed results (never report a check as passing unless you ran it after your final edit):

1. **Formatting & Lint:** Run only if a format/lint script exists in `package.json`.
2. **Typecheck:** Run TypeScript checking (for example `tsc --noEmit` or a `typecheck` script if defined).
3. **Tests:** Run unit, component, or integration tests if configured in `package.json` (and note if no test runner exists).
4. **Build & Serialization:** Run the Next.js build script if applicable, and run `dotnet sitecore ser validate` when Sitecore CLI serialization is used.
5. **Security & Editing Review:** Check `git diff` for leaked secrets, unused code, and broken editing/preview behavior.

### How to Find the Right Commands

- Check the host app's `package.json` `"scripts"` section first — do not guess script names.
- Detect the package manager from the lockfile in the app directory rather than assuming `npm` vs. `pnpm` vs. `yarn`:
  - `package-lock.json` → `npm run <script>`
  - `pnpm-lock.yaml` → `pnpm <script>`
  - `yarn.lock` → `yarn <script>`
- Check `sitecore.json` and `.config/dotnet-tools.json` for Sitecore CLI serialization commands (`dotnet sitecore ser validate`).
