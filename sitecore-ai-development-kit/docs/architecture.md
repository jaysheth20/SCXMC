# Kit Architecture

The **Sitecore AI Development Kit** separates stable, reusable engineering knowledge from repository-specific details so teams can share one versioned standard across multiple Sitecore projects.

---

## Layered Design

```text
Host Repository
├── AGENTS.md                         <- Generated project profile (links to kit AGENTS.md)
├── .agents/ / .codex/ / .claude/     <- Tool-specific wiring (skills.json, symlinks, TOML)
└── sitecore-ai-development-kit/      <- Portable common kit (never project-hardcoded)
    ├── AGENTS.md                     <- Always-on engineering & safety rules
    ├── agents/                       <- 4 core role prompt specifications
    ├── skills/                       <- 8 core progressive-disclosure SKILL.md runbooks
    ├── templates/                    <- 7 structured artifact templates
    ├── examples/                     <- End-to-end feature & greenfield scratch examples
    └── docs/                         <- Architecture, workflow, install, compatibility
```

---

## Key Architectural Principles

1. **Repository Independence:** Zero project names, site URLs, GUIDs, credentials, or repo-specific paths inside `sitecore-ai-development-kit/`. Every host repository captures its verified stack in its own root `AGENTS.md` using [`../templates/project-agents-template.md`](../templates/project-agents-template.md).
2. **Progressive Disclosure:**
   - `AGENTS.md` stays concise and always-loaded (safe for strict context budgets such as Antigravity's 24 KB rule limit).
   - `skills/*/SKILL.md` expose lightweight `name` and `description` metadata at startup; full instructions load only when relevant.
3. **Focused Core Scope:**
   - Covers core **XM Cloud** engineering workflows (discovery, content modeling, serialization, MCP, testing, review, and deployment) without bloating context with secondary subsystems.
4. **Single Source of Truth (No Duplication):**
   - Rules live in `AGENTS.md`.
   - Role boundaries live in `agents/`.
   - Detailed technical runbooks live in `skills/`.
   - Agents and docs cross-reference skills rather than duplicating steps.
5. **Human-in-the-Loop Safety:** Read-only discovery runs freely; any mutation to Sitecore items, publishing, indexing, security, or deployments requires explicit user approval.
