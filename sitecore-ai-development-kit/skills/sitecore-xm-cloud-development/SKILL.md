---
name: sitecore-xm-cloud-development
description: >-
  Guide architecture, local container development, Experience Edge delivery, and SaaS CM
  workflows specifically for Sitecore XM Cloud (SitecoreAI). Use when working in a verified
  XM Cloud repository.
---

# Sitecore XM Cloud Development

## Purpose

Provide accurate, XM Cloud-specific engineering practices covering SaaS Content Management, Experience Edge delivery, local XM Cloud Docker containers, and platform extensions.

## When to Use

- The repository targets **Sitecore XM Cloud (SitecoreAI)** (confirmed via `xmcloud.build.json`, `Sitecore.XmCloud.*` packages, or `sitecore-xmcloud-cm` containers).
- Designing or implementing features across CM authoring, Experience Edge delivery, or XM Cloud local development.

## Required Context

- Output from [`sitecore-project-analysis`](../sitecore-project-analysis/SKILL.md) confirming XM Cloud version and SDKs.
- Presence of `xmcloud.build.json`, `sitecore.json`, and environment configuration.

## Relevant Sitecore Concepts

- **SaaS CM + Experience Edge Split:** Authoring happens on the managed CM instance (`master` database). Published content is delivered globally via **Experience Edge** (read-only delivery layer authenticated by `SITECORE_EDGE_CONTEXT_ID` or Edge token/API key) — there is no traditional Content Delivery server role to patch.
- **Platform Extensions (`src/platform`):** Deployed onto the XM Cloud CM container via `xmcloud.build.json`; keep custom `.NET` code minimal and upgrade-safe.
- **Sitecore CLI & Cloud Tooling:** Manages serialization (`ser validate/pull/push`), indexing, and XM Cloud deployments (`dotnet sitecore cloud`).

## Step-by-Step Procedure

1. **Verify XM Cloud Configuration:** Inspect `xmcloud.build.json` (`nodeVersion`, `buildCommand`, `runCommand`, `postActions`) and `sitecore.json` (`Sitecore.DevEx.Extensibility.XMCloud` plugin).
2. **Choose the Correct Content Surface:**
   - **Runtime visitor delivery:** Experience Edge (`SITECORE_EDGE_CONTEXT_ID` or Edge endpoint).
   - **Local CM / Preview:** CM endpoint with environment API key.
   - **Automated CM operations:** Authoring & Management API via Sitecore Cloud OAuth ([`sitecore-mcp`](../sitecore-mcp/SKILL.md)).
3. **Model & Serialize Items:** Place tenant/site items in `*.module.json` ([`sitecore-serialization`](../sitecore-serialization/SKILL.md)) and verify `allowedPushOperations` (`CreateOnly` vs `CreateAndUpdate` vs `CreateUpdateAndDelete`) so deployments do not overwrite authored content.
4. **Validate Platform Patches (if any):** Keep `App_Config/Include/` patches strictly CM-compatible and test locally in Docker (`up.ps1` / `docker compose`) before cloud deployment.

## Implementation Guidelines

- Treat `CreateOnly` serialization rules carefully for `/Home`, `/Data`, and `/Dictionary` so XM Cloud Deploy post-actions do not wipe production editor changes.
- Keep `xmcloud.build.json` `nodeVersion` synchronized with the application's `package.json` / `.nvmrc`.
- Never disable TLS certificate verification for local Docker self-signed CAs; configure `NODE_EXTRA_CA_CERTS`.

## Best Practices

- Keep CM customizations (`src/platform`) minimal; avoid synchronous heavy work in CM publish/save pipelines.
- Use `dotnet sitecore cloud` CLI commands (with user approval for mutations/deployments) rather than ad-hoc scripts.

## Common Mistakes

- Expecting SPE Remoting or SSC Item Service to work out-of-the-box on XM Cloud SaaS CM (federated Sitecore Cloud auth intercepts basic calls unless explicitly patched and authorized).
- Setting serialization `allowedPushOperations` to `CreateUpdateAndDelete` on author-managed content trees (`/sitecore/content/.../Home`), causing deployments to overwrite authored pages.
- Treating Experience Edge as having immediate access to unpublished `master` changes (Edge reflects published snapshots only).

## Security Considerations

- Store editing secrets, `SITECORE_EDGE_CONTEXT_ID`, and XM Cloud Deploy client credentials outside source control.
- Scope XM Cloud automation client credentials (`xmcloud.cm:admin`) per environment and rotate periodically (follow `AGENTS.md` credential rules).

## Validation Checklist

- [ ] `xmcloud.build.json` paths and `nodeVersion` match the application configuration.
- [ ] Content/author-owned item trees use safe serialization push rules (`CreateOnly` or `Ignored` where appropriate).
- [ ] Preview and Experience Edge delivery paths are cleanly separated.
- [ ] No secrets hardcoded or TLS verification bypassed.

## Expected Output

XM Cloud-aligned architecture or implementation notes verifying CM, Experience Edge, serialization rules, and deployment configuration.
