# Project AGENTS.md

> **Common Kit Reference:** Always follow the shared engineering rules, credential hygiene, and approval gates defined in `sitecore-ai-development-kit/AGENTS.md`.
>
> Generated from `sitecore-ai-development-kit/templates/project-agents-template.md` via `sitecore-ai-development-kit/skills/sitecore-project-analysis/SKILL.md`. Unknown or unexecuted items are marked `UNVERIFIED`.

---

## Project Profile

- **Project Name:** `XmCloudSXAStarter / SitecoreXMC`
- **Sitecore Platform:** `Sitecore XM Cloud`
- **Sitecore Version / Image Tag:** `XM Cloud SaaS + local Docker tag 1-ltsc2019` (`Packages.props`: `Sitecore.XmCloud.*` `1.*`, `Sitecore.Assemblies.SitecoreHeadlessServicesServer` `19.*`)
- **Topology:** `SaaS CM + Experience Edge (with optional Windows Docker local dev via docker-compose.yml)`
- **Application Stack / SDKs:** `Next.js ^14.1.0, React ^18.2.0, TypeScript ~4.9.4, @sitecore-jss/sitecore-jss-nextjs ~22.0.0 (Node 20.10.0 configured in xmcloud.build.json/.env) + .NET Framework 4.8 CM extensions (src/platform/Platform.csproj)`
- **Serialization Tool:** `Sitecore CLI 5.2.113 (.config/dotnet-tools.json, sitecore.json)`
- **Deployment Mechanism:** `xmcloud.build.json` (`xmcloudpreview` rendering host at `./src/sxastarter`, `Sitecore.DevEx.Extensibility.XMCloud@1.1.73`; no CI/CD workflow files present)

---

## Key Repository Paths

- **Solution / Platform Backend:** `XmCloudSXAStarter.sln`, `src/platform/Platform.csproj`
- **Application Root:** `src/sxastarter/` (`src/pages/`, `src/components/`, `src/lib/`, `scripts/`)
- **Serialized Items:** `src/items/`, `src/SitecoreXCM.module.json`, `src/renderinghost.module.json`
- **Sitecore Config Patches:** `src/platform/App_Config/Include/Foundation/Foundation.Sync.config`
- **Docker / Local Env:** `docker-compose.yml`, `docker-compose.override.yml`, `init.ps1`, `up.ps1`, `down.ps1`

---

## Verified Commands

- **Install Dependencies:** `npm --prefix src/sxastarter ci` (verified: exited `0`)
- **Build Application:** `cd src/sxastarter && npm run build` (`bootstrap` verified exit `0`; `next:build` currently fails on pre-existing `src/components/BlogsListsss.tsx:10` `Cannot find name 'Field'`)
- **Build Backend (.NET):** `dotnet build XmCloudSXAStarter.sln` / MSBuild (`Platform.csproj` targets `v4.8`; `UNVERIFIED`)
- **Lint & Typecheck:** `cd src/sxastarter && npm run lint` (targeted SEO files pass `0`; full-repo lint has pre-existing formatting/`any` errors) and `npx tsc --noEmit` (`0` errors in SEO files; 3 pre-existing errors in `BlogsListsss.tsx`, `engageClient.ts`, `_app.tsx`)
- **Unit / Integration Tests:** `npm --prefix src/sxastarter test` (`6/6` unit tests in `src/lib/seo/seo-metadata.test.ts` pass via `ts-node` + `node:test`)
- **Serialization Validate / Pull / Push:** `$env:DOTNET_ROLL_FORWARD='Major'; dotnet sitecore ser validate` (verified exit `0` with .NET 8/9/10 runtime roll-forward); `pull` / `push` (`UNVERIFIED` — requires explicit approval before `push`)

---

## Active Integrations & MCP Notes

- **Connected MCP Server:** `Configured (@antonytm/mcp-sitecore-server 2.0.5)` — `config` and `authoring-list-sites` succeeded (read-only). Connected CM currently hosts `SourcevedXMC`, `tilak-xm-site`, `jayesh-xmc`, `MayankXMCDemo`, `DemoXmc`, `sitecoreai-demo`; `/sitecore/templates/Project/SitecoreXMC` does not exist on the connected CM (`null`).
- **Project-Specific Conventions:**
  - Serialized project templates reside under `/sitecore/templates/Project/SitecoreXMC` (`src/items/templatesProject/SitecoreXMC`) and site items under `/sitecore/content/SitecoreXMC/SitecoreXMC` (`src/items/site/SitecoreXMC`), managed via `src/SitecoreXCM.module.json`.
  - `src/sxastarter` enforces ESLint (`@typescript-eslint/no-explicit-any: error`, `@typescript-eslint/no-unused-vars: error`) and Prettier (`singleQuote: true`, `endOfLine: crlf`, `printWidth: 100`).
  - Never modify files inside `sitecore-ai-development-kit/`; never expose or commit `.env`, `.sitecore/user.json`, or MCP credentials; never run live Sitecore CM writes, `ser push`, or publishes without explicit user approval.

---

## Skill Loading Map

Load skills on demand from `sitecore-ai-development-kit/skills/`:

- Always start unfamiliar tasks with `sitecore-project-analysis`.
- Platform skill: `sitecore-xm-cloud-development`.
- Core skills as needed: `sitecore-content-modeling`, `sitecore-mcp`, `sitecore-serialization`, `sitecore-testing`, `sitecore-code-review`, `sitecore-deployment`.
