# Implementation Plan: Modern Foundation

**Date**: 2026-12-31 | **Spec**: [spec.md](./spec.md)

## Summary

Organize the application by features in strict TypeScript, render on the server, replace the libraries without maintenance, and apply an original visual identity in a single theme.

## Technical Context

**Language/Version**: TypeScript 6.0, Node.js 24

**Primary Dependencies**: Next.js 16, React 19, MUI 9, MUI X Data Grid 9, next-intl 4, React Hook Form 7, Zod 4

**Storage**: N/A. The session lives in a cookie

**Testing**: Vitest 5 with Testing Library, Playwright with axe

**Target Platform**: Node.js server or Docker, and current browsers

**Performance Goals**: LCP up to 2.5 s, INP up to 200 ms, and CLS up to 0.1 on mobile

**Constraints**: WCAG 2.2 AA, no secret in the browser, complexity up to 10 and 300 lines per file

**Scale/Scope**: 4 screens, 3 locales

## Constitution Check

| Principle                     | Result  | How                                                                               |
| :---------------------------- | :------ | :-------------------------------------------------------------------------------- |
| I. Layered architecture       | Pass    | `app → features → shared`, enforced by ESLint                                     |
| II. Clean provenance          | Pass    | Original identity, open license font, and sources recorded                        |
| III. Quality gates            | Pass    | `yarn verify`, hooks, and CI                                                      |
| IV. Mandatory tests           | Pass    | Unit tests with a threshold of 80% and end-to-end tests                           |
| V. Client is untrusted        | Pass    | Session only on the server, CSP, and validation of inputs                         |
| VI. Explicit contracts        | Pass    | [contracts/auth-api.md](./contracts/auth-api.md) and a sample gateway             |
| VII. Server-first, accessible | Partial | Static public pages and axe in every route. Web Vitals depend on a public address |
| VIII. Internationalization    | Partial | Equal keys in the 3 catalogs. es-ES still needs a review                          |
| IX. Reusable by configuration | Pass    | Identity, colors, routes, and menu in their own files                             |
| X. Factual content            | Pass    | No statement about experience. Applications that do not exist appear as planned   |

Rules applied: 00 to 07 and 10 to 12.

## Dependencies

Chosen after checking the last release, the support for React 19 and MUI 9, and the license. All of them are open source.

| Need                | Choice                     | Alternative refused and reason                                                              |
| :------------------ | :------------------------- | :------------------------------------------------------------------------------------------ |
| Table               | `@mui/x-data-grid`         | Material React Table: last release in March 2025, and it uses properties that MUI 9 removed |
| Excel               | `write-excel-file`         | ExcelJS: last release in December 2024                                                      |
| Validation          | `zod`                      | Yup: weaker type inference, and one library covers forms, API, and environment              |
| Requests            | `fetch` and server actions | Axios and SWR: unnecessary when the server is the one that calls the API                    |
| Notifications       | `Snackbar` from MUI        | notistack: one more library for a component that MUI already has                            |
| Session token       | `jose`                     | jwt-decode: it only reads, and the sample gateway also creates a token                      |
| Unit tests          | `vitest`                   | Jest: needs more configuration for TypeScript and ES modules                                |
| End-to-end tests    | `@playwright/test` and axe | Only unit tests: they do not cover navigation or accessibility                              |
| Unused code         | `knip`                     | Manual review                                                                               |
| Metrics             | `prom-client`              | Own code for the format: more to maintain. Feature 002 chose its successor                  |
| Server-only modules | `server-only`              | Convention without a check                                                                  |

TypeScript stays in 6.0 because `typescript-eslint` and `eslint-config-next` do not support version 7 yet.

## Project Structure

Described in [core_concepts.md](../../docs/architecture/core_concepts.md). The visual decisions are in [brand_identity.md](../../docs/design/brand_identity.md).

## Complexity Tracking

| Exception                          | Reason                                  | Simpler alternative refused                                                   |
| :--------------------------------- | :-------------------------------------- | :---------------------------------------------------------------------------- |
| `'unsafe-inline'` in the CSP       | Emotion and the theme script are inline | A nonce per request, which would make the public pages dynamic                |
| Two implementations of the gateway | The interface evolves before the API    | Only the HTTP version, which would leave the internal area closed to visitors |
