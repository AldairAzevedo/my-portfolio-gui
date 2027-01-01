---
id: "08"
title: "Commit Rules"
description: "Authorization, preparation, message format, and prohibition of push by AI."
trigger: always_on
globs: "**/*"
applies_to:
  - planner
  - executor
  - auditor
---

# 08. Commit Rules

## 1. Purpose

Keep a clean, traceable history under the developer's control.

## 2. Scope

- **Paths:** the entire repository.
- **Roles:** `planner`, `executor`, and `auditor`.
- **Out of scope:** production deployment.

## 3. Normative Guidelines

### 3.1 Authorization

- The AI only runs `git commit` when the developer explicitly asks for it.
- `git push` is EXCLUSIVE to the developer.
- Commits are made inside the Dev Container, because the hooks need Node.js and Yarn.
- Rewriting published history is prohibited.

### 3.2 Preparation

1. Complete the audit from Rule 09.
2. Run the gates from Rule 02.
3. Run `yarn governance:all`, which looks for secrets and IP addresses in the whole project.
4. Check `git status` and `git diff`.
5. Add the feature files by path. `git add .` is only allowed after checking that everything in `git status` belongs to the change.
6. Restore `.agents/plans/SPECKIT_PROMPT.md` to the blank template.
7. Keep `specs/<NNN>-<slug>/` in the commit.

### 3.3 Message

```text
<type>(<scope>): <description>
```

- Types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`.
- In English, starting in lowercase, without a final period, and with up to 100 characters in the first line.
- A blank line separates the header from the body.
- The AI MUST NOT sign. This includes `Co-Authored-By`, session links, and phrases such as "Generated with", in commits and in pull requests. It applies even when the tool of the AI adds them by default, and the `.husky/commit-msg` hook refuses them in commits.
- The author and the committer are always the developer.

### 3.4 `#EVOLUTION` tag

Commits that change `.agents/rules/`, `.specify/memory/`, `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, or `scripts/governance/` MUST have `#EVOLUTION` in the body. The `.husky/commit-msg` hook checks it.

## 4. Positive Examples (Good) vs Anti-patterns (Bad)

- **✅ Good:**

```text
docs(rules): add cache strategy rule

Document the cache policy adopted in feature 004.

#EVOLUTION
```

- **🚫 Bad:** `Updated some stuff.`

## 5. Auditor Checklist

- [ ] The commit was requested by the developer.
- [ ] The AI did not run `git push`.
- [ ] The message follows the format and is in English.
- [ ] The commit has no signature of the AI.
- [ ] Governance changes have `#EVOLUTION`.

## 6. Cross-References

- [`02_quality_security.md`](./02_quality_security.md)
- [`09_planning_handoff.md`](./09_planning_handoff.md)
- [`11_content_provenance_shielding.md`](./11_content_provenance_shielding.md)
