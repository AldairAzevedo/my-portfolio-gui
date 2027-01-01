---
id: "10"
title: "Performance, SEO, and Accessibility"
description: "Server rendering, loading targets, metadata, and WCAG 2.2 AA."
trigger: glob
globs: "src/app/**, src/features/**, src/shared/**, public/**, next.config.ts"
applies_to:
  - planner
  - executor
  - auditor
---

# 10. Performance, SEO, and Accessibility

## 1. Purpose

Ensure that the portfolio loads fast, is found by search engines, and can be used by everyone.

## 2. Scope

- **Paths:** routes, screens, components, themes, and public files.
- **Roles:** `planner`, `executor`, and `auditor`.
- **Out of scope:** internal performance of the other microservices.

## 3. Normative Guidelines

### 3.1 Rendering

- Public pages MUST deliver the main content in the server HTML.
- `"use client"` goes in the smallest component that needs interaction.
- `ssr: false` is prohibited in public pages.
- Public pages without personal data are static, in the 3 locales.

### 3.2 Targets

On public pages, in a mobile profile: LCP up to 2.5 s, INP up to 200 ms, and CLS up to 0.1. The plan states how to measure them.

### 3.3 Resources

- JavaScript on the network, compressed: up to 260 KB on the landing page and 325 KB on sign-in. `e2e/` checks it. The limit can only go down, unless the plan justifies it.
- Images use `next/image`, with dimensions and alternative text.
- Spreadsheets, charts, and other heavy libraries are loaded on demand, with `import()`.
- Fonts use `next/font`, which hosts them with the application.
- Large lists use pagination or virtualization.

### 3.4 SEO

Each public page has a title, description, canonical URL, `hreflang` for the 3 locales, and sharing data. `robots` and `sitemap` use the configured domain.

### 3.5 Accessibility

- Target: WCAG 2.2 level AA. `e2e/` checks every route with axe, in both schemes. axe does not replace the keyboard check.
- Every action works by keyboard, with visible focus.
- Fields have a label, and errors are announced.
- Color is not the only means of conveying a state.
- Animations respect `prefers-reduced-motion`.

## 4. Positive Examples (Good) vs Anti-patterns (Bad)

- **✅ Good:** only the button is a client component, and the page stays on the server.
- **🚫 Bad:** loading the theme with `ssr: false`, leaving the page empty until the JavaScript runs.

## 5. Auditor Checklist

- [ ] The main content appears in the HTML of public pages.
- [ ] Public pages have metadata in the 3 locales.
- [ ] The flow was checked by keyboard and in both themes.
- [ ] The JavaScript budget was not raised without a reason in the plan.
- [ ] The targets in section 3.2 were measured, or the lack of measurement was reported.

## 6. Cross-References

- [`04_component_form_blueprint.md`](./04_component_form_blueprint.md)
- [`06_client_security_shielding.md`](./06_client_security_shielding.md)
- [`12_i18n_internationalization_standards.md`](./12_i18n_internationalization_standards.md)
