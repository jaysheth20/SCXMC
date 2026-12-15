# Task Breakdown

## Development Tasks

| ID | Task | Owner Role | Dependencies | Priority | Status | Completion Criteria |
|---|---|---|---|---|---|---|
| `T-1` | Inspect repository and generate root `AGENTS.md` | Architect | None | High | `Done` | Root `AGENTS.md` generated from template with zero secrets |
| `T-2` | Author Intent, Specification, Plan, and Task Breakdown | Architect | `T-1` | High | `Done` | Docs created under `docs/seo-metadata/`; live CM write gate documented |
| `T-3` | Create `_SeoMetadata` serialized YAML, update `Page.yml`, align `src/SitecoreXCM.module.json` | Developer | `T-2` | High | `Done` | Valid YAML & module JSON with zero overlapping paths; `ser validate` passed |
| `T-4` | Implement `seo-metadata.ts` and integrate with `Layout.tsx` | Developer | `T-3` | High | `Done` | Typed service/mapper handles null/missing items, empty fields, and fallbacks |
| `T-5` | Write and run unit tests in `seo-metadata.test.ts` | Reviewer | `T-4` | High | `Done` | `6/6` tests pass with zero skipped assertions |
| `T-6` | Run lint, typecheck, build, and `dotnet sitecore ser validate` | Reviewer | `T-5` | High | `Done` | Targeted lint, `ser validate`, and unit tests pass; pre-existing repo lint/tsc/build errors documented |
| `T-7` | Complete Test Verification & Code Review reports | Reviewer | `T-6` | High | `Done` | Reports completed per `test-template.md` and `review-template.md` |
| `T-8` | Approval-gated live CM sync (`ser push` / MCP write) | DevOps / User | `T-7` | Medium | `Blocked` | Pending explicit user approval before any live CM write or publish |

## Task Dependencies

```text
T-1 -> T-2 -> T-3 -> T-4 -> T-5 -> T-6 -> T-7 -> T-8 (Approval Gate)
```

## Priorities

- **High:** Content model serialization, typed metadata service with null guards, unit tests, verification suite, and code review.
- **Medium:** Approval-gated live CM serialization push.
- **Low:** None.

## Status Legend

- `Pending` | `In Progress` | `Blocked` | `Done`

## Completion Criteria

- All High-priority tasks (`T-1` through `T-7`) marked `Done`.
- Serialized items, source code, tests, and documentation are synchronized.
- Explicit approval gate (`T-8`) preserved — zero unapproved live CM mutations.
