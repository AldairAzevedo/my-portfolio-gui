# Commands and Prompts

Full guide: [docs/agent/spec_kit_guide.md](../../docs/agent/spec_kit_guide.md).

| Step                 | Claude Code          | Gemini CLI           | Antigravity          |
| :------------------- | :------------------- | :------------------- | :------------------- |
| Specify              | `/speckit-specify`   | `/speckit.specify`   | `/speckit-specify`   |
| Clarify              | `/speckit-clarify`   | `/speckit.clarify`   | `/speckit-clarify`   |
| Plan                 | `/speckit-plan`      | `/speckit.plan`      | `/speckit-plan`      |
| Break into tasks     | `/speckit-tasks`     | `/speckit.tasks`     | `/speckit-tasks`     |
| Checklist (optional) | `/speckit-checklist` | `/speckit.checklist` | `/speckit-checklist` |
| Analyze              | `/speckit-analyze`   | `/speckit.analyze`   | `/speckit-analyze`   |
| Implement            | `/speckit-implement` | `/speckit.implement` | `/speckit-implement` |
| Converge             | `/speckit-converge`  | `/speckit.converge`  | `/speckit-converge`  |

## 1. Briefing

```text
Read AGENTS.md and prepare the briefing for this request in .agents/plans/SPECKIT_PROMPT.md.
Request: [describe the goal, the context, and the constraints]
Do not create code or files in specs/. If information is missing, ask.
```

## 2. Specification

```text
/speckit-specify Read .agents/plans/SPECKIT_PROMPT.md and create the feature specification.
```

## 3. Execution

```text
I approve specs/<NNN>-<slug>/tasks.md. Implement it in order, following AGENTS.md and the applicable rules.
Stop when facing ambiguity. At the end, run the gates from Rule 02 and update the memory. Do not commit.
```

## 4. Audit

Open a new session in Claude. In solo mode, it may be the same session, as a separate step.

```text
Act as Auditor, as defined in AGENTS.md. Audit the current diff against specs/<NNN>-<slug>/,
the constitution, and the applicable rules. Issue APPROVED or REJECTED, with file, line, and fix.
Do not change the code.
```

## 5. Solo mode

```text
Enable solo mode for this request: [describe it]
Run specify, plan, tasks, and analyze, and stop for my approval.
Then run implement and converge, and do the audit as a separate step. Do not commit.
```

## 6. Commit

```text
I authorize the commit of feature <NNN>-<slug>. Follow Rule 08 and do not push.
```
