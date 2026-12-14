# Code Review Report

## Review Summary

- **Scope Reviewed:** `<Files, serialized items, and config changes reviewed>`
- **Target Platform:** `<e.g., XM Cloud>`
- **Reviewer Role:** `Sitecore Reviewer`

## Critical Findings

- `<None | Describe any credential exposure, data-loss, broken build, or destructive risk with file/line references>`

## High-Priority Findings

- `<None | Describe architectural violations, missing null guards, or broken serialization>`

## Medium-Priority Findings

- `<None | Describe maintainability, code duplication, or missing test edge cases>`

## Low-Priority Findings

- `<None | Describe minor naming, documentation, or style improvements>`

## Credential & Configuration Review

- [ ] No hardcoded secrets, API keys, tokens, or passwords in code or config.
- [ ] No TLS verification bypasses (`NODE_TLS_REJECT_UNAUTHORIZED=0`).
- [ ] `.gitignore` excludes `.env.local`, `.sitecore/user.json`, and private key files.
- [ ] Serialization rules protect editorial items (`CreateOnly` on `/Home`).

## Test Review

- [ ] Unit/integration tests cover happy path, missing/null item, and error handling.
- [ ] All checks ran **after** the final edit and passed without skipped assertions.

## Recommendations

- `<Actionable follow-ups>`

## Final Review Status

- **Decision:** `<APPROVED | CHANGES REQUESTED | BLOCKED>`


---

## Filled Example (Reference)

````markdown
# Code Review Report

## Review Summary

- **Scope Reviewed:** Greenfield bootstrap (`AGENTS.md`, `.gitignore`, `.env.example`, `sitecore.json`, `src/Foundation.module.json`, `src/Project.module.json`, `src/items/**`, `getPageMetadata.ts`, `getPageMetadata.test.ts`, `xmcloud.build.json`)
- **Target Platform:** `XM Cloud`
- **Reviewer Role:** `Sitecore Reviewer`

## Critical Findings

- `None`

## High-Priority Findings

- `None`

## Medium-Priority Findings

- **`src/app/src/lib/pages/getPageMetadata.ts`:** Add explicit timeout handling on upstream service calls so stalled requests fail predictably.

## Low-Priority Findings

- **`xmcloud.build.json`:** Confirm `nodeVersion` matches `.nvmrc` / `package.json` `engines` before the first XM Cloud Deploy run.

## Credential & Configuration Review

- [x] No hardcoded secrets, API keys, OAuth secrets, or passwords in code, `.env.example`, or serialized YAML.
- [x] `.gitignore` excludes `.env.local`, `.sitecore/user.json`, and `*.pem`.
- [x] No TLS verification bypasses (`NODE_TLS_REJECT_UNAUTHORIZED=0`).
- [x] `Project.module.json` uses `CreateOnly` for initial `/Home` content.

## Test Review

- [x] Unit tests cover valid payload, `null` item, and error path.
- [x] `dotnet sitecore ser validate`, `npm test`, `npm run lint`, `tsc --noEmit`, and `npm run build` passed after final edit.

## Recommendations

- Resolve the Medium timeout note in `getPageMetadata.ts`.
- Request explicit user approval before running the initial `dotnet sitecore ser push` and publishing starter items to Experience Edge.

## Final Review Status

- **Decision:** `APPROVED`
````
