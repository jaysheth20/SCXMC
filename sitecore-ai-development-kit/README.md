# Sitecore AI Development Kit

**Version:** `1.0.0`

A portable, repository-independent collection of Sitecore engineering standards, specialized AI agent role definitions, reusable Agent Skills, documentation templates, and workflow examples designed for **OpenAI Codex**, **Google Antigravity**, **Claude Code**, and other `AGENTS.md` / Agent Skills (`SKILL.md`) compatible coding agents.

---

## Why This Kit Exists

Sitecore solutions span content modeling, serialization, delivery APIs, and cloud deployment pipelines. Without structured guidance, AI coding agents frequently invent non-existent APIs, bypass existing templates/services, or mishandle credentials.

This kit provides:

- **Consistent engineering guardrails** ([`AGENTS.md`](./AGENTS.md))
- **4 core agent role specifications** ([`agents/`](./agents/))
- **8 core, progressive-disclosure skills** ([`skills/`](./skills/))
- **7 specification, planning, testing, review, and project-onboarding templates** ([`templates/`](./templates/))
- **End-to-end worked workflow examples** ([`examples/`](./examples/)) — both existing-project feature work and from-scratch greenfield setup
- **Platform compatibility & distribution guides** ([`docs/`](./docs/))

---

## Directory Structure

```text
sitecore-ai-development-kit/
├── VERSION
├── README.md
├── AGENTS.md
├── CHANGELOG.md
├── agents/
│   ├── sitecore-architect.md
│   ├── sitecore-developer.md
│   ├── sitecore-reviewer.md
│   └── sitecore-devops-agent.md
├── skills/
│   ├── sitecore-project-analysis/SKILL.md
│   ├── sitecore-xm-cloud-development/SKILL.md
│   ├── sitecore-content-modeling/SKILL.md
│   ├── sitecore-mcp/SKILL.md
│   ├── sitecore-serialization/SKILL.md
│   ├── sitecore-testing/SKILL.md
│   ├── sitecore-code-review/SKILL.md
│   └── sitecore-deployment/SKILL.md
├── templates/
│   ├── project-agents-template.md
│   ├── intent-template.md
│   ├── spec-template.md
│   ├── plan-template.md
│   ├── tasks-template.md
│   ├── test-template.md
│   └── review-template.md
├── examples/
│   ├── feature-development-workflow.md
│   └── greenfield-scratch-development.md
└── docs/
    ├── STANDARDS.md
    ├── architecture.md
    ├── agent-workflow.md
    ├── skill-guide.md
    ├── installation-guide.md
    └── compatibility.md
```

---

## Target Platform Scope

This kit focuses on **Sitecore XM Cloud (SitecoreAI)** core workflows — SaaS CM, Experience Edge delivery, Authoring & Management API, Sitecore CLI serialization, MCP integration, and `xmcloud.build.json` deployments. If `sitecore-project-analysis` detects another Sitecore topology, agents must report it accurately and avoid assuming XM Cloud-only files exist.

---

## Quick Start in Another Repository

1. **Install or link** `sitecore-ai-development-kit/` into your repository (Git submodule, copy, or symlink/junction — see [`docs/installation-guide.md`](./docs/installation-guide.md)).
2. **Wire your AI tool's discovery paths** for rules, skills, and agents (see [`docs/compatibility.md`](./docs/compatibility.md) — do not assume one layout works automatically in every tool).
3. **Run project onboarding** using [`skills/sitecore-project-analysis/SKILL.md`](./skills/sitecore-project-analysis/SKILL.md) to inspect the target repository and generate a project-specific root `AGENTS.md` from [`templates/project-agents-template.md`](./templates/project-agents-template.md).
4. **Keep the kit untouched** inside `sitecore-ai-development-kit/` so future kit upgrades remain clean and conflict-free.

---

## Documentation

- [Core Agent Instructions](./AGENTS.md)
- [Coding & Review Standards](./docs/STANDARDS.md) — Sitecore XM Cloud + Next.js coding, TypeScript/React, and code-review standards for developers and AI assistants.
- [Kit Architecture](./docs/architecture.md)
- [Multi-Agent Workflow](./docs/agent-workflow.md)
- [Skill Authoring & Usage Guide](./docs/skill-guide.md)
- [Installation & Upgrade Guide](./docs/installation-guide.md)
- [AI Tool Compatibility Guide](./docs/compatibility.md)
- [Changelog](./CHANGELOG.md)
