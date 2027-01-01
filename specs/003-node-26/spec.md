# Feature Specification: Node.js 26

**Date**: 2027-01-01 | **Status**: Implemented and audited

**Input**: Aldair asked for what was missing in CI and for the complete change to Node.js 26, in place of the two partial pull requests of Dependabot. The request authorized the implementation, so the approval of `tasks.md` was not asked separately.

## User Scenarios & Testing

### User Story 1 - The same version everywhere (P1)

A developer, CI, and production run the same major version of Node.js.

1. **Given** the repository, **When** someone opens the Dev Container, runs CI, or builds the image, **Then** Node.js 26 runs, with the Yarn of `package.json`.

### User Story 2 - A broken image does not go unnoticed (P1)

Someone changes the `Dockerfile` or a dependency, and the production image stops working.

1. **Given** an image that does not build or does not open, **When** CI runs, **Then** it fails.

## Requirements

- **FR-001**: The Dev Container, CI, the production image, `engines`, and the Node.js types MUST use the same major version.
- **FR-002**: The major version MUST be a long-term support (LTS) release.
- **FR-003**: CI MUST build the production image and open a page of it.
- **FR-004**: Dependabot MUST NOT propose the major version of Node.js in only one of the places.

## Success Criteria

- **SC-001**: No configuration file mentions Node.js 24.
- **SC-002**: All the checks of Rule 02 pass on Node.js 26.
