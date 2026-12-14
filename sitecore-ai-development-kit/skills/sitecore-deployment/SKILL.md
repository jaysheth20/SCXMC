---
name: sitecore-deployment
description: >-
  Validate builds, CI/CD pipelines, environment variables, serialization packaging,
  release smoke checks, and rollback plans for Sitecore XM Cloud.
  Use when preparing or troubleshooting deployments.
---

# Sitecore Deployment

## Purpose

Ensure Sitecore XM Cloud code, configuration, and serialized content deploy reproducibly with validated builds, verified environment configuration, post-deploy checks, and actionable rollback plans.

## When to Use

- Preparing a release, reviewing CI/CD changes, or troubleshooting build/deployment failures.
- Validating Docker local environment startup or environment variable completeness.

## Required Context

- Deployment configuration (`xmcloud.build.json`, `sitecore.json`, `docker-compose*.yml`, CI workflows).

## Relevant Sitecore Concepts

- **XM Cloud Build Pipeline (`xmcloud.build.json`):**
  - Builds `src/platform` CM solution + deploys serialized items (`sitecore.json` modules) + builds/deploys configured application hosts + executes `postActions` (`warmUpCm`, `populateSchema`, `reindex`).
  - Publishing to Experience Edge happens separately or via configured publish step—verify whether new templates/items must be published before delivery consumers depend on them.

## Step-by-Step Procedure

1. **Run Local Build & Serialization Pre-Checks:**
   - Application: `npm ci` / `npm run lint` / `npm run build` (using verified project scripts).
   - Backend (if present): `dotnet build` / `msbuild` (Release configuration).
   - Serialization: `dotnet sitecore ser validate` (confirm valid YAML and safe `allowedPushOperations`).
2. **Verify Environment Variables (Keys Only):**
   - Check that all required keys are documented in `.env.example` / deployment settings without printing secret values.
3. **Validate Deployment Config:**
   - **XM Cloud:** Check `xmcloud.build.json` `nodeVersion`, `path`, `buildCommand`, `runCommand`, and `postActions`.
   - **CI/CD & Local Docker:** Check workflow triggers, build artifacts, and environment variable mappings (no hardcoded credentials).
4. **Define Post-Deploy Validation Checklist:**
   - Verify CM `/sitecore` health/warm-up, serialization sync status, index health (if schema changed), publishing status, and application health.
5. **Document Rollback Plan & Request Approval:**
   - Define exact code rollback (re-deploy previous artifact/commit) and content/serialization rollback (re-push prior serialized baseline or restore snapshot).
   - **Never** execute `dotnet sitecore cloud deployment create`, `ser push`, `publish`, or destructive `clean.ps1` without explicit user approval.

## Implementation Guidelines

- Never store deployment secrets, PATs, or client secrets in `xmcloud.build.json`, `*.pubxml`, or CI YAML—use CI secret stores / environment variables.
- Keep `nodeVersion` aligned across `xmcloud.build.json`, `.nvmrc`/`.env`, and `package.json` `engines`.

## Best Practices

- Run production build (`npm run build`) and `dotnet sitecore ser validate` in CI PR checks before deploying to XM Cloud so issues fail fast.
- Always test serialization rules (`CreateOnly` on content vs `CreateUpdateAndDelete` on schema) before merging.

## Common Mistakes

- Deploying new template/code changes without verifying serialization module inclusion—leaving target CM missing required items.
- Pushing `CreateUpdateAndDelete` over `/Home` or `/Data`, erasing author edits during deployment.
- Mixing legacy CD-server deployment assumptions into an XM Cloud pipeline.

## Security Considerations

- Restrict deployment service principals / XM Cloud automation clients to least-privilege environment scopes and protect production deployment approvals in CI/CD.

## Validation Checklist

- [ ] Application and backend builds succeed cleanly after final edits.
- [ ] Serialization validation passes with safe push rules.
- [ ] Required environment variable keys documented (zero secrets exposed).
- [ ] Post-deploy smoke tests and rollback steps documented.
- [ ] Explicit approval obtained before triggering any live deployment or publish.

## Expected Output

Release readiness summary containing build validation output, environment key checklist, smoke verification steps, and rollback procedure.
