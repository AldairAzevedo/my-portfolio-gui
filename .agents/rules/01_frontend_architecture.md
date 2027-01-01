---
id: "01"
title: "Frontend Architecture"
description: "GUI layers, feature boundaries, dependency direction, and the responsibility of each folder in src."
trigger: glob
globs: "src/**"
applies_to:
  - planner
  - executor
  - auditor
---

# 01. Frontend Architecture

## 1. Purpose

Organize the code by business feature, with rules and integrations separate from components, so that each part can be found, tested, replaced, and removed without touching the others.

## 2. Scope

- **Paths:** `src/**`.
- **Roles:** `planner`, `executor`, and `auditor`.
- **Out of scope:** appearance and composition of components, covered by Rule 04.

## 3. Normative Guidelines

### 3.1 Layers

```text
app/ (routes) -> features/ (business) -> shared/ (foundation)
```

| Folder                       | Responsibility                                     | Must not                   |
| :--------------------------- | :------------------------------------------------- | :------------------------- |
| `src/app/`                   | Routes, layouts, metadata, composition of features | Contain business rules     |
| `src/features/<name>/`       | One business subject, from the rule to the screen  | Import another feature     |
| `src/features/*/components/` | Interface of the feature                           | Call `fetch`               |
| `src/features/*/model/`      | Types, schemas, and pure rules                     | Import React or Next.js    |
| `src/features/*/gateways/`   | Access to other services, behind an interface      | Be imported by a component |
| `src/shared/`                | Configuration, locales, theme, and reusable parts  | Know features or routes    |
| `src/proxy.ts`               | Locale and session redirects                       | Decide authorization       |

### 3.2 Dependency direction

- Dependencies only go to the right in the diagram. ESLint enforces it in `eslint.config.ts`, with the limits on components, `model/`, and `gateways/`. It resolves each import to its file, so a relative path does not get around it.
- A feature exposes only the files at its root: `index.ts` for components, `server.ts` for code that runs only on the server, and `session.ts` in `auth`, for the proxy. Its folders are private.
- A component that brings a heavy library has an entry of its own, such as `table.ts` in `services`. In `index.ts`, every page that imports the feature would download it.
- When two features need each other, the route composes them or the common part moves to `src/shared/`.
- Something enters `src/shared/` when it does not depend on a business subject. Being used once is not an impediment, but being generic "for the future" is not a reason.
- Between layers, imports use the `@/` alias. Inside a feature, they are relative.

### 3.3 Replaceable libraries

- A library with its own vocabulary stays behind one module, such as the table in `src/shared/ui/data-table.tsx` and the spreadsheet in `src/shared/lib/spreadsheet.ts`. Changing it must not change the screens. ESLint refuses the import of the table and the spreadsheet anywhere else.
- External services are accessed through a gateway: an interface, an HTTP implementation, and a sample implementation.

### 3.4 Reusable template

Brand, colors, menu, locales, and URLs are configuration. None of them may be hardcoded inside a component.

### 3.5 Size and cohesion

A module with more than one responsibility MUST be split. Above 300 lines, the plan has to justify the size.

### 3.6 Names

| What                                  | Pattern                          | Example                      |
| :------------------------------------ | :------------------------------- | :--------------------------- |
| Files and folders of code             | `kebab-case`                     | `sign-in-form.tsx`           |
| Components and types                  | `PascalCase`                     | `SignInForm`                 |
| Functions and variables               | `camelCase`, functions with verb | `getSessionExpiration`       |
| Fixed values of a module              | `UPPER_SNAKE_CASE`               | `SESSION_COOKIE`             |
| Unit test                             | Name of the tested file          | `sign-in-form.test.tsx`      |
| Rules and documents                   | `snake_case`                     | `core_concepts.md`           |
| Files read by a tool, such as Next.js | Name that the tool requires      | `not-found.tsx`, `AGENTS.md` |

## 4. Positive Examples (Good) vs Anti-patterns (Bad)

- **✅ Good:** the route composes, and the feature delivers ready data.

```tsx
import { services } from "@/features/services";
import { ServicesTable } from "@/features/services/table";

export default function ServicesPage() {
  return <ServicesTable services={services} />;
}
```

- **🚫 Bad:** the component knows the endpoint and the internals of another feature.

```tsx
import { SESSION_COOKIE } from "@/features/auth/session";

export const ServicesTable = () => {
  useEffect(() => {
    void fetch("/services").then(showServices);
  }, []);
};
```

## 5. Auditor Checklist

- [ ] `yarn lint` confirms the direction of the dependencies.
- [ ] No component calls `fetch` or a gateway directly.
- [ ] New libraries with their own vocabulary stay behind one module.
- [ ] New business rules are pure functions with tests.
- [ ] Names follow section 3.6, and heavy components have their own entry.
- [ ] Brand, menu, and URLs are not hardcoded in components.

## 6. Cross-References

- [`04_component_form_blueprint.md`](./04_component_form_blueprint.md)
- [`05_testing_standards.md`](./05_testing_standards.md)
- [`07_api_contract_consumption.md`](./07_api_contract_consumption.md)
