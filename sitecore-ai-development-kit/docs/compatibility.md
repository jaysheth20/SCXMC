# AI Tool Compatibility Guide

Different AI coding tools discover instructions, skills, and custom subagents using **different** filesystem conventions. Never assume a single folder layout works automatically across all tools.

---

## Compatibility Matrix

| Capability | Google Antigravity | OpenAI Codex | Claude Code |
|---|---|---|---|
| **Always-on Project Rules** | `AGENTS.md` or `GEMINI.md` at repo root & subdirectories; `.agents/rules/*.md` | `AGENTS.md` (and `AGENTS.override.md`) at repo root, ancestors, or `~/.codex/` | `CLAUDE.md` at repo root (`.claude/CLAUDE.md`, `~/.claude/CLAUDE.md`). Does **not** auto-load `AGENTS.md` unless imported via `@AGENTS.md` |
| **Rule Size / Budget Limits** | 24 KB per rule file; 20,000-token aggregate rules budget (over-budget rules demote to pointers) | Loaded into context per session | Keep concise; move long workflows into skills |
| **Skill Standard (`SKILL.md`)** | Supported (`name`, `description` YAML frontmatter) | Supported (`name`, `description` YAML frontmatter) | Supported (`name`, `description` YAML frontmatter) |
| **Skill Discovery Paths** | `.agents/skills/<name>/SKILL.md`, `~/.gemini/config/`, **or** `.agents/skills.json` pointing at external directories | `.agents/skills/<name>/SKILL.md` and `~/.codex/skills/<name>/SKILL.md` | `.claude/skills/<name>/SKILL.md` and `~/.claude/skills/<name>/SKILL.md` |
| **Kit `agents/*.md` Auto-Execution** | **No** — Markdown files in `agents/` are not auto-executed; use `define_subagent` / `invoke_subagent` or prompt references | **No** — Codex custom subagents use `.toml` files in `.codex/agents/` or `~/.codex/agents/` | **Partial** — `.claude/agents/<name>.md` supports Markdown subagents with YAML frontmatter |

---

## Tool-Specific Setup

### 1. Google Antigravity

- **Rules:** Place your project-specific `AGENTS.md` at the repository root (referencing `sitecore-ai-development-kit/AGENTS.md`). Antigravity automatically discovers `AGENTS.md` from CWD up to the Git root.
- **Skills (Zero Duplication):** Create `.agents/skills.json` at the repository root:
  ```json
  {
    "entries": [
      { "path": "sitecore-ai-development-kit/skills" }
    ]
  }
  ```
  Antigravity scans `sitecore-ai-development-kit/skills` one level deep and discovers all 8 core skills automatically with progressive disclosure—no copying required.
- **Custom Agents:** Antigravity does not auto-load `sitecore-ai-development-kit/agents/*.md`. Invoke a role by referencing the role file in your prompt or registering it via `define_subagent` / an Antigravity plugin.
- **MCP Servers:** Configured in `~/.gemini/config/mcp_config.json` (global) or plugin `mcp_config.json`.

---

### 2. OpenAI Codex

- **Rules:** Place your project-specific `AGENTS.md` at the repository root and reference `sitecore-ai-development-kit/AGENTS.md` inside it.
- **Skills:** Codex discovers skills from `.agents/skills/<name>/SKILL.md` (project) or `~/.codex/skills/<name>/SKILL.md` (user). It does **not** automatically scan `sitecore-ai-development-kit/skills/`.
  - **Recommended (Link without duplicating):**
    - macOS / Linux: link each skill directory into `.agents/skills/` (or symlink `.agents/skills` -> `../sitecore-ai-development-kit/skills` if your `.agents/` directory only holds skills).
    - Windows (PowerShell):
      ```powershell
      New-Item -ItemType Directory -Path .agents -Force | Out-Null
      New-Item -ItemType Junction -Path .agents\skills -Target .\sitecore-ai-development-kit\skills
      ```
    *(If `.agents/` also holds other project files, link individual skill folders or copy on release updates.)*
- **Custom Agents:** Codex custom agents require TOML files in `.codex/agents/<agent-name>.toml` (with `name`, `description`, `developer_instructions`). Use the Markdown definitions in `sitecore-ai-development-kit/agents/` as the source text for `developer_instructions` if you want dedicated Codex subagent TOMLs.

---

### 3. Claude Code

- **Rules:** Create `CLAUDE.md` at the repository root and import your project `AGENTS.md` and the kit rules:
  ```markdown
  @AGENTS.md
  @sitecore-ai-development-kit/AGENTS.md
  ```
- **Skills:** Claude Code discovers skills from `.claude/skills/<name>/SKILL.md` (or `~/.claude/skills/`). Link or copy `sitecore-ai-development-kit/skills` into `.claude/skills`:
  - macOS / Linux: `mkdir -p .claude && ln -s ../sitecore-ai-development-kit/skills .claude/skills`
  - Windows (PowerShell):
    ```powershell
    New-Item -ItemType Directory -Path .claude -Force | Out-Null
    New-Item -ItemType Junction -Path .claude\skills -Target .\sitecore-ai-development-kit\skills
    ```
- **Custom Subagents:** Claude Code supports Markdown subagent files under `.claude/agents/<name>.md` with YAML frontmatter (`name`, `description`, optional `tools`/`model`). To enable a kit agent as a Claude Code subagent, place a `.claude/agents/<name>.md` file with frontmatter and reference or adapt `sitecore-ai-development-kit/agents/<name>.md`.

---

## Summary of Unsupported / Non-Portable Assumptions to Avoid

- Do **not** assume `sitecore-ai-development-kit/agents/*.md` are runnable plugins in any tool without tool-specific registration.
- Do **not** assume Claude Code reads `AGENTS.md` without an `@AGENTS.md` import in `CLAUDE.md`.
- Do **not** exceed Antigravity's 24 KB per-file limit in `AGENTS.md`; keep lengthy runbooks inside `skills/*/SKILL.md`.
