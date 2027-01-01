---
id: "13"
title: "Rule Anatomy and Lifecycle Standard"
description: "Mandatory format of the rules and the process to create, change, or retire one of them."
trigger: always_on
globs: "**/*"
applies_to:
  - planner
  - executor
  - auditor
---

# 13. Rule Anatomy and Lifecycle Standard

## 1. Purpose

Keep the rules uniform, verifiable, and current, and serve as a standard for the other my-portfolio microservices.

## 2. Scope

- **Paths:** `.agents/rules/` and the observation of patterns across the repository.
- **Roles:** `planner`, `executor`, and `auditor`.
- **Out of scope:** the constitution, which has its own amendment process.

## 3. Normative Guidelines

### 3.1 File name

`NN_<slug_in_snake_case>.md`, with two digits and a slug in English. Numbers are not reused.

### 3.2 Frontmatter

Six keys, in this order: `id`, `title`, `description` (up to 200 characters), `trigger`, `globs`, and `applies_to`.

- `trigger` is `always_on`, for rules that are always active, or `glob`, for those that depend on the files of the task. Antigravity silently discards a rule without a valid `trigger`.
- `globs` is a single text, with the patterns separated by commas. With `always_on`, it is `"**/*"`.
- The file has at most 24,000 bytes, the Antigravity reading limit.

### 3.3 Sections

A single H1 (`# NN. <Title>`) and the H2s in this order: `1. Purpose`, `2. Scope`, `3. Normative Guidelines`, `4. Positive Examples (Good) vs Anti-patterns (Bad)`, `5. Auditor Checklist` (at least 3 items), and, optionally, `6. Cross-References`.

### 3.4 When to evolve

- **Create:** a pattern repeated in 3 or more files, a recurring error, or a new technology.
- **Update:** a new case, a better example, or a contract change.
- **Retire:** an abandoned pattern. The file remains, with the notice `DEPRECATED on YYYY-MM-DD` and the replacement.

### 3.5 Evolution Proposal

The agent records the proposal in `.agents/memory/session_recovery.md`:

```markdown
#### Evolution Proposal: <title>

- **Trigger:** CREATE | UPDATE | DEPRECATE, with the reason
- **Evidence:** files and lines
- **Target rule:** `NN_<slug>.md` or NEW
- **Proposed change:** <summary>
- **Status:** PROPOSED
```

The status goes from `PROPOSED` to `APPROVED` or `REJECTED`, and then `APPLIED`. Editing a rule before the developer's approval is PROHIBITED.

### 3.6 Use in the other microservices

Numbers 00, 02, 03, 05, 08, 09, 11, 12, and 13 cover the same subjects in all repositories. The others are adapted to the role of each service.

## 4. Positive Examples (Good) vs Anti-patterns (Bad)

- **✅ Good:** recording the proposal with files and lines and waiting for approval.
- **🚫 Bad:** changing the rule so that the current code passes the audit.

## 5. Auditor Checklist

- [ ] The governance checker approved the format of the rules.
- [ ] Every rule change was approved by the developer.
- [ ] The paths and commands mentioned exist.
- [ ] The commit contains `#EVOLUTION`.

## 6. Cross-References

- [`03_agent_workflow.md`](./03_agent_workflow.md)
- [`08_commit_rules.md`](./08_commit_rules.md)
- [`09_planning_handoff.md`](./09_planning_handoff.md)
