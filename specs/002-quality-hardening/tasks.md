# Tasks: Quality Hardening

**Input**: [spec.md](./spec.md) and [plan.md](./plan.md)

## Phase 1: User Story 1 (P1)

- [x] T001 Own entry for the table in `src/features/services/table.ts`
- [x] T002 JavaScript limit of the public pages in `e2e/navigation.spec.ts`

## Phase 2: User Story 2 (P1)

- [x] T003 Limits between folders in `eslint.config.ts`, and wrapped libraries
- [x] T004 Sample account and error types moved to `src/features/auth/model/`
- [x] T005 Stricter TypeScript and ESLint, and forced types removed from the code and the tests
- [x] T006 One test file for each tested file

## Phase 3: User Story 3 (P2)

- [x] T007 `SAMPLE_ACCOUNT` and the check in `src/instrumentation.ts`, with tests
- [x] T008 Path of `API_URL` kept, with tests
- [x] T009 `src/shared/lib/logger.ts` and the record of API failures, with tests
- [x] T010 Tests for the cookie, the time limit, the cache, signing out, and the notification

## Phase 4: Tools

- [x] T011 `sonar-project.properties`, extension in the Dev Container, and step in CI
- [x] T012 Governance scripts without calls to Git and without slow regular expressions
- [x] T013 Spec-Kit with Bash scripts
- [x] T014 Remove `.geminiignore`, `knip.json`, and references to folders that do not exist

## Phase 5: Polish

- [x] T015 Rules 01, 02, 03, 05 to 11, README, architecture, and memory
- [x] T016 Audit in solo mode, recorded in [audit.md](./audit.md)
- [x] T017 Corrections of the audit
- [x] T018 Import the project in SonarQube Cloud
- [x] T019 Corrections of the first analysis of SonarQube Cloud
- [x] T020 Create the `SONAR_TOKEN` secret, and confirm the analysis made by CI
- [x] T021 Installation without the scripts of the packages
