# Audit: Quality Hardening

**Date**: 2027-01-01 | **Verdict**: APPROVED, after the corrections below

Audit in solo mode: Claude implemented and audited, so it was not independent. Each conclusion has evidence.

## Problems found and corrected

| No. | Problem                                                                                             | Evidence                                                                  | Correction                                                                             |
| :-- | :-------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------ | :------------------------------------------------------------------------------------- |
| 1   | `src/proxy.ts` and `src/instrumentation.ts` could import the inside of a feature                    | The lint accepted an import of `services/model/catalog` in `proxy.ts`     | Files at the root of `src/` included in `eslint.config.ts`                             |
| 2   | Rules 01 and 06 forbid `fetch` in components and `process.env` outside of `env.ts`, without a check | The lint accepted both                                                    | `no-restricted-globals` and `no-restricted-properties`. `actions.ts` now uses `getEnv` |
| 3   | An answer of the API outside of the contract left no record (FR-006)                                | `http-auth-gateway.ts` returned `unexpected` without a log                | `api_response_unexpected`, with the path and the status                                |
| 4   | `server.ts` gave the routes the whole gateway                                                       | Only the startup check used it                                            | `checkAuthConfiguration`, which gives nothing back                                     |
| 5   | `prom-client` is deprecated                                                                         | `yarn npm audit --severity moderate`. CI only looked at the high severity | Replaced by `@prometheus-io/client`, and CI looks at the moderate severity             |

## Requirements

| Requirement    | Evidence                                                                                      |
| :------------- | :-------------------------------------------------------------------------------------------- |
| FR-001, SC-001 | Landing page from 419 KB to 246 KB of compressed JavaScript, and the limit in `e2e/`          |
| FR-002, FR-003 | Each limit was tested with an example that breaks it, by alias, relative path, and `import()` |
| FR-004         | Production image without configuration: every page answers 500, and the log has the reason    |
| FR-005, FR-006 | Tests in `http-auth-gateway.test.ts`                                                          |
| FR-007, SC-003 | SonarQube Community: zero bugs, vulnerabilities, and code smells                              |
| FR-008         | The commands call `.specify/scripts/bash/`, and `yarn governance` confirms the hashes         |
| SC-002         | 22 planted defects, including those of the first audit, and all of them break a test          |

## First analysis of SonarQube Cloud

It found 122 problems that SonarQube Community did not: the free local version has no rules for GitHub Actions, for shell scripts, or for data that crosses the code.

| Problem                                                              | Decision                                                                                                                                                        |
| :------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ci.yml` used an action by its tag, which can be moved to other code | Corrected: the 3 actions are fixed by the hash of the commit                                                                                                    |
| `commit-msg.mjs` opened the file named in the command line           | Corrected: the message arrives by the standard input, and the script opens no file. No attack was possible, because Git gives the name                          |
| 120 uses of `[` instead of `[[` in `.specify/scripts/bash/`          | Not a defect, and not our code: Spec-Kit brings these files, protected by hash. They are outside of `sonar.sources`, which the automatic analysis does not read |

## First analysis made by CI

The problems above are gone. With the workflow in the analysis, 5 new ones appeared, all for rule S6505: a package can run its own scripts during the installation.

| Problem                                                                     | Decision                                                                                                           |
| :-------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------- |
| `npm` installed Corepack with scripts allowed, in `Dockerfile` and `ci.yml` | Corrected with `--ignore-scripts`, also in the Dev Container                                                       |
| 3 Yarn commands, one of which installs only the browser of the tests        | No risk: Yarn 4.19 already blocks the scripts. `.yarnrc.yml` now says it, and does not depend on the default value |

## Not verified

- The corrections for S6505 in SonarQube Cloud, which analyzes only what is on GitHub
- Web Vitals on a public address
- The es-ES translation, by someone fluent
- The real API, which does not exist yet
