# Skill Authoring & Usage Guide

Skills in [`../skills/`](../skills/) follow the open **Agent Skills (`SKILL.md`)** specification supported across Google Antigravity, OpenAI Codex, and Claude Code.

---

## Required Skill Structure

```text
skills/<lowercase-hyphenated-name>/
└── SKILL.md
```

Every `SKILL.md` in this kit begins with YAML frontmatter:

```yaml
---
name: skill-folder-name
description: >-
  Concise summary of what the skill does and when an agent should activate it.
---
```

And includes these standard sections:

1. `Purpose`
2. `When to Use`
3. `Required Context`
4. `Relevant Sitecore Concepts`
5. `Step-by-Step Procedure`
6. `Implementation Guidelines`
7. `Best Practices`
8. `Common Mistakes`
9. `Safety & Credential Considerations`
10. `Validation Checklist`
11. `Expected Output`

---

## How Skills Are Triggered

- **Progressive Disclosure:** At startup, compatible tools load only each skill's `name` and `description`. Keep `description` clear and task-oriented so the agent activates the right skill automatically.
- **Explicit Invocation:** Users or agents can also request a skill explicitly by name (for example, *"Run `sitecore-project-analysis` on this repository"*).

---

## Authoring Rules for Future Kit Versions

1. **Match `name` to Directory:** `name:` in frontmatter must equal the parent folder name.
2. **Keep Platform Instructions Accurate:** Place XM Cloud-specific guidance in `sitecore-xm-cloud-development` and never invent unverified platform features.
3. **Never Hardcode Project Specifics:** Use generic placeholders (`<site-name>`, `<cm-host>`).
4. **Cross-Reference Instead of Copying:** Link to sibling skills (such as [sitecore-serialization](../skills/sitecore-serialization/SKILL.md)) rather than repeating checklists.
5. **Increment Version & Changelog:** Any skill addition or behavior change must bump [`../VERSION`](../VERSION) and add an entry to [`../CHANGELOG.md`](../CHANGELOG.md).
