---
name: sitecore-code-review
description: >-
  Conduct structured Sitecore code, architecture, credential-hygiene, serialization,
  and test-coverage reviews using severity classifications. Use before merging changes
  or completing feature implementation.
---

# Sitecore Code Review

## Purpose

Provide an objective, thorough Sitecore engineering review that catches bugs, credential/TLS risks, architectural drift, and missing serialization before changes ship.

## When to Use

- Reviewing a completed feature, bug fix, pull request, or configuration change.
- Auditing an existing Sitecore module for quality, upgrade-safety, or serialization correctness.

## Required Context

- Full diff or changed files (`src/`, `App_Config/`, `sitecore.json` / `*.module.json`, YAML items).
- Specification, Implementation Plan, and Test Verification Report.
- Template [`../../templates/review-template.md`](../../templates/review-template.md).
- Coding and review standards in [`../../docs/STANDARDS.md#f-what-code-review-should-check`](../../docs/STANDARDS.md#f-what-code-review-should-check) (10-point checklist and `[Blocking]` / `[Suggestion]` feedback format).

## Relevant Sitecore Concepts

- **Platform Fit:** Verify solutions adhere to their confirmed XM Cloud architecture without introducing unverified or legacy assumptions.
- **Null & Error Resilience:** Sitecore data consumers regularly encounter missing items, empty optional fields, or upstream timeouts.
- **Serialization Sync:** Code referencing a new template or field without corresponding serialized YAML/module coverage will fail across environments.

## Step-by-Step Procedure

1. **Review Scope & Intent Alignment:** Compare the diff against the Spec and Plan—flag unrequested edits or missing acceptance criteria.
2. **Check Architecture & Reuse:**
   - Confirm existing helpers, service wrappers, and base templates were reused rather than duplicated.
   - Verify platform consistency across code and configuration.
3. **Check Correctness & Sitecore Edge Cases:**
   - Verify null/missing-item guards and explicit error handling in API consumers and backend processors.
   - Verify bounded queries and safe field handling.
4. **Audit Credential & Efficiency Hygiene:** Enforce `AGENTS.md` rules (no hardcoded secrets, no `NODE_TLS_REJECT_UNAUTHORIZED=0`, no N+1 CM/API loops).
5. **Audit Serialization & Tests:** Confirm `*.module.json` push rules protect authored content (`CreateOnly` on `/Home`) and verify tests actually passed after the final edit.
6. **Publish Severity-Ranked Report:** Populate [`../../templates/review-template.md`](../../templates/review-template.md) with Critical/High/Medium/Low findings, file/line pointers, and `APPROVED` / `CHANGES REQUESTED` / `BLOCKED` decision.

## Implementation Guidelines

- Classify **Critical** for secret exposure, TLS bypass, data loss/destructive serialization (`CreateUpdateAndDelete` on `/Home`), or broken production builds.
- Classify **High** for unhandled null-item crashes, missing serialization coverage, or unverified/failing tests.
- Classify **Medium/Low** for duplication, suboptimal error context, missing docs, or style inconsistencies.

## Best Practices

- Inspect actual modified files and diffs directly rather than trusting commit summaries.
- Provide concrete, minimal fix examples for every Critical/High finding.

## Common Mistakes

- Rubber-stamping changes when tests weren't re-run after final edits.
- Missing serialization gaps (`*.module.json` didn't include the new template folder).
- Overlooking `NEXT_PUBLIC_` exposure of server secrets or committed `.env` tokens.

## Security Considerations

- Immediately flag any committed secret, API key, token, or `NODE_TLS_REJECT_UNAUTHORIZED=0` as Critical and require rotation if already pushed.

## Validation Checklist

- [ ] Full diff inspected (code + configs + serialized items).
- [ ] Credential/TLS, architecture, serialization, and test checklists completed.
- [ ] Every finding cites exact file paths and actionable remediation.
- [ ] Clear final status issued in `review-template.md`.

## Expected Output

Completed [`review-template.md`](../../templates/review-template.md) report with severity-ranked findings and approval decision.
