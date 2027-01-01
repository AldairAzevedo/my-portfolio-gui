# my-portfolio-gui Constitution

## Core Principles

### I. Layered Frontend Architecture

Routes compose features, features use the shared foundation, and external access lives behind
gateways. A feature MUST NOT import another feature. Components MUST NOT call HTTP clients or know
business endpoints. Business rules MUST be pure functions that can be tested without a browser or a
network. The linter MUST enforce the direction defined in `.agents/rules/01_frontend_architecture.md`.

**Rationale**: isolating rules and integrations lets each part be tested, replaced, and reused.

### II. Clean Provenance (NON-NEGOTIABLE)

The repository MUST NOT contain names, brands, images, business rules, internal addresses,
credentials, or personal data that belong to a third party. This applies
to every commit, not only to the latest version. Nothing may be pushed to any remote, public or
private, while such content exists in the files or in the history. Third-party code MUST keep its
license notice. The repository MUST NOT become public before a clean full scan, a human review of
all media, and the explicit confirmation of the owner.

**Rationale**: the project is meant to be public and to show only its own work.

### III. Quality Gates (NON-NEGOTIABLE)

Governance check, types, lint, formatting, unused code, tests, and build MUST pass before a change is considered done.
Quality settings MUST NOT be weakened to make a change pass. Inline suppressions are prohibited
without explicit approval. Checks that could not run MUST be reported as not run.

**Rationale**: this repository sets the standard for the other my-portfolio services.

### IV. Mandatory Tests

New or changed rules, gateways, and interactions MUST have tests, even when a Spec-Kit template calls
tests optional. Bug fixes MUST start with a failing test. Coverage of the
application and of the scripts MUST be 100%, without excluding code to reach it. Main flows and the accessibility of every route MUST have end-to-end tests.

**Rationale**: tests are what makes it safe to update libraries and change the structure.

### V. Client Is Untrusted

Secrets MUST NOT reach the browser. Sessions MUST use `HttpOnly` cookies. Decoding a token in the GUI
is allowed for navigation only, and authorization MUST be enforced by the API. Personal data, tokens,
and passwords MUST NOT appear in logs, URLs, or metrics.

**Rationale**: anything sent to the browser can be read and changed by its user.

### VI. Explicit Service Contracts

Every integration MUST have a contract in the feature specification before it is implemented.
Addresses MUST come from validated environment configuration. Screens MUST NOT depend on the response
envelope of another service. Sample data MUST follow the same contract and be labeled as sample.

**Rationale**: the other services are built in parallel and change at their own pace.

### VII. Server-First, Fast, and Accessible

Public pages MUST deliver their main content in server-rendered HTML, with metadata for every
supported locale. Public pages MUST target LCP up to 2.5 s, INP up to 200 ms, and CLS up to 0.1 on
mobile. The interface MUST meet WCAG 2.2 level AA in both themes.

**Rationale**: a portfolio has to be found, load quickly, and work for everyone.

### VIII. Full Internationalization

All visible text MUST come from the `pt-BR`, `en-US`, and `es-ES` catalogs, which MUST have
identical keys. Dates and numbers MUST follow the active locale.

**Rationale**: visitors and recruiters may come from different countries.

### IX. Reusable by Configuration

Brand, colors, menu, locales, and service addresses MUST be configuration. Adapting the project to
another client MUST NOT require changes inside screens or shared components.

**Rationale**: the repository also serves as a template for future company projects.

### X. Factual Content (NON-NEGOTIABLE)

Statements about the owner's experience, roles, metrics, certifications, and dates MUST come from
confirmed information. Study MUST NOT be presented as professional experience.

**Rationale**: the credibility of a portfolio depends on accurate content.

## Technical Constraints

- **Stack**: Next.js (App Router), React, TypeScript, MUI with Emotion, next-intl, React Hook Form with
  Zod, Vitest, Playwright, and Yarn. Exact versions live in `package.json` and `yarn.lock`.
- **Maintained dependencies**: libraries MUST be in a supported version, and deprecated APIs MUST NOT be
  used. A library without maintenance MUST be replaced.
- **Stack changes** MUST go through their own specification.
- **New dependencies** MUST be justified in `plan.md`.
- **Zero trash**: code, colors, components, and dependencies without a use MUST be removed.
- **Known gaps** are listed in `docs/architecture/core_concepts.md`. A change MUST NOT widen one.

## Development Workflow

1. Features follow Spec-Kit: `specify`, `clarify` when needed, `plan`, `tasks`, `analyze`,
   `implement`, and `converge`.
2. A human MUST approve `tasks.md` before `implement` and MUST authorize the commit after the audit.
3. Small fixes may use the light flow defined in `.agents/rules/09_planning_handoff.md`.
4. Feature directories in `specs/` MUST be kept in the repository as the record of each decision.
5. Files tracked by Spec-Kit manifests MUST be changed only through the `specify` CLI.
6. AI agents MUST NOT run `git commit` without an explicit request and MUST NOT run `git push`.

## Governance

This constitution prevails over rules, plans, and informal practices. The detailed rules live in
`.agents/rules/`, and a conflict between rules is resolved in favor of the lowest number.

- **Amendments** require a written proposal, the approval of the human developer, a version change,
  and the `#EVOLUTION` tag in the commit body.
- **Versioning**: MAJOR removes or redefines a principle, MINOR adds or expands one, and PATCH
  clarifies wording.
- **Compliance**: every `plan.md` MUST fill in the Constitution Check, and every audit MUST verify it.
  Exceptions MUST be justified in the Complexity Tracking section.

**Version**: 1.2.0 | **Ratified**: 2026-12-31 | **Last Amended**: 2027-01-01
