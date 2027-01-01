# AGENTS.md: my-portfolio-gui

> Common source for all agents. Claude Code and Gemini CLI import it through `CLAUDE.md` and `GEMINI.md`, and Antigravity reads it directly.

## Project

Web interface of my-portfolio, Aldair Azevedo's portfolio made of microservices. This application defines the standard for the others and also serves as a template for future projects.

**State:** features 001 (foundation) and 002 (quality hardening) implemented, waiting for review. See `.agents/memory/session_recovery.md`.

## Active block

**Nothing goes up to GitHub without Aldair's explicit request.** Files have only content of the project itself. Follow [Rule 11](.agents/rules/11_content_provenance_shielding.md).

## Reading at session start

1. `.agents/memory/session_recovery.md`
2. `.specify/memory/constitution.md`
3. Rules with `trigger: always_on`: 00, 02, 03, 08, 09, 11, and 13
4. Rules whose `globs` cover the files of the task
5. `docs/architecture/core_concepts.md`, when the task involves code
6. `docs/design/brand_identity.md`, when the task involves the interface

## Rules

| No.                                                           | Subject                             | Always active |
| :------------------------------------------------------------ | :---------------------------------- | :------------ |
| [00](.agents/rules/00_general_rules.md)                       | General guidelines and language     | Yes           |
| [01](.agents/rules/01_frontend_architecture.md)               | Frontend architecture               |               |
| [02](.agents/rules/02_quality_security.md)                    | Quality and dependencies            | Yes           |
| [03](.agents/rules/03_agent_workflow.md)                      | Workflow and memory                 | Yes           |
| [04](.agents/rules/04_component_form_blueprint.md)            | Components and forms                |               |
| [05](.agents/rules/05_testing_standards.md)                   | Tests                               |               |
| [06](.agents/rules/06_client_security_shielding.md)           | Client security                     |               |
| [07](.agents/rules/07_api_contract_consumption.md)            | API contracts                       |               |
| [08](.agents/rules/08_commit_rules.md)                        | Commits                             | Yes           |
| [09](.agents/rules/09_planning_handoff.md)                    | Roles and Spec-Kit sequence         | Yes           |
| [10](.agents/rules/10_performance_seo_accessibility.md)       | Performance, SEO, and accessibility |               |
| [11](.agents/rules/11_content_provenance_shielding.md)        | Content provenance                  | Yes           |
| [12](.agents/rules/12_i18n_internationalization_standards.md) | Interface locales                   |               |
| [13](.agents/rules/13_rules_standard_and_lifecycle.md)        | Format and evolution of the rules   | Yes           |

## Architecture in one line

`src/app` (routes) → `src/features` (business) → `src/shared` (foundation). A feature never imports another one, and ESLint enforces it. Details in [Rule 01](.agents/rules/01_frontend_architecture.md).

## Flow

`briefing` → `specify` → `clarify` (if there are doubts) → `plan` → `tasks` → `analyze` → **human approval** → `implement` → `converge` → audit → **human authorization** → commit → push done by the developer

Step by step in [docs/agent/spec_kit_guide.md](docs/agent/spec_kit_guide.md) and prompts in [.agents/plans/COMMANDS.md](.agents/plans/COMMANDS.md).

## Roles

| Role                  | Suggested model          | File          |
| :-------------------- | :----------------------- | :------------ |
| Planner               | Claude                   | `CLAUDE.md`   |
| Briefing and Executor | Gemini / Antigravity     | `GEMINI.md`   |
| Auditor               | Claude, in a new session | Section below |

The project uses only Claude and Gemini. Whoever implemented does not audit. The exception is solo mode, in which Claude takes on all roles. The developer turned it on, and [Rule 09](.agents/rules/09_planning_handoff.md) has its conditions. When finishing a step, state the next command and the suggested model.

## Limits

- `git commit` only on explicit request. `git push` never.
- Do not edit by hand the Spec-Kit files protected by hash (Rule 03).
- Do not loosen quality settings or use suppressions.
- Do not read or show the content of `.env` or `.agents/private/`.
- Write every project file in English (Rule 00). In conversation, answer in the language the developer writes in.

## Commands

Run them in the terminal of the Dev Container (`.devcontainer/devcontainer.json`), where Node.js and Yarn are. The container already installs the dependencies when it is created.

```sh
yarn dev
yarn verify
yarn test:e2e
```

`yarn verify` runs every gate from Rule 02 except the end-to-end tests. To run one of them, use the scripts in `package.json`.

## Auditor Role

This section applies only to the agent called as auditor.

1. Compare the diff with `specs/<NNN>-<slug>/`, the constitution, and the applicable rules.
2. Check the checklist in section 5 of each applicable rule.
3. Run the gates from Rule 02 and report the real result.
4. Issue `APPROVED` or `REJECTED`, with file, line, and suggested fix.
5. Do not fix the code, except in authorized solo mode.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
