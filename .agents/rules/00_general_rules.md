---
id: "00"
title: "General Guidelines"
description: "Cross-cutting principles that apply to every change in my-portfolio-gui."
trigger: always_on
globs: "**/*"
applies_to:
  - planner
  - executor
  - auditor
---

# 00. General Guidelines

## 1. Purpose

Gather what applies to every change, avoiding scope drift, improper content, and decisions made without the developer.

## 2. Scope

- **Paths:** the entire repository.
- **Roles:** `planner`, `executor`, and `auditor`.
- **Out of scope:** technical details of each subject, which live in the specific rules.

## 3. Normative Guidelines

### 3.1 Order of precedence

1. `.specify/memory/constitution.md`.
2. Rules in `.agents/rules/`. In a conflict, the lowest number prevails.
3. Feature artifacts in `specs/<NNN>-<slug>/`.

### 3.2 Existing code and new code

- All code MUST meet the rules. A known gap is listed in the technical debt section of `docs/architecture/core_concepts.md`, with the reason.
- Fixing debt outside the scope of the feature is PROHIBITED. Record it and propose a feature of its own.

### 3.3 Zero Trash

Drafts, dumps, logs, and temporary scripts do NOT enter the repository. Code, colors, components, translations, and dependencies without a use are removed in the same change that takes away their last use. `yarn unused` finds most of them. The specifications in `specs/` are not trash: they are versioned as the record of decisions.

### 3.4 Suppressions

`eslint-disable`, `@ts-ignore`, `@ts-expect-error`, `@ts-nocheck`, and equivalents are PROHIBITED without explicit approval from the developer. Fix the cause.

### 3.5 Factual accuracy

Portfolio texts about experience, metrics, roles, certifications, and dates MUST come from information confirmed by Aldair. When it is missing, ask or mark `[NEEDS CLARIFICATION]` in the specification.

### 3.6 Language

- **English is the standard for every project file:** documentation, rules, specifications, prompts, code comments, identifiers, tool messages, and commit messages.
- The text shown in the interface is the only exception. It lives in the translation catalogs and follows Rule 12.
- In conversation, answer the developer in the language they write in. What is saved to a file is in English.

## 4. Positive Examples (Good) vs Anti-patterns (Bad)

- **✅ Good:** the feature changes the footer, finds a problem in the menu, and records the problem as debt.
- **🚫 Bad:** the feature changes the footer and takes the opportunity to rewrite the menu.

## 5. Auditor Checklist

- [ ] The change stays within the approved scope.
- [ ] There are no temporary files, drafts, or unused code.
- [ ] There are no new lint or type suppressions.
- [ ] Statements about Aldair have a confirmed source.
- [ ] New and changed project files are in English.

## 6. Cross-References

- [`02_quality_security.md`](./02_quality_security.md)
- [`03_agent_workflow.md`](./03_agent_workflow.md)
- [`08_commit_rules.md`](./08_commit_rules.md)
- [`11_content_provenance_shielding.md`](./11_content_provenance_shielding.md)
