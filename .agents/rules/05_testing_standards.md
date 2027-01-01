---
id: "05"
title: "Testing Standards"
description: "Test types, priorities, isolation, and coverage of the GUI."
trigger: glob
globs: "src/**, e2e/**, vitest.config.ts, playwright.config.ts"
applies_to:
  - planner
  - executor
  - auditor
---

# 05. Testing Standards

## 1. Purpose

Make it safe to evolve the GUI by testing the behavior the user perceives.

## 2. Scope

- **Paths:** code in `src/**` and `scripts/**`, end-to-end tests in `e2e/**`, and the configuration of Vitest and Playwright.
- **Roles:** `planner`, `executor`, and `auditor`.
- **Out of scope:** tests of the other microservices.

## 3. Normative Guidelines

### 3.1 What to test

| Target                                       | Type                | Mandatory |
| :------------------------------------------- | :------------------ | :-------- |
| Pure functions, schemas, and rules           | Unit                | Yes       |
| Gateways and server actions                  | Unit                | Yes       |
| Redirection and access in `src/proxy.ts`     | Unit                | Yes       |
| Components with interaction                  | Testing Library     | Yes       |
| Routes, with the real texts                  | Testing Library     | Yes       |
| Main flows, routes, and downloads            | Playwright          | Yes       |
| Accessibility of each route, in both schemes | Playwright with axe | Yes       |
| Purely visual components                     | Testing Library     | Yes       |

Tests are mandatory even when the Spec-Kit template describes them as optional. `tasks.md` MUST contain the test tasks.

### 3.2 How to test

- Unit tests live next to the code, as `<name>.test.ts(x)`, or `.test.mjs` in `scripts/`. The routes of one folder share a file. End-to-end tests live in `e2e/` and run against the production build, on desktop and mobile.
- Components are rendered with `renderWithProviders`, from `src/test/render.tsx`, with the real catalogs.
- Find elements by role, label, or text. `data-testid` is the last resort.
- Network, clock, and browser storage are simulated. No test accesses a real service: end-to-end tests use the sample account.
- Options that protect something have an assertion of their own: `HttpOnly`, `Secure`, time limits, and `no-store`. If removing the line does not break a test, the test is missing.
- A bug fix starts with a failing test.

### 3.3 Coverage

- Coverage MUST be 100% of lines, functions, statements, and branches, in `src/` and `scripts/`. `vitest.config.ts` has the limit, and CI fails below it.
- Only `src/test/` and the `.d.ts` files are outside it: helpers of the tests, and types. Excluding code of the application to reach the limit is PROHIBITED, and so are comments that hide a line from the coverage.
- A branch that no test can reach is removed from the code.
- Coverage shows what was run, and not what was checked. Each test has an assertion that fails when the behavior changes.

## 4. Positive Examples (Good) vs Anti-patterns (Bad)

- **✅ Good:** perceived behavior.

```ts
await user.click(screen.getByRole("button", { name: "Send" }));
expect(await screen.findByText("Message sent")).toBeInTheDocument();
```

- **🚫 Bad:** internal detail.

```ts
expect(container.querySelector(".MuiAlert-root")).not.toBeNull();
```

## 5. Auditor Checklist

- [ ] New rules, hooks, and interactions have tests.
- [ ] Coverage is 100%, without new exclusions.
- [ ] Removing a security option breaks a test.
- [ ] New routes are in the accessibility test.
- [ ] No test depends on the real network or the current time.
- [ ] Each bug fix has a test that reproduces it.

## 6. Cross-References

- [`01_frontend_architecture.md`](./01_frontend_architecture.md)
- [`02_quality_security.md`](./02_quality_security.md)
