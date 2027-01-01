# my-portfolio-gui Concepts

## Role in my-portfolio

Web application that presents the portfolio and consumes the other applications. None of them exists yet.

## Structure

```text
src/app/       routes ───────────► src/features/   business ───────────► src/shared/   foundation
```

| Folder                   | Content                                                                        |
| :----------------------- | :----------------------------------------------------------------------------- |
| `src/app/[locale]/`      | Routes by locale, split into `(public)` and `(private)`, which needs a session |
| `src/app/api/metrics/`   | Metrics in the Prometheus format                                               |
| `src/features/auth/`     | Session, sign-in, account menu, and the gateway to the API                     |
| `src/features/landing/`  | Content of the public page                                                     |
| `src/features/services/` | Catalog of the applications, with the drawing, the progress, and the table     |
| `src/features/shell/`    | Header, navigation, and footer                                                 |
| `src/shared/config/`     | Identity, routes, and environment variables                                    |
| `src/shared/i18n/`       | Locales, navigation with locale, and metadata. The texts are in `messages/`    |
| `src/shared/theme/`      | Palette, typography, and component customization                               |
| `src/shared/ui/`         | Reusable components                                                            |
| `src/shared/lib/`        | Functions without interface: spreadsheet, metrics, log, and result             |
| `src/instrumentation.ts` | Checks the configuration when the server starts                                |
| `src/proxy.ts`           | Locale and session redirects                                                   |

Each feature is organized by role: `model/` has types and pure rules, `gateways/` has external access, and `components/` has the interface. A folder exists only when it has a use.

## Decisions

| Decision                                        | Reason                                                                                                           |
| :---------------------------------------------- | :--------------------------------------------------------------------------------------------------------------- |
| Folders by feature, not by file type            | Everything about a subject is together. A feature grows, changes, or leaves without touching the others          |
| Direction enforced by ESLint, file by file      | The architecture does not depend on memory or on review, and a relative path does not get around it              |
| Heavy components with their own entry           | The landing page used to download the table without showing it. `services/table.ts` keeps it out                 |
| Ports and adapters only at the edge             | The gateways isolate the API. A complete hexagonal architecture belongs to the API, which has the business rules |
| Server components by default                    | Less JavaScript in the browser. Public pages are static                                                          |
| The browser never calls the API                 | The token and the address of the API stay on the server                                                          |
| Gateways with an HTTP and a sample version      | The interface evolves before the API, and the same contract serves both                                          |
| One theme, with CSS variables                   | The server delivers both schemes, without flicker and without duplicated code                                    |
| Table and spreadsheet libraries behind one file | They are the libraries that change the most. Replacing one of them does not reach the screens                    |
| Zod for forms, API, and environment             | One validation library, which also produces the types                                                            |
| Expected failures as values (`Result`)          | TypeScript makes the caller handle them                                                                          |
| TypeScript 6.0, not 7                           | `typescript-eslint` and `eslint-config-next` do not support version 7 yet                                        |
| CSP with `'unsafe-inline'`                      | Emotion and the theme script are inline. A nonce per request would make the public pages dynamic                 |

## Data flow

1. `src/proxy.ts` adds the locale and, by the expiration of the session, chooses between the private area and sign-in. It does not check the signature.
2. The layout of `(private)` asks for the profile through `getCurrentProfile`. If the API refuses the session, the person goes to sign-in with `?reason=session-expired`.
3. In sign-in, the form validates with Zod and calls a server action. The action validates again, calls the gateway, and writes the `HttpOnly` cookie.
4. The gateway turns each answer of the API into a stable code, such as `invalidCredentials`. The interface translates the code.

## API contract

`my-portfolio-api` does not exist yet. What the interface expects is in [auth-api.md](../../specs/001-modern-foundation/contracts/auth-api.md). The contract is provisional and will be reviewed when the API is specified.

Without `API_URL`, `sample-auth-gateway.ts` answers in place of the API, and the interface shows **Sample account**. In development this is the default. In production it has to be chosen with `SAMPLE_ACCOUNT=true`: without it and without `API_URL`, `src/instrumentation.ts` stops the start, every page answers 500, and the reason is in the log.

When the API fails, `logger.ts` writes one line of JSON with the path and the status.

## Development environment

`.devcontainer/devcontainer.json` describes the environment, and the same file works in Visual Studio Code and in any tool that supports the [Dev Container specification](https://containers.dev).

| Choice                                          | Reason                                                                                                                                                                                                                         |
| :---------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Ready-made image, without a Dockerfile          | Microsoft maintains it, with Node.js, Git, and a user without privileges. Yarn comes from `packageManager`                                                                                                                     |
| `node_modules` and `.next` in volumes           | On Windows, folders with thousands of small files are slow when shared. The libraries are also compiled for Linux                                                                                                              |
| Image fixed by version and digest               | Everyone uses the same Node.js and the same tools. The update is a deliberate change, made by hand                                                                                                                             |
| Container and volumes with fixed names          | They are written in the file, and not taken from the folder, so a clone in any folder gets the same ones: container `<project>`, `vscode-state-<project>` for the home folder, and `<project>-<content>` for the other volumes |
| Polling every second (`WATCH_POLL_INTERVAL_MS`) | Changes made by a program on Windows do not send events to the container                                                                                                                                                       |
| Development separate from the `Dockerfile`      | The `Dockerfile` is only for production, and its image has neither tools nor source code                                                                                                                                       |

Because the names are fixed, a second clone on the same computer conflicts with the first one: remove the first container, even a stopped one, before opening the second. A new application created from this one changes `my-portfolio-gui` in `devcontainer.json`.

To reach an API that runs directly on the computer, use `http://host.docker.internal:<port>` in `API_URL`.

## Updating the libraries

1. Dependabot opens the pull requests, and CI runs every gate.
2. `no-deprecated` shows in the lint what will stop working in the next major version.
3. Libraries with their own vocabulary have one point of contact: `data-table.tsx` and `table-export.tsx` for the table, `spreadsheet.ts` for Excel, `metrics.ts` for Prometheus, and `session.ts` and the sample gateway for JWT.
4. To leave TypeScript 6.0, check the versions supported by `typescript-eslint`, change the version in `package.json`, and remove the limit from `.github/dependabot.yml`.

## Technical debt

| Debt                                                                                                                     | Where          | Rule |
| :----------------------------------------------------------------------------------------------------------------------- | :------------- | :--- |
| Translation to es-ES not reviewed by a fluent person                                                                     | `messages/`    | 12   |
| LCP, INP, and CLS not measured on a public address                                                                       | Public pages   | 10   |
| ESLint 10 is newer than the version declared by some plugins of `eslint-config-next`. It works, and Yarn shows a warning | `package.json` | 02   |

## Provenance of media and third-party code

| Item                                                                   | Source                    | License                         |
| :--------------------------------------------------------------------- | :------------------------ | :------------------------------ |
| Logo, `src/app/icon.svg`, `src/app/apple-icon.png`, and `public/*.png` | Created for my-portfolio  | Own work                        |
| `docs/images/landing.png`                                              | Screenshot of the project | Own work                        |
| Archivo font, downloaded by `next/font` during the build               | Google Fonts              | SIL Open Font License 1.1       |
| Interface icons                                                        | `@mui/icons-material`     | MIT, as declared by the package |
