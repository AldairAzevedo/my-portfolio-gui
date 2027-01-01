# Tasks: Modern Foundation

**Input**: [spec.md](./spec.md) and [plan.md](./plan.md)

## Phase 1: Setup

- [x] T001 Define versions and dependencies in `package.json`
- [x] T002 Configure strict TypeScript, ESLint with types, Prettier, and Knip
- [x] T003 Configure Vitest with a threshold of 80% and Playwright for desktop and mobile

## Phase 2: Foundation

- [x] T004 Identity, routes, and validated environment in `src/shared/config/`
- [x] T005 Locales, navigation, and metadata in `src/shared/i18n/`, with descriptive keys in `messages/`
- [x] T006 Palette, typography, and components in `src/shared/theme/`
- [x] T007 Logo, icons, and sharing image
- [x] T008 Shared components in `src/shared/ui/`, with tests
- [x] T009 Spreadsheet, metrics, and result in `src/shared/lib/`, with tests

## Phase 3: User Story 1 (P1)

- [x] T010 Catalog, rules, and drawing of the applications in `src/features/services/`, with tests
- [x] T011 Public page in `src/features/landing/` and route
- [x] T012 Header and footer in `src/features/shell/`
- [x] T013 Metadata, sitemap, robots, and manifest
- [x] T014 End-to-end tests: content without JavaScript, language, and 404

## Phase 4: User Story 2 (P2)

- [x] T015 Contract, HTTP gateway, and sample gateway in `src/features/auth/`, with tests
- [x] T016 Server actions, session, and redirects, with tests
- [x] T017 Sign-in form and account menu, with tests
- [x] T018 Internal area: navigation, home, and table, with tests
- [x] T019 End-to-end tests: access, sign-in, export, and sign-out

## Phase 5: User Story 3 (P3)

- [x] T020 Direction of the dependencies in ESLint
- [x] T021 `yarn verify`, hooks, CI, and Dependabot
- [x] T022 Docker image without secrets and with a user without privileges

## Phase 6: Polish

- [x] T023 Accessibility of every route, in both themes, with axe
- [x] T024 Remove what has no use
- [x] T025 README, architecture, visual identity, rules, constitution, and memory
- [ ] T026 Review of the es-ES translation by someone fluent
- [x] T027 Build and run the Docker image
- [ ] T028 Measure LCP, INP, and CLS on a public address
