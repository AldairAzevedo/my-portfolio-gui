# Implementation Plan: Quality Hardening

**Date**: 2027-01-01 | **Spec**: [spec.md](./spec.md)

## Summary

Correct what the audit of feature 001 found, and make the tools refuse the same problems in the future. One dependency was replaced, because it was deprecated, and none was added.

## Decisions

| Need                     | Choice                                                                       | Alternative refused and reason                                                     |
| :----------------------- | :--------------------------------------------------------------------------- | :--------------------------------------------------------------------------------- |
| Limits between folders   | `import/no-restricted-paths`, from a plugin that `eslint-config-next` brings | `eslint-plugin-boundaries`: one more dependency for the same result                |
| Table out of the landing | One more public entry, `services/table.ts`                                   | `next/dynamic`: the table page would flash, and the cause would stay in `index.ts` |
| Sample account           | `SAMPLE_ACCOUNT`, on by default only in development                          | Assume it without `API_URL`: a forgotten variable would open the area              |
| Log                      | One function that writes JSON to the error output                            | A log library: there is one kind of event                                          |
| Secrets check            | The hook gives the files to the checker, through `lint-staged`               | The checker calls Git: SonarQube reports the search for a command in `PATH`        |
| Suppressions             | `noInlineConfig` in ESLint                                                   | A rule in a document: nothing would guarantee it                                   |

## Dependencies

| Need    | Choice                  | Replaces and reason                                                                                                                                                                                                                        |
| :------ | :---------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Metrics | `@prometheus-io/client` | `prom-client`, deprecated in August 2026 in favor of this one. It is the official client of the Prometheus project, licensed under Apache-2.0. It is still before version 1.0, so updates need attention, and only `metrics.ts` imports it |

## Constitution Check

| Principle                     | Result  | How                                                                |
| :---------------------------- | :------ | :----------------------------------------------------------------- |
| I. Layered architecture       | Pass    | The lint checks the direction file by file                         |
| II. Clean provenance          | Pass    | No media and no third-party code were added                        |
| III. Quality gates            | Pass    | Every setting became stricter                                      |
| IV. Mandatory tests           | Pass    | Each correction has a test                                         |
| V. Client is untrusted        | Pass    | The sample account is explicit, and the log has no personal data   |
| VI. Explicit contracts        | Pass    | The contract of feature 001 did not change                         |
| VII. Server-first, accessible | Partial | The JavaScript has a limit. Web Vitals still need a public address |
| VIII. Internationalization    | Partial | No text changed. es-ES still needs a review                        |
| IX. Reusable by configuration | Pass    | The template steps include the new files                           |
| X. Factual content            | Pass    | No statement about experience                                      |

Rules applied and updated: 01, 02, 03, 05 to 11.

## Complexity Tracking

| Exception                                      | Reason                                                                  | Simpler alternative refused       |
| :--------------------------------------------- | :---------------------------------------------------------------------- | :-------------------------------- |
| PowerShell scripts of Spec-Kit removed by hand | The CLI installs the Bash scripts and does not remove the previous ones | Keep 7 files that no command uses |
