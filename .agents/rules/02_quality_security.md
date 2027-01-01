---
id: "02"
title: "Quality, Security, and Dependencies"
description: "Mandatory checks, complexity limits, and dependency policy."
trigger: always_on
globs: "**/*"
applies_to:
  - planner
  - executor
  - auditor
---

# 02. Quality, Security, and Dependencies

## 1. Purpose

Define what has to pass before a change is considered done, and prevent limits from being loosened to hide problems.

## 2. Scope

- **Paths:** the entire repository.
- **Roles:** `planner`, `executor`, and `auditor`.
- **Out of scope:** test strategy, covered by Rule 05.

## 3. Normative Guidelines

### 3.1 Quality gates

The executor MUST run the following in the Dev Container and report the real result:

```sh
yarn verify
yarn test:e2e
```

`yarn verify` runs, in this order: governance, types, lint, formatting, unused code, unit tests with coverage, and build. `yarn test:e2e` needs the build and, the first time in each container, `yarn playwright install --with-deps chromium`.

A command that could not be run MUST be reported as not run, with the reason.

**SonarQube** is the second opinion. `sonar-project.properties` has the configuration, the extension shows the problems in the editor, and CI runs the analysis when the `SONAR_TOKEN` secret exists. A change MUST NOT add bugs, vulnerabilities, or code smells. A false positive is marked in SonarQube, with the reason, and never in the code.

### 3.2 Protected configuration

Loosening TypeScript, ESLint, Prettier, Vitest, Playwright, Knip, SonarQube, the hooks, or the governance checker without explicit approval is PROHIBITED. Making them stricter also goes through a feature.

### 3.3 Code limits

ESLint checks the first four, and SonarQube checks the last three.

- Cyclomatic complexity of at most 10 per function.
- At most 3 parameters per function. Above that, use a named object.
- At most 300 lines per file.
- Nested ternaries and `any` are prohibited.
- Cognitive complexity of at most 15 per function.
- Regular expressions must not have ambiguous repetition, which allows ReDoS.
- Text repeated 3 or more times becomes a constant.

### 3.4 TypeScript

- `strict`, `noUncheckedIndexedAccess`, and `exactOptionalPropertyTypes` stay on. Types come from the source: infer them from schemas and constants instead of repeating them.
- Data from outside is `unknown` until a Zod schema validates it. `as` does not replace validation.
- ESLint refuses `any`, `!`, an `as` that narrows a type, `enum`, `==`, `||` in place of `??`, a `switch` that forgets a case, and every `@ts-` comment that turns the checker off. `as const` is allowed.
- Comments that turn ESLint off have no effect. An exception goes in `eslint.config.ts`, with the approval of the developer.

### 3.5 Dependencies

- The package manager is Yarn, in the version set by the `packageManager` field of `package.json`.
- A new dependency requires a justification in `plan.md`: need, native alternative, license, and maintenance.
- Before adopting one, check the date of the last release and the support for the current React, Next.js, and MUI.
- Deprecated APIs are not used. ESLint reports them with `no-deprecated`.
- Deprecated packages are replaced. `yarn npm audit --severity moderate` finds them and the vulnerabilities, and CI runs it.
- Unused dependencies MUST be removed. `yarn unused` finds them.
- Dependabot proposes updates every week. Minor and patch updates only need the gates, and a major one goes through a feature.
- TypeScript stays in 6.0 until `typescript-eslint` and `eslint-config-next` support version 7.
- Security fixes have priority and go through their own feature.
- Third-party code keeps its original license notice.

## 4. Positive Examples (Good) vs Anti-patterns (Bad)

- **✅ Good:** simple, readable conditions.

```ts
const getStatusColor = (status: Status) => {
  if (status === "up") return "success";
  if (status === "degraded") return "warning";
  return "error";
};
```

- **🚫 Bad:** nested ternary.

```ts
const color =
  status === "up" ? "success" : status === "degraded" ? "warning" : "error";
```

## 5. Auditor Checklist

- [ ] The commands in section 3.1 were run and the result was reported.
- [ ] No quality configuration was loosened.
- [ ] New functions respect the limits in section 3.3.
- [ ] New dependencies are justified in `plan.md`.

## 6. Cross-References

- [`00_general_rules.md`](./00_general_rules.md)
- [`05_testing_standards.md`](./05_testing_standards.md)
- [`06_client_security_shielding.md`](./06_client_security_shielding.md)
