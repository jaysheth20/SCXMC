---
name: sitecore-serialization
description: >-
  Manage Sitecore Content Serialization (Sitecore CLI sitecore.json and *.module.json),
  include rules, push operations, source control hygiene, and environment-safe item sync.
  Use when serializing templates, sites, or configuration items.
---

# Sitecore Serialization

## Purpose

Keep Sitecore templates, system items, and foundational content reliably version-controlled and synchronized across developer environments and CI/CD pipelines without overwriting authored content.

## When to Use

- Adding new templates, site definitions, or core/system items to source control.
- Modifying `sitecore.json` or `*.module.json` configurations.
- Reviewing serialization diffs before commits or deployments.

## Required Context

- Active serialization configuration verified by [`sitecore-project-analysis`](../sitecore-project-analysis/SKILL.md):
  - **Sitecore CLI (SCS):** `sitecore.json` + `*.module.json` + `.config/dotnet-tools.json`.

## Relevant Sitecore Concepts

- **Sitecore Content Serialization (SCS) Rules:**
  - `scope`: `SingleItem`, `ItemAndChildren`, `ItemAndDescendants`, `DescendantsOnly`, `Ignored`.
  - `allowedPushOperations`:
    - `CreateOnly`: Pushes item only if absent in target DB (protects author-edited content like `/Home`, `/Data`, `/Dictionary`).
    - `CreateAndUpdate`: Updates existing items and creates missing ones without deleting extra items in Sitecore.
    - `CreateUpdateAndDelete`: Full ownership — deletes items in Sitecore not present in YAML (safe for developer-owned `/templates`; dangerous for editorial content!).
- **Databases:** Default is `master`; `core` must be specified explicitly (`"database": "core"`) for Content Editor ribbons/buttons.
- **Path Length & Packing:** `defaultMaxRelativeItemPathLength` in `sitecore.json` prevents Windows path-length overflow; `dotnet sitecore ser pkg create` packages items for deployment (`xmcloud.build.json` / CI).

## Step-by-Step Procedure

1. **Inspect Existing Configuration:** Read `sitecore.json` and all `*.module.json` files to understand namespace ownership and exclusion rules.
2. **Verify Module Ownership:** Place new includes in the appropriate Helix/Foundation/Project module without overlapping paths across two modules (duplicate item ownership breaks SCS).
3. **Select Safe `scope` and `allowedPushOperations`:**
   - Developer-owned schema (`/templates`, system definitions) -> `ItemAndDescendants` + `CreateUpdateAndDelete` (or repo standard).
   - Editorial content roots (`Home`, `Data`, `Media`, `Dictionary`) -> `CreateOnly` or `Ignored`.
4. **Sync & Validate:**
   - Run read-only validation (`dotnet sitecore ser validate`) before pushing/committing.
   - Use `dotnet sitecore ser pull` after approved CM template/item edits; verify YAML diffs cleanly (`__Revision` / timestamps only when actually changed).
   - **Require explicit user approval** before running `dotnet sitecore ser push` or `ser pull --force`.
5. **Confirm Source Control Hygiene:** Never commit `.sitecore/user.json`, `.sitecore/package-cache/`, or `.scindex`.

## Implementation Guidelines

- Keep `*.module.json` schema URLs aligned with `.sitecore/schemas/` or official SCS schema version.
- Never hand-edit serialized YAML GUIDs unless fixing an explicit merge conflict and immediately validating with `dotnet sitecore ser validate`.

## Best Practices

- Run `dotnet sitecore ser validate` in CI to catch duplicate paths, invalid YAML, or orphaned references before merge.
- Keep `Data` / sample content separate from developer-owned schema modules so production deployments never clobber author edits.

## Common Mistakes

- Including `/sitecore/content/<Site>/Home` with `CreateUpdateAndDelete`, wiping production pages on deployment.
- Including overlapping paths in two different `*.module.json` files.
- Committing `.sitecore/user.json` containing OAuth tokens.

## Security Considerations

- Ensure `.gitignore` excludes `.sitecore/user.json`, `*.itempackage`, and `.scindex`.
- Do not serialize user accounts or password hashes into shared modules unless explicitly required and reviewed.

## Validation Checklist

- [ ] No overlapping include paths across `*.module.json` files.
- [ ] Editorial trees protected with `CreateOnly` or `Ignored`.
- [ ] `dotnet sitecore ser validate` passes (when CLI is available).
- [ ] `.sitecore/user.json` remains untracked/ignored.

## Expected Output

Updated module/serialization configuration, verified YAML diffs, and validation results without accidental content-overwrite risk.
