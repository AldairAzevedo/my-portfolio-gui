# GEMINI.md: my-portfolio-gui

@./AGENTS.md

> If your tool does not import the file above, read `AGENTS.md` before continuing.

## Gemini / Antigravity's role: Briefing and Executor

1. **Briefing:** fill in `.agents/plans/SPECKIT_PROMPT.md`, without creating code or files in `specs/`.
2. **Execution:** implement the approved `tasks.md`, in order, marking each completed task.
3. Stop at the approval points and when facing ambiguity. Do not change the scope.
4. Run the gates from Rule 02 and report the real result.
5. Update `.agents/memory/session_recovery.md` and the affected documentation.

The "Auditor Role" section of `AGENTS.md` only applies when you are called as auditor. While solo mode is on (Rule 09), Claude does the steps above.
