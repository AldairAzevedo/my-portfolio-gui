# Feature Specification: Modern Foundation

**Created**: 2026-12-31

**Status**: Implemented. Visual identity and constitution approved by the owner, and the code waiting for review

**Input**: The owner asked, in one request, for: the latest Next.js with TypeScript and its conventions; interface libraries in their latest versions, none of them deprecated; its own visual identity, based on color psychology and on the customization of MUI, with only what is in use; an architecture ready to scale and to receive library updates; Clean Code and Zero Trash; and complete documentation.

**Process**: solo mode (Rule 09). The request authorized the whole implementation, so the approval of `tasks.md` was not asked separately. The owner's review comes before any commit.

## User Scenarios & Testing

### User Story 1 - A visitor understands the project (Priority: P1)

Someone who received the link sees what my-portfolio is, which applications it has, and how to explore it, in their language.

**Independent Test**: open `/` without signing in.

**Acceptance Scenarios**:

1. **Given** a browser in a supported language, **When** the person opens `/`, **Then** the page appears in that language, with the applications and the situation of each one.
2. **Given** a browser without JavaScript, **When** the page opens, **Then** all the content is readable.
3. **Given** a device in dark mode, **When** the page opens, **Then** it is already dark, without flicker.

### User Story 2 - A visitor explores the internal area (Priority: P2)

While there is no API, the person uses an account identified as a sample to see the internal screens.

**Independent Test**: choose "Use sample account" in `/sign-in`.

**Acceptance Scenarios**:

1. **Given** no session, **When** the person opens `/services`, **Then** sign-in appears.
2. **Given** the sign-in screen, **When** the person uses the sample account, **Then** the internal area opens with the notice "Sample account".
3. **Given** the table of applications, **When** the person exports it, **Then** an Excel file with the filtered rows is downloaded.
4. **Given** a session refused by the API, **When** the person opens an internal page, **Then** sign-in explains that the session ended.

### User Story 3 - A developer evolves the project (Priority: P3)

Someone new to the repository finds the code of a subject, changes it, and knows if something broke.

**Independent Test**: run `yarn verify` after a clean installation.

**Acceptance Scenarios**:

1. **Given** an import against the direction of the architecture, **When** the lint runs, **Then** it fails and explains the reason.
2. **Given** a deprecated API, an unused file, or a missing translation, **When** `yarn verify` runs, **Then** it fails.

### Edge Cases

- The API is off, slow, or answers in another format: the screen shows a message with the next step.
- The session cookie is invalid or expired: the person goes to sign-in, without a redirect loop.
- The address does not exist: a 404 page in the language of the person, with a way out.

## Requirements

- **FR-001**: The interface MUST exist in `pt-BR`, `en-US`, and `es-ES`.
- **FR-002**: The public pages MUST deliver their content in the server HTML.
- **FR-003**: The internal area MUST require a session, and the browser MUST NOT have access to the token.
- **FR-004**: Fictitious data MUST be identified as sample.
- **FR-005**: The interface MUST NOT have controls without a function.
- **FR-006**: The visual identity MUST be original, documented, and made only of colors and components in use.
- **FR-007**: Every dependency MUST be in a maintained version, without deprecated APIs.

## Success Criteria

- **SC-001**: No accessibility violation found by axe (WCAG 2.2 AA) in any route, in both themes, on desktop and mobile.
- **SC-002**: At least 80% of lines, functions, statements, and branches covered by unit tests.
- **SC-003**: No unused file, export, or dependency.
- **SC-004**: `yarn verify` and `yarn test:e2e` pass.

## Assumptions

- The content of the first version, such as experience and projects, will be defined in another feature.
- The contract with the API is provisional.

## Pending

- Review of the es-ES translation by someone fluent.
- Measurement of LCP, INP, and CLS, when there is a public address.
