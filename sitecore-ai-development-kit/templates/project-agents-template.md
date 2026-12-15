# Project AGENTS.md

> **Common Kit Reference:** Always follow the shared engineering rules, credential hygiene, and approval gates defined in `sitecore-ai-development-kit/AGENTS.md`.
>
> Generate and update this file by running `sitecore-ai-development-kit/skills/sitecore-project-analysis/SKILL.md`. Do not invent values — mark unknown fields `UNVERIFIED`.

---

## Project Profile

- **Project Name:** `<project-name>`
- **Sitecore Platform:** `<XM Cloud | Verified Platform>`
- **Sitecore Version / Image Tag:** `<e.g., XM Cloud SaaS + 1-ltsc2019>`
- **Topology:** `<SaaS CM + Experience Edge | Docker Local Dev>`
- **Application Stack / SDKs:** `<e.g., TypeScript / Node.js / .NET 4.8 CM extensions>`
- **Serialization Tool:** `<Sitecore CLI (sitecore.json)>`
- **Deployment Mechanism:** `<xmcloud.build.json / XM Cloud Deploy / CI workflow>`

---

## Key Repository Paths

- **Solution / Platform Backend:** `<e.g., src/platform/Platform.csproj>`
- **Application Root:** `<e.g., src/app/>`
- **Serialized Items:** `<e.g., src/items/, src/*.module.json>`
- **Sitecore Config Patches:** `<e.g., src/platform/App_Config/Include/>`
- **Docker / Local Env:** `<e.g., docker-compose.yml, init.ps1, up.ps1>`

---

## Verified Commands

- **Install Dependencies:** `<e.g., npm ci>`
- **Build Application:** `<e.g., npm run build>`
- **Build Backend (.NET):** `<e.g., dotnet build / msbuild>`
- **Lint & Typecheck:** `<e.g., npm run lint && npx tsc --noEmit>`
- **Unit / Integration Tests:** `<e.g., npm test>`
- **Serialization Validate / Pull / Push:** `<e.g., dotnet sitecore ser validate / pull / push>`

---

## Active Integrations & MCP Notes

- **Connected MCP Server:** `<Configured / Not Configured — e.g., Authoring & Management API>`
- **Project-Specific Conventions:**
  - `<Template naming, serialization scope rules, branching conventions>`
  - `<Any folders or files agents must never modify>`

---

## Skill Loading Map

Load skills on demand from `sitecore-ai-development-kit/skills/`:

- Always start unfamiliar tasks with `sitecore-project-analysis`.
- Platform skill: `sitecore-xm-cloud-development`.
- Core skills as needed: `sitecore-content-modeling`, `sitecore-mcp`, `sitecore-serialization`, `sitecore-testing`, `sitecore-code-review`, `sitecore-deployment`.


---

## Filled Example (For Reference — Do Not Copy Into Live Project `AGENTS.md`)

````markdown
# Project AGENTS.md

> **Common Kit Reference:** Always follow the shared engineering rules, credential hygiene, and approval gates defined in `sitecore-ai-development-kit/AGENTS.md`.

## Project Profile

- **Project Name:** `BrandSite (Greenfield)`
- **Sitecore Platform:** `XM Cloud`
- **Sitecore Version / Image Tag:** `XM Cloud SaaS (local Docker starter: 1-ltsc2019)`
- **Topology:** `SaaS CM + Experience Edge (fresh repository)`
- **Application Stack / SDKs:** `TypeScript / Node.js 20 + .NET Framework 4.8 CM baseline`
- **Serialization Tool:** `Sitecore CLI (sitecore.json)`
- **Deployment Mechanism:** `xmcloud.build.json / XM Cloud Deploy`

## Key Repository Paths

- **Solution / Platform Backend:** `src/platform/Platform.csproj`
- **Application Root:** `src/app/`
- **Serialized Items:** `src/items/`, `src/Foundation.module.json`, `src/Project.module.json`
- **Sitecore Config Patches:** `src/platform/App_Config/Include/` (none added initially)
- **Docker / Local Env:** `docker-compose.yml`, `.env.example`

## Verified Commands

- **Install Dependencies:** `cd src/app && npm ci`
- **Build Application:** `cd src/app && npm run build`
- **Build Backend (.NET):** `dotnet build BrandSite.sln -c Release`
- **Lint & Typecheck:** `cd src/app && npm run lint && npx tsc --noEmit`
- **Unit / Integration Tests:** `cd src/app && npm test`
- **Serialization Validate / Pull / Push:** `dotnet sitecore ser validate` / `pull` / `push`

## Active Integrations & MCP Notes

- **Connected MCP Server:** `Configured (Authoring & Management API via OAuth for initial CM inspection)`
- **Project-Specific Conventions:**
  - `All templates under /sitecore/templates/Foundation/BrandSite and /Project/BrandSite use interface composition.`
  - `Never commit .env secrets, .sitecore/user.json, or populated MCP credentials.`

## Skill Loading Map

- Always start unfamiliar tasks with `sitecore-project-analysis`.
- Platform skill: `sitecore-xm-cloud-development`.
- Core skills as needed: `sitecore-content-modeling`, `sitecore-mcp`, `sitecore-serialization`, `sitecore-testing`, `sitecore-code-review`, `sitecore-deployment`.
````
