---
id: "04"
title: "Component and Form Blueprint"
description: "Structure of screens, components, interface states, forms, and theme."
trigger: glob
globs: "src/app/**, src/features/**, src/shared/ui/**, src/shared/theme/**"
applies_to:
  - planner
  - executor
  - auditor
---

# 04. Component and Form Blueprint

## 1. Purpose

Standardize the creation of screens and components, so that new areas are predictable and reusable.

## 2. Scope

- **Paths:** routes, feature components, shared interface, and theme in `src/`.
- **Roles:** `planner`, `executor`, and `auditor`.
- **Out of scope:** layer rules, covered by Rule 01.

## 3. Normative Guidelines

### 3.1 Sequence for a screen

1. Feature in `src/features/<name>/`, with `model/`, `components/`, and `index.ts`. Create only the folders that have a use.
2. Route in `src/app/[locale]/(public|private)/<route>/page.tsx`, which only composes features and defines metadata with `createMetadata`.
3. Address in `src/shared/config/routes.ts` and, if it requires a session, in `PRIVATE_ROUTES`.
4. Entry in `src/features/shell/navigation.ts`, if the screen appears in the menu.
5. Texts in the 3 catalogs in `messages/`.
6. Unit tests next to the code, and the path in `e2e/` when it is a main flow.

### 3.2 Mandatory states

Every screen with data MUST handle loading, empty, error, and success.

### 3.3 Forms

- React Hook Form with a Zod schema in `model/`. The server action validates again with the same schema.
- Schema messages are translation keys.
- Submission shows progress and stays disabled while the request is in progress.
- An error says what happened and what to do, above the fields or next to the field.

### 3.4 Components

- They receive data and actions through props and do not fetch business data.
- They are server components by default. `"use client"` goes only where there is interaction.
- They use semantic HTML elements.
- They import from the direct path, such as `@mui/material/Button`, to keep the build fast.

### 3.5 Theme

- There is one theme, in `src/shared/theme/`, with a light and a dark scheme delivered as CSS variables.
- Colors come from the palette. A hardcoded color outside `src/shared/theme/` is prohibited, except in the files that cannot read the theme: the icons, the manifest, and `global-error.tsx`.
- The palette and the component customizations have only what some screen uses. The meaning of each color is in `docs/design/brand_identity.md`.
- Every visual change MUST be checked in both schemes.

## 4. Positive Examples (Good) vs Anti-patterns (Bad)

- **✅ Good:** the color says what it means.

```tsx
<Chip color="secondary" label={t("status.inDevelopment")} />
```

- **🚫 Bad:** hardcoded color and text in the component.

```tsx
<Chip sx={{ backgroundColor: "#E3B04B" }} label="In development" />
```

## 5. Auditor Checklist

- [ ] The route only composes features and defines metadata.
- [ ] Loading, empty, error, and success were handled.
- [ ] Forms use a schema, validated again on the server.
- [ ] No color or component customization is left without a use.
- [ ] The change was checked in the light and dark schemes.

## 6. Cross-References

- [`01_frontend_architecture.md`](./01_frontend_architecture.md)
- [`10_performance_seo_accessibility.md`](./10_performance_seo_accessibility.md)
- [`12_i18n_internationalization_standards.md`](./12_i18n_internationalization_standards.md)
