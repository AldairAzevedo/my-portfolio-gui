---
id: "09"
title: "Planning and Execution Handoff"
description: "Agent roles, Spec-Kit sequence, and human approval points."
trigger: always_on
globs: "**/*"
applies_to:
  - planner
  - executor
  - auditor
---

# 09. Planning and Execution Handoff

## 1. Purpose

Separate who plans, who executes, and who audits, with human approval at the right points.

## 2. Scope

- **Paths:** the entire repository.
- **Roles:** `planner`, `executor`, and `auditor`.
- **Out of scope:** syntax of each tool, described in `docs/agent/spec_kit_guide.md`.

## 3. Normative Guidelines

### 3.1 Roles

| Role     | Default                  | Does                                               | Does not         |
| :------- | :----------------------- | :------------------------------------------------- | :--------------- |
| Planner  | Claude                   | Specifies, plans, analyzes, and checks convergence | Implement        |
| Executor | Gemini / Antigravity     | Prepares the briefing and implements `tasks.md`    | Change the scope |
| Auditor  | Claude, in a new session | Reviews the diff and issues the verdict            | Fix the code     |

The project uses only Claude and Gemini. Gemini always prepares the briefing and executes, and Claude always plans and audits. The audit happens in a new session, without the history of the planning or the execution.

**Whoever implemented does not audit**, except in **solo mode**. Only the developer turns it on and off. In it, Claude takes on all roles, and the audit stays as a separate step, after the implementation:

- It starts from the specification and the rules, and not from what the implementation reported.
- Each conclusion has evidence: a command that was run, or a file and line. Limits enforced by a tool are tested with an example that breaks them.
- The verdict says that the audit was not independent.

**Solo mode is on since 2027-01-01**, by decision of the developer, until they turn it off. The approvals stay the same.

### 3.2 Sequence

1. Briefing in `.agents/plans/SPECKIT_PROMPT.md`.
2. `specify`, and `clarify` if there are doubts.
3. `plan`, `tasks`, and `analyze`.
4. **Human approval.**
5. `implement`.
6. `converge`, repeating `implement` while there are gaps.
7. Audit: `APPROVED` or `REJECTED`.
8. **Human authorization** for the commit.
9. Push done by the developer.

### 3.3 Light flow

Fixes to text, documentation, or a small bug, without a change of contract, dependency, or architecture, may go straight to implementation with the developer's approval. Tests and audit still apply.

### 3.4 Limits

- No implementation starts without an approved `tasks.md`, except in the light flow.
- When facing ambiguity, the executor stops and asks.
- Each step ends by stating the next command and the suggested model, with a reminder that the choice is free.

## 4. Positive Examples (Good) vs Anti-patterns (Bad)

- **✅ Good:** "`analyze` has no open issues. Next step: your approval and then `implement`, suggested on Gemini. You may choose another model."
- **🚫 Bad:** implementing right after `tasks`, without approval.

## 5. Auditor Checklist

- [ ] `spec.md`, `plan.md`, and `tasks.md` exist and are consistent, or the light flow was approved.
- [ ] Human approval came before the implementation.
- [ ] `converge` ended without gaps.
- [ ] The audit verdict was issued before the commit, by a model that did not implement, or in solo mode, with evidence.

## 6. Cross-References

- [`03_agent_workflow.md`](./03_agent_workflow.md)
- [`08_commit_rules.md`](./08_commit_rules.md)
- [`13_rules_standard_and_lifecycle.md`](./13_rules_standard_and_lifecycle.md)
