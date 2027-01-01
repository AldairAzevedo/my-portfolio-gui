# Session Memory

> Describes the present, with at most 200 lines (Rule 03).

## Current state

- **Phase:** features 001 to 004, listed below, implemented and audited in solo mode, waiting for Aldair's review.
- **Code:** Node.js 26, Next.js 16, React 19, strict TypeScript 6, and MUI 9, organized in `app → features → shared`. Own visual identity. Sample account without `API_URL`, explicit in production.
- **Environment:** Dev Container, in `.devcontainer/`. Windows needs only Docker Desktop and the editor.
- **Git:** branch `main`, with the remote `AldairAzevedo/my-portfolio-gui`. For now, pushes go straight to `main`.
- **Block:** nothing goes up to GitHub without Aldair's explicit request (Rule 11).

## Aldair's decisions

- Use the latest Next.js with TypeScript, and libraries in maintained versions. Replace the ones without maintenance.
- Keep the color psychology and the MUI customization, with only the colors and components in use.
- The visual identity, including the logo, is approved. It is described in `docs/design/brand_identity.md`.
- The constitution, version 1.2.0, is ratified.
- Keep the coverage of the tests at 100%, with CI failing below it (Rule 05).
- Develop in a Dev Container. It is also the standard for the next applications.
- Clean Code and Zero Trash.
- Use the latest version of Spec-Kit.
- Use only Claude and Gemini. Gemini does the briefing and the execution, and Claude the planning and the audit. For now, solo mode is on: Claude does everything (Rule 09).
- Keep TypeScript at its strictest, without `any` or suppressions.
- Use SonarQube for code quality.
- Keep all project files in English. The interface exists only in Portuguese, English, and Spanish, in the 3 catalogs.
- Files have only content of the project itself (Rule 11).
- License the project under MIT.

## Environment choices, open to review

- The specifications in `specs/` are versioned.
- `AGENTS.md` holds the common instructions, and `CLAUDE.md` and `GEMINI.md` hold only the role of each model.

## Pending

1. Define the content of the first version, such as experience and projects.
2. Review the es-ES translation with someone fluent.
3. Measure the Web Vitals on a public address.
4. Turn off the automatic analysis in SonarQube Cloud and create the `SONAR_TOKEN` secret. CI skips the analysis without it.

## Checks

On 2027-01-01, on Linux and Node.js 26, `yarn verify` passed with 176 unit tests and 100% coverage, and `yarn test:e2e` with 16, in Google Chrome. SonarQube Community reported no problem, and the Docker image was built and opened. CI passed on GitHub with the first commit. The HTTP gateway was tested only with simulated answers, because the API does not exist.

## Features

- [001 Modern foundation](../../specs/001-modern-foundation/spec.md): implemented, in review.
- [002 Quality hardening](../../specs/002-quality-hardening/spec.md): implemented, in review.
- [003 Node.js 26](../../specs/003-node-26/spec.md): implemented, in review.
- [004 Full coverage](../../specs/004-full-coverage/spec.md): implemented, in review.

## Evolution Proposals

None. The changes to rules in features 001, 002, and 004 were requested by Aldair and are in the review.
