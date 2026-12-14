---
name: sitecore-content-modeling
description: >-
  Design Sitecore data templates, interface templates, fields, Standard Values, and content
  relationships. Use when creating or refactoring Sitecore content schemas.
---

# Sitecore Content Modeling

## Purpose

Produce clean, maintainable, editor-friendly Sitecore template architectures that maximize reuse, preserve strict field semantics, and support clean serialization.

## When to Use

- Modeling new page types, data/settings templates, folder types, or taxonomy/lookup items.
- Reviewing existing templates for field duplication, naming consistency, or inheritance issues.

## Required Context

- Existing serialized templates and `*.module.json` scopes in the repository.
- Target site/tenant structure and any existing base templates.

## Relevant Sitecore Concepts

- **Interface / Base Templates:** Small, single-purpose templates (e.g., `_SeoMetadata`, `_Navigation`, `_Media`) composed via `__Base template` inheritance rather than deep multi-level hierarchies.
- **Data / Settings Templates vs. Page Templates:** Reusable structured data and site settings belong on dedicated templates stored under site `Data` or `Settings` folders, keeping page templates focused on page-level fields and metadata.
- **Field Sharing & Versioning:**
  - **Versioned (default):** Varies per language and per item version (body text, headings, localized images/links).
  - **Unversioned:** Shared across numbered versions within one language.
  - **Shared:** Identical across all languages and versions (e.g., technical flags, global IDs). Changing `Shared` later can cause data loss across languages.
- **Standard Values (`__Standard Values`):** Defines default field values, tokens (`$name`, `$date`, `$now`), default insert options (`__Masters`), and default workflow (`__Default workflow`).

## Step-by-Step Procedure

1. **Audit Existing Templates First:** Search serialized YAML (`src/items/` or equivalent) and/or query CM templates (`authoring-get-item-template`) to find existing base/interface templates and tenant conventions.
2. **Separate Structure from Content:** Determine whether the requirement needs a Page Template, a reusable Data Template, or a Settings/Taxonomy item.
3. **Define Interface Templates & Fields:**
   - Group related fields into cohesive template sections (avoid generic `Data` catch-all sections when domain sections improve author clarity).
   - Select exact Sitecore field types (`Single-Line Text`, `Multi-Line Text`, `Rich Text`, `Image`, `General Link`, `Droplink`, `Multilist`, `Treelist`, `Checkbox`, `Integer`, `Date` / `Datetime`).
   - Set **Display Name**, **Help Text** (Short/Long description), and **Source** queries on reference/media fields (`query:$site/...` or tenant media library root).
4. **Configure Standard Values:**
   - Assign sensible defaults, icons, and insert options (`__Masters`) on folder/page templates.
   - Avoid putting hardcoded instance-specific paths in field `Source` when `$site` or relative queries work across multi-site tenants.
5. **Verify Serialization & Consumer Mapping:** Align field names with code consumers and serialize under the repository's template module ([`sitecore-serialization`](../sitecore-serialization/SKILL.md)).

## Implementation Guidelines

- Check existing base templates in the target instance before building redundant custom interface templates.
- Confirm whether typed code generation or data mappers depend on template/field naming conventions.
- Never rename or change the field type / `Shared` flag of an existing populated field without planning content migration.

## Best Practices

- Keep field names concise, consistent (`camelCase` or `PascalCase` matching repo convention), and unambiguous.
- Constrain `Multilist`/`Treelist`/`Droplink` `Source` properties using parameterized queries (`StartSearchLocation` / `DataSource=query:...`) so authors cannot pick arbitrary `/sitecore` root items.
- Use `General Link` instead of separate text + URL fields for links so authors can target internal items, external URLs, anchors, and media consistently.

## Common Mistakes

- Duplicating common fields directly on every template instead of composing shared interface templates.
- Leaving reference field `Source` empty, exposing the entire `/sitecore` tree to authors.
- Marking localized text/images as `Shared`, overwriting translations across languages.
- Forgetting `__Standard Values` or insert options, forcing authors to use "Insert from Template".

## Security Considerations

- Restrict access to system/settings templates using standard Sitecore item permissions rather than hiding fields only in application code.
- Sanitize or safely handle `Rich Text` and external `General Link` targets when consumed.

## Validation Checklist

- [ ] Existing templates checked for reuse before creating new templates.
- [ ] Field types, `Shared`/`Unversioned` flags, and `Source` queries explicitly defined.
- [ ] `__Standard Values` configured (icon, defaults, insert options where applicable).
- [ ] Field names match consumer expectations and serialization module rules.

## Expected Output

A documented Content Model table (template path, inheritance, sections, fields, Standard Values, insert options, and serialization path) ready for approval and serialization.
