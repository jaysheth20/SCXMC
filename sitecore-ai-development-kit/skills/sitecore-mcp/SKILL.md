---
name: sitecore-mcp
description: >-
  Configure, diagnose, and safely operate a Sitecore MCP server (such as
  @antonytm/mcp-sitecore-server) across XM Cloud Authoring & Management tools with strict
  read/write approval gates. Use when connecting or using Sitecore MCP tools.
---

# Sitecore MCP

## Purpose

Enable AI agents to configure, verify, and safely invoke Sitecore Model Context Protocol (MCP) tools without exposing credentials, breaking TLS, or performing unapproved Sitecore mutations.

## When to Use

- Configuring a Sitecore MCP server (`mcp_config.json`) for a repository or developer workstation.
- Discovering available Sitecore MCP tools and choosing the most efficient surface.
- Running read-only Sitecore inspection or user-approved authoring operations via MCP.

## Required Context

- Active MCP client configuration location (tool-dependent — see [`../../docs/compatibility.md`](../../docs/compatibility.md)).
- Target Sitecore environment (XM Cloud SaaS CM or local Docker dev).

## Relevant Sitecore Concepts

- **Primary XM Cloud MCP Surface (`@antonytm/mcp-sitecore-server` v2.x):**
  - **Authoring & Management API (`authoring-*`):** OAuth 2.0 bearer auth (`AUTHORING_CLIENT_ID` + `AUTHORING_CLIENT_SECRET`, or short-lived `AUTHORING_TOKEN`). Covers items, templates, media, sites, search, publishing, jobs, and indexing on XM Cloud.
  - **Tool Gating (`TOOL_PROFILE`):** On XM Cloud instances where legacy SPE Remoting and SSC Item Service are not enabled, setting `TOOL_PROFILE=no-spe,no-item-service` removes unavailable tool schemas from agent context.

## Step-by-Step Procedure

1. **Discover Configuration & Tools Safely:**
   - Call `config` first to inspect active endpoints and confirm whether secrets are populated (`***redacted***`) without printing secrets.
   - Check available MCP resources (`config://main`, `guide://tool-selection`, `guide://diagnose-connection`) when exposed.
2. **Verify Active Connection (Read-Only):**
   - Run `authoring-introspect-schema` and `authoring-list-sites` to confirm OAuth token minting and CM connectivity.
3. **Select the Cheapest Safe Tool:**
   - Prefer typed tools (`authoring-get-item`, `authoring-search`, `authoring-get-item-template`, `authoring-get-site`) over full-schema dumps or sequential item loops.
4. **Enforce Approval Before State Changes:**
   - Pause and request explicit user approval before calling any `create`, `update`, `delete`, `move`, `rename`, `upload`, `publish`, or `rebuild-indexes` mutation tool.
5. **Troubleshoot Connection Errors Systematically:**
   - `AUTH_NOT_AUTHENTICATED` (HTTP 200) or missing-token error on `authoring-*` -> missing/expired bearer token or wrong `AUTHORING_AUDIENCE` / `AUTHORING_CLIENT_*` credentials.
   - TLS trust failure against local Docker CM -> configure `NODE_EXTRA_CA_CERTS` for the local CA rather than disabling TLS verification.

## Implementation Guidelines

- Launch npm-distributed MCP servers via `npx` (e.g., `npx -y @antonytm/mcp-sitecore-server@<pinned-version>`) rather than developer-specific absolute paths (`C:\Users\<user>\...`).
- Do **not** add `NODE_TLS_REJECT_UNAUTHORIZED=0`; configure `NODE_EXTRA_CA_CERTS` for local self-signed Docker CAs.
- Never copy credentials into shared/committed repository files (`AGENTS.md`, `.agents/` tracked files).

## Best Practices

- Keep a project-level non-secret template or documented env variable list, and store actual credentials in local untracked MCP client config.
- Validate `authoring-list-sites` and `authoring-get-site` before writing items so paths and root IDs are exact.

## Common Mistakes

- Leaving `AUTHORING_CLIENT_ID` / `AUTHORING_CLIENT_SECRET` empty when connecting to XM Cloud without supplying `AUTHORING_TOKEN`.
- Leaving unavailable tool groups registered instead of trimming with `TOOL_PROFILE`.
- Committing populated `mcp_config.json` files to Git.

## Security Considerations

- Restrict `AUTHORING_CLIENT_ID` / `AUTHORING_CLIENT_SECRET` to dedicated environment-scoped automation clients; consider `TOOL_PROFILE=no-account-management` in shared setups, and follow the credential rules in `AGENTS.md`.

## Validation Checklist

- [ ] `config` confirms expected endpoints and redacted secrets.
- [ ] Read-only verification (`authoring-introspect-schema`, `authoring-list-sites`) succeeds.
- [ ] TLS verification remains enabled.
- [ ] No MCP credentials committed to Git; all writes gated by user approval.

## Expected Output

Verified MCP status matrix (connected surfaces, failing surfaces with root cause, and non-secret setup instructions).
