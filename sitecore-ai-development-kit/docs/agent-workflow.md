# Multi-Agent Workflow

Complex Sitecore features benefit from splitting responsibilities across specialized roles rather than asking a single unstructured prompt to design, model, code, test, and deploy simultaneously.

---

## Standard End-to-End Flow

```text
1. Architecture & Content Modeling  (sitecore-architect + sitecore-project-analysis)
         │  Outputs: Intent + Spec + Content Model + Architecture Plan
         ▼  [Approval Gate: Before creating/pushing CM items]
2. Implementation & Integration     (sitecore-developer)
         │  Outputs: Application/Backend Code, MCP/CLI Configs, Unit Tests
         ▼
3. Verification & Code Review       (sitecore-reviewer)
         │  Outputs: Executed Test Report + Severity-Ranked Review (APPROVED / CHANGES REQUESTED)
         ▼
4. Release Readiness                (sitecore-devops-agent)
            Outputs: Build Validation + Smoke Checklist + Rollback Plan
            [Approval Gate: Before CI/CD deploy, ser push, or publish]
```

---

## Handoff Artifacts

Every stage leaves a lightweight, verifiable artifact using [`../templates/`](../templates/):

- **Architect:** `intent-template.md`, `spec-template.md`, `plan-template.md`
- **Developer:** `tasks-template.md`
- **Reviewer:** `test-template.md`, `review-template.md`

For small, well-scoped bug fixes, a single developer/agent session may condense Intent/Spec/Plan into a brief summary while still running Testing and Review checks.

---

## Mandatory Approval Gates

Agents must pause and request explicit user confirmation before:

- Creating, updating, or deleting Sitecore items, templates, media, users, or roles on any CM instance.
- Running `dotnet sitecore ser push` or package installs.
- Publishing items/sites or rebuilding search indexes.
- Triggering deployments or modifying production configuration/secrets.
