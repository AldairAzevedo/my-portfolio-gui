# Feature Specification: Quality Hardening

**Date**: 2027-01-01 | **Status**: Implemented and audited

**Input**: audit of feature 001, requested by Aldair. Aldair chose solo mode: Claude implements and audits.

## User Scenarios & Testing

### User Story 1 - A light public page (P1)

A visitor opens the landing page on a phone and downloads only what the page uses.

1. **Given** the landing page, **When** it loads, **Then** the table library is not among its scripts.
2. **Given** a change that makes a public page heavier than its limit, **When** CI runs, **Then** it fails.

### User Story 2 - Limits that tools guarantee (P1)

A developer, or an AI agent, breaks a limit of the architecture or of the types, and the lint refuses it.

1. **Given** an import that goes against the direction, by alias or by relative path, **When** the lint runs, **Then** it fails.
2. **Given** a forced type or a comment that turns a check off, **When** the lint runs, **Then** it fails.

### User Story 3 - Safe and observable production (P2)

Someone publishes the application, or another one created from it, with a wrong configuration.

1. **Given** production without `API_URL` and without `SAMPLE_ACCOUNT`, **When** the server starts, **Then** no page opens, and the log has the reason.
2. **Given** an API that fails, **When** a person signs in, **Then** the log has the path and the status, without personal data.

## Requirements

- **FR-001**: The public pages MUST have a JavaScript limit, checked by the end-to-end tests.
- **FR-002**: The direction of the dependencies MUST be checked by file, not by the text of the import.
- **FR-003**: `any`, forced types, `enum`, and suppressions MUST be refused by the lint.
- **FR-004**: The sample account MUST NOT be assumed in production.
- **FR-005**: The path of `API_URL` MUST be kept.
- **FR-006**: Failures of the API MUST be recorded without personal data.
- **FR-007**: The project MUST have a SonarQube configuration, without open problems.
- **FR-008**: The Spec-Kit commands MUST work inside the Dev Container.

## Success Criteria

- **SC-001**: The landing page sends at least 35% less JavaScript than before.
- **SC-002**: The 16 defects planted in the audit, 5 of which went unnoticed, break the tests.
- **SC-003**: SonarQube reports zero bugs, vulnerabilities, and code smells.
