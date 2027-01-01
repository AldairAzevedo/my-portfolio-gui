---
id: "12"
title: "Internationalization Standards"
description: "Supported locales, key parity, namespace names, and regional formatting."
trigger: glob
globs: "messages/**, src/**"
applies_to:
  - planner
  - executor
  - auditor
---

# 12. Internationalization Standards

## 1. Purpose

Offer the same experience in the 3 locales, without hardcoded texts or missing keys.

## 2. Scope

- **Paths:** catalogs, locale configuration, and any code with visible text.
- **Roles:** `planner`, `executor`, and `auditor`.
- **Out of scope:** internal documentation, which follows Rule 00.

## 3. Normative Guidelines

### 3.1 Locales

| Code              | Catalog               |
| :---------------- | :-------------------- |
| `pt-BR`           | `messages/pt-BR.json` |
| `en-US` (default) | `messages/en-US.json` |
| `es-ES`           | `messages/es-ES.json` |

The official list is in `src/shared/i18n/routing.ts`.

### 3.2 Parity

The 3 catalogs have exactly the same keys. The governance checker verifies it, TypeScript refuses a key that does not exist, and a unit test looks for empty texts and different variables. A new key enters all of them in the same commit.

### 3.3 Keys

- Keys are descriptive and in `camelCase`, grouped by feature, such as `signIn.submit`. Numbered keys, such as `title1`, are prohibited.
- Plurals and variables use the ICU syntax. Building sentences by concatenation is prohibited.

### 3.4 Texts

- No visible text, `aria-label`, `alt`, or metadata is hardcoded.
- A translation not reviewed by someone fluent in the language is recorded as pending in the specification.

### 3.5 Formatting

Dates, numbers, and currencies use the active locale. Dates travel in ISO 8601.

## 4. Positive Examples (Good) vs Anti-patterns (Bad)

- **✅ Good:** `t("projects.count", { count })`, with the plural in the catalog.
- **🚫 Bad:** `"Total: " + count + " projects"`.

## 5. Auditor Checklist

- [ ] The 3 catalogs have the same keys.
- [ ] There is no hardcoded visible text in new code.
- [ ] Plurals and variables use ICU.
- [ ] Unreviewed translations are recorded.

## 6. Cross-References

- [`04_component_form_blueprint.md`](./04_component_form_blueprint.md)
- [`07_api_contract_consumption.md`](./07_api_contract_consumption.md)
- [`10_performance_seo_accessibility.md`](./10_performance_seo_accessibility.md)
