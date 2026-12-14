---
name: sitecore-testing
description: >-
  Plan and execute unit, integration, serialization, and regression tests for Sitecore
  applications and .NET platform code using the repository's test frameworks. Use when
  validating features, bug fixes, or before code review.
---

# Sitecore Testing

## Purpose

Verify Sitecore application services, data mappers, serialization rules, and backend logic with repeatable, honest tests covering normal, empty/null, and error states.

## When to Use

- Implementing unit or integration tests for new or modified Sitecore services, mappers, or backend processors.
- Validating bug fixes or running pre-review build, lint, typecheck, and serialization checks.

## Required Context

- Test runner and scripts configured in the repository (`package.json` `test` / `lint` / `build`, `.sln` test projects, `sitecore.json`).
- Specification acceptance criteria and [`../../templates/test-template.md`](../../templates/test-template.md).

## Relevant Sitecore Concepts

- **Core Test Matrix:** Every Sitecore data/service integration should verify:
  1. Populated item/data payload.
  2. Missing or `null` Sitecore item / empty optional fields.
  3. Upstream error or timeout responses (without leaking credentials).
- **Mocking & Isolation:** Unit tests mock Sitecore API/service clients deterministically—never calling live production CM/Edge endpoints during automated unit runs.
- **.NET Backend Testing (CM Extensions):** Isolate Sitecore static context (`Sitecore.Context`) behind abstractions so pipelines, events, and commands can be unit-tested without an IIS/SQL runtime.

## Step-by-Step Procedure

1. **Inspect Existing Test Infrastructure:** Check `package.json`, `vitest.config.*` / `jest.config.*`, `*.Tests.csproj`, and `sitecore.json` to use what already exists.
2. **Design Scenarios Before Coding Tests:** Map every acceptance criterion and edge case into [`../../templates/test-template.md`](../../templates/test-template.md).
3. **Implement Focused Tests:**
   - Keep assertions deterministic and local (mock external/API clients cleanly).
   - Never relax or skip assertions (`it.skip`) to force a passing run.
4. **Execute Full Verification Suite After Final Edit:**
   - Run unit/integration tests, TypeScript check (`tsc --noEmit`), linter (`npm run lint`), production build (`npm run build` / `dotnet build`), and `dotnet sitecore ser validate` (where CLI is installed).
5. **Report Exact Results Honestly:** Record exact command lines, pass/fail counts, mocked vs. live scope, and any checks that could not run.

## Implementation Guidelines

- Never add heavy test frameworks to a repository without user approval if none are currently installed; report the gap and verify via typecheck/lint/build or propose the minimal setup.
- Keep test fixtures free of real credentials or customer PII.

## Best Practices

- Colocate or follow the repo's existing test directory convention (`__tests__/` or `*.test.ts`).
- Test error responses and missing-item fallbacks alongside happy paths.

## Common Mistakes

- Reporting "all tests passed" when only a filtered subset ran, or when assertions were skipped.
- Testing only happy-path payloads and missing `null` item / empty field guards.
- Coupling unit tests to a running Docker CM container or live network calls.

## Security Considerations

- Ensure test fixtures use synthetic placeholder IDs/URLs and never commit test `.env` files containing live tokens.

## Validation Checklist

- [ ] Happy path, missing/null item, empty fields, and error paths tested.
- [ ] All checks ran **after** the final code edit.
- [ ] Exact command outputs and any gaps/mocked boundaries documented in `test-template.md`.

## Expected Output

Executed test suite updates and a factual [`test-template.md`](../../templates/test-template.md) report.
