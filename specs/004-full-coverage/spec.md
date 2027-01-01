# Feature Specification: Full Coverage

**Date**: 2027-01-01 | **Status**: Implemented and audited

**Input**: Aldair asked for a test coverage of 100%. The request authorized the implementation, so the approval of `tasks.md` was not asked separately.

## User Scenarios & Testing

### User Story 1 - Nothing enters without a test (P1)

A developer, or an AI agent, adds code without a test, and CI refuses it.

1. **Given** a line, a function, or a branch that no test runs, **When** `yarn verify` runs, **Then** it fails.
2. **Given** the number of 100%, **When** someone reads the configuration, **Then** no code of the application is excluded from it.

## Requirements

- **FR-001**: Coverage MUST be 100% of lines, functions, statements, and branches.
- **FR-002**: Routes, the startup check, the theme, and the governance scripts MUST be part of the number.
- **FR-003**: The tests MUST check behavior, and not only run the code.
- **FR-004**: SonarQube MUST use the same files, without exclusions of its own.

## Success Criteria

- **SC-001**: `yarn verify` and SonarQube show 100%.
- **SC-002**: Defects planted in the code that was outside the number break a test.
