# Installation & Upgrade Guide

This guide explains how to adopt **`sitecore-ai-development-kit`** in any new or existing Sitecore repository without modifying the common kit files, and how to distribute future kit updates cleanly.

---

## Prerequisites

- A target Sitecore XM Cloud repository.
- Check [`./compatibility.md`](./compatibility.md) for your AI coding tool (**Google Antigravity**, **OpenAI Codex**, or **Claude Code**).

---

## Step 1: Add the Kit to Your Target Repository

Choose **one** distribution method based on your team's workflow:

### Option A: Git Submodule (Recommended for Multi-Project Teams)

Keeps the kit centrally versioned and makes future updates a one-line pull without copying files.

```bash
git submodule add <your-kit-repo-url> sitecore-ai-development-kit
git commit -m "chore: add sitecore-ai-development-kit submodule"
```

When team members clone the project:

```bash
git clone --recurse-submodules <project-repo-url>
```

### Option B: Directory Copy / Release Archive (Zero Git Submodule Overhead)

Copy `sitecore-ai-development-kit/` intact into the root of your target repository:

- Keep **all** project-specific rules out of `sitecore-ai-development-kit/` so future overwrites remain clean.
- Track the installed version via `sitecore-ai-development-kit/VERSION`.

### Option C: Symlink or Windows Directory Junction (Local Shared Checkout)

Useful if you maintain one local clone of `sitecore-ai-development-kit` across multiple repositories on the same workstation:

- **macOS / Linux:**
  ```bash
  ln -s /path/to/sitecore-ai-development-kit ./sitecore-ai-development-kit
  ```
- **Windows (PowerShell):**
  ```powershell
  New-Item -ItemType Junction -Path .\sitecore-ai-development-kit -Target C:\path\to\sitecore-ai-development-kit
  ```
*(Add `sitecore-ai-development-kit` to `.gitignore` if using workstation-local junctions.)*

---

## Step 2: Wire Your AI Tool's Discovery Paths

Tools do **not** automatically discover `sitecore-ai-development-kit/skills/` or `agents/` in the same way. Follow the exact setup for your tool in [`./compatibility.md`](./compatibility.md):

- **Google Antigravity:** Add `.agents/skills.json` pointing to `sitecore-ai-development-kit/skills` (no file duplication required).
- **OpenAI Codex:** Link or copy skills into `.agents/skills/` (or `~/.codex/skills/`), and optionally map agent specs into `.codex/agents/*.toml`.
- **Claude Code:** Link or copy skills into `.claude/skills/`, reference `@sitecore-ai-development-kit/AGENTS.md` in root `CLAUDE.md`, and optionally adapt agents into `.claude/agents/*.md`.

---

## Step 3: Run Project Onboarding (Generate Project `AGENTS.md`)

1. Copy [`../templates/project-agents-template.md`](../templates/project-agents-template.md) to your repository root as `AGENTS.md` (do **not** overwrite an existing root `AGENTS.md` without merging!).
2. Start your AI coding agent and prompt:
   > *"Read `sitecore-ai-development-kit/skills/sitecore-project-analysis/SKILL.md`, inspect this repository, and populate the root `AGENTS.md` with verified facts only."*
3. Review the generated root `AGENTS.md` to confirm platform, version, commands, and paths are accurate, and verify zero secrets were included.

---

## Step 4: Distributing Future Kit Updates

Because project-specific details stay in the host repository's root `AGENTS.md` (and `.agents/`/`.claude/`/`.codex/`), upgrading the kit will **not** overwrite your project settings:

- **Submodule:**
  ```bash
  git submodule update --remote --merge sitecore-ai-development-kit
  ```
- **Archive / Copy:** Replace `sitecore-ai-development-kit/` from the new release tag, verify `VERSION` and `CHANGELOG.md` for any new skills or template fields, and commit.
- **Junction / Symlink:** Pull the shared central clone; all linked repositories receive updates immediately.
