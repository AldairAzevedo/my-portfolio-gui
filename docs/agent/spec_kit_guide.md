# Spec-Kit Guide for my-portfolio-gui

The project uses [GitHub Spec-Kit](https://github.com/github/spec-kit) 1.5.1, with integrations for Claude Code (`claude`), Antigravity (`agy`), and Gemini CLI (`gemini`).

## Where everything lives

| Path                                                      | Content                         | Manual editing   |
| :-------------------------------------------------------- | :------------------------------ | :--------------- |
| `.specify/memory/constitution.md`                         | Project principles              | With approval    |
| `.agents/rules/`                                          | Detailed rules                  | With approval    |
| `.agents/plans/`                                          | Briefing and ready-made prompts | Yes              |
| `.agents/memory/`                                         | Session memory                  | Yes              |
| `specs/<NNN>-<slug>/`                                     | Artifacts of each feature       | Through the flow |
| `.claude/skills/`, `.agents/skills/`, `.gemini/commands/` | Spec-Kit commands               | No               |
| `.specify/scripts/`, `templates/`, `workflows/`           | Spec-Kit infrastructure         | No               |

## Step by step

| Step                    | Suggested model          | Result                                                          |
| :---------------------- | :----------------------- | :-------------------------------------------------------------- |
| 0. Briefing             | Gemini                   | `.agents/plans/SPECKIT_PROMPT.md` filled in                     |
| 1. `specify`            | Claude                   | `spec.md` and requirements checklist                            |
| 2. `clarify`, if needed | Claude                   | Doubts resolved in `spec.md`                                    |
| 3. `plan`               | Claude                   | `plan.md`, research, data model, contracts, and `quickstart.md` |
| 4. `tasks`              | Claude                   | `tasks.md`, with tests                                          |
| 5. `analyze`            | Claude                   | Consistency report                                              |
| **Approval**            | **You**                  | Clearance to implement                                          |
| 6. `implement`          | Gemini                   | Code, tests, and documentation                                  |
| 7. `converge`           | Claude                   | Gaps become new tasks, until none remain                        |
| 8. Audit                | Claude, in a new session | `APPROVED` or `REJECTED`                                        |
| **Authorization**       | **You**                  | Commit                                                          |
| 9. Push                 | **You**                  | Upload to GitHub                                                |

The models follow [Rule 09](../../.agents/rules/09_planning_handoff.md). The syntax of each tool and the prompts are in [COMMANDS.md](../../.agents/plans/COMMANDS.md).

The `constitution` command is only used to create or amend principles.

## Governance checker

```sh
yarn governance
```

It checks the format of the rules, the Spec-Kit hashes, the parity of the locales, the links in the AI documents, and the size of the memory.

- Before each commit, the hook also looks for keys, certificates, `.env` files, and IP addresses in the staged files.
- `yarn governance:all` looks for them in the whole project. It has to be clean before the first commit.

The hooks in `.husky/` start working after `yarn install`, which the Dev Container runs when it is created.

## Installing and updating the CLI

It is only needed to update Spec-Kit, not to use the commands. Requires [uv](https://docs.astral.sh/uv/).

```sh
uv tool install specify-cli --from git+https://github.com/github/spec-kit.git@v1.5.1
specify integration status
```

The status shows `ERROR` with the `unsafe-multi-install` notice, and this is expected. Spec-Kit does not declare the `agy` integration safe alongside others, because it uses the shared `.agents/` folder. Here no other integration uses that folder. Any other error has to be investigated.

To update, check the [latest version](https://github.com/github/spec-kit/releases), install it, and run `specify integration upgrade` for each integration. Then review the diff and the constitution.

The commands use the Bash scripts, chosen with `--script sh`, so the agents run in the Dev Container. On Windows, outside of it, they need Git Bash. The upgrade keeps the scripts of the previous type: the PowerShell ones were removed by hand, with their lines in `speckit.manifest.json`.
