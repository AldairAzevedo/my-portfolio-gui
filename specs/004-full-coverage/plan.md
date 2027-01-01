# Implementation Plan: Full Coverage

**Date**: 2027-01-01 | **Spec**: [spec.md](./spec.md)

## Summary

Remove the exclusions, write the missing tests, and raise the limit from 80% to 100%. With the same files, the coverage was 58% before. No new dependency.

## Decisions

| Need                 | Choice                                                                 | Alternative refused and reason                                                      |
| :------------------- | :--------------------------------------------------------------------- | :---------------------------------------------------------------------------------- |
| Routes of the server | Call the route and render what it returns, with the real texts         | Only the end-to-end tests: they do not enter the number                             |
| Texts on the server  | The server version of next-intl, with the configuration of the project | Simulate `getTranslations`: a wrong key or a wrong configuration would go unnoticed |
| Governance scripts   | Functions in `project.mjs` and `message.mjs`, apart from the commands  | Run the commands as separate processes: the coverage does not see them              |
| Checker of the rules | A copy of the project, in which each test breaks one thing             | Invented examples: they would not show that the real files pass                     |
| Unreachable branches | Remove them from the code                                              | Comments that hide them from the coverage: the number would stop being true         |

## What stays outside

| Files              | Reason                                         |
| :----------------- | :--------------------------------------------- |
| `src/test/`        | Helpers of the tests                           |
| `**/*.d.ts`        | Types, which do not exist when the code runs   |
| `e2e/`             | They are tests                                 |
| `*.ts` at the root | Configuration of the tools, used in each check |

## Constitution Check

| Principle               | Result | How                                                             |
| :---------------------- | :----- | :-------------------------------------------------------------- |
| I. Layered architecture | Pass   | No change of structure in `src/`                                |
| III. Quality gates      | Pass   | The limit went up                                               |
| IV. Mandatory tests     | Pass   | Amended to 100%, in version 1.2.0, at the request of Aldair     |
| V. Client is untrusted  | Pass   | New tests for the token of the metrics and for the private area |

The other principles are not affected.
