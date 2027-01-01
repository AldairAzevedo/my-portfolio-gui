# my-portfolio-gui

Web interface of **my-portfolio**, the portfolio of [Aldair Azevedo](https://www.linkedin.com/in/aldair-azevedo/), made of independent applications. This one sets the standard for the others and also serves as a template for new projects.

![Landing page: the applications of the project drawn as currents that run side by side](docs/images/landing.png)

> **Status:** in development. The API does not exist yet, so the interface offers a sample account to explore the internal area.

## What it does

- Public page and internal area in 3 languages: pt-BR, en-US, and es-ES
- Light and dark themes, delivered by the server without flicker
- Sign-in with an `HttpOnly` session, handled only on the server
- Table with search, filters, column selection, and Excel export
- Metrics in the Prometheus format, protected by a token

## Technologies

| Purpose              | Technology                                                       |
| :------------------- | :--------------------------------------------------------------- |
| Framework            | Next.js 16, React 19, and TypeScript 6                           |
| Interface            | MUI 9, MUI X Data Grid, and Emotion                              |
| Forms and validation | React Hook Form and Zod                                          |
| Internationalization | next-intl                                                        |
| Tests                | Vitest, Testing Library, Playwright, and axe                     |
| Quality              | typescript-eslint (strict), Prettier, Knip, SonarQube, and Husky |
| Delivery             | Docker, GitHub Actions, and Dependabot                           |

## Getting started

The project runs in a [Dev Container](https://containers.dev), with the right versions of Node.js and Yarn. Nothing else has to be installed on the computer.

Requirements: [Docker Desktop](https://www.docker.com/products/docker-desktop/), running, and [Visual Studio Code](https://code.visualstudio.com) with the [Dev Containers](https://marketplace.visualstudio.com/items?itemName=ms-vscode-remote.remote-containers) extension.

1. Open this folder in Visual Studio Code.
2. Press `F1` and choose **Dev Containers: Reopen in Container**. The first time takes a few minutes, to download the image and install the dependencies.
3. In the terminal of the editor, start the application:

```sh
yarn dev
```

The browser opens at [http://localhost:3333](http://localhost:3333). Choose **Sign in**, and then **Use sample account**.

The container, the volumes, and the port have fixed names, so they are the same on any computer. Port 3333 has to be free.

Optional: the Dev Containers extension also creates a volume called `vscode`, shared by all projects. To avoid it, add `"dev.containers.cacheVolume": false` to your user settings in Visual Studio Code. This setting belongs to the editor and cannot be set by the project.

Run every command of this page, and the Git commits, in that terminal: the commit hooks need Node.js and Yarn.

<details>
<summary>Without a container</summary>

Install Node.js 26 and [Corepack](https://yarnpkg.com/corepack), which installs the right version of Yarn.

```sh
npm install --global corepack
yarn install
yarn dev
```

</details>

### Environment variables

All of them are optional. To change one, copy `.env.example` to `.env`. They are validated at the start and never reach the browser.

| Variable         | Use                                                                                                            |
| :--------------- | :------------------------------------------------------------------------------------------------------------- |
| `API_URL`        | Address of my-portfolio-api. Empty: see `SAMPLE_ACCOUNT`                                                       |
| `SAMPLE_ACCOUNT` | `true` opens the internal area with sample data, without an API. Default: on in development, off in production |
| `API_TIMEOUT_MS` | Time limit of each request to the API. Default: `10000`                                                        |
| `SITE_URL`       | Public address, for canonical URLs, sitemap, and sharing. Read at build time                                   |
| `METRICS_TOKEN`  | Token of `GET /api/metrics`, with 16 characters or more. Empty: answers 404                                    |

### Production image

Run it outside the dev container:

```sh
docker build --build-arg SITE_URL=https://www.example.com -t my-portfolio-gui .
docker run --rm -p 3333:3333 -e SAMPLE_ACCOUNT=true my-portfolio-gui
```

## Structure

```text
src/
├── app/         Routes, layouts, and metadata. Composes the features
├── features/    One folder per business subject
│   ├── auth/        Session, sign-in, and account
│   ├── landing/     Public page
│   ├── services/    Applications of my-portfolio
│   └── shell/       Header, menu, and footer
├── shared/      Configuration, locales, theme, and reusable components
├── instrumentation.ts  Configuration check at the start
└── proxy.ts     Locale and session redirects
messages/        Texts in the 3 languages
e2e/             End-to-end and accessibility tests
```

Dependencies go in one direction, `app → features → shared`, and ESLint refuses the opposite. The reasons are in [Concepts and architecture](docs/architecture/core_concepts.md).

## Scripts

| Script          | Description                                                                                               |
| :-------------- | :-------------------------------------------------------------------------------------------------------- |
| `yarn dev`      | Development server                                                                                        |
| `yarn build`    | Production build                                                                                          |
| `yarn start`    | Production server, after the build. Needs `API_URL` or `SAMPLE_ACCOUNT`                                   |
| `yarn verify`   | Governance, types, lint, formatting, unused code, unit tests with coverage, and build                     |
| `yarn test`     | Unit tests, rerun at every change                                                                         |
| `yarn test:e2e` | End-to-end tests. Needs the build and, once per container, `yarn playwright install --with-deps chromium` |
| `yarn format`   | Formats the files                                                                                         |

## SonarQube

The Dev Container installs the SonarQube extension, which shows the problems while you type. For the complete analysis, import the repository in [SonarQube Cloud](https://sonarcloud.io), turn off the automatic analysis there, and create the `SONAR_TOKEN` secret on GitHub. CI then sends the code and the coverage. `sonar-project.properties` has the configuration.

## Using it as a template

1. Change the identity in `src/shared/config/site.ts`.
2. Change the colors in `src/shared/theme/palette.ts` and the typography in `typography.ts`.
3. Change the drawing in `src/shared/ui/logo.tsx`, the icons in `src/app/` and `public/`, and the colors in `src/app/manifest.ts` and `global-error.tsx`.
4. Change the texts in `messages/` and the locales in `src/shared/i18n/routing.ts` and `request.ts`.
5. Remove the features that do not apply from `src/features/`, with their routes.
6. Change `my-portfolio-gui` in `.devcontainer/devcontainer.json` and `package.json`, and the keys in `sonar-project.properties`, to the name of the new application.

## Documentation

- [Concepts and architecture](docs/architecture/core_concepts.md)
- [Visual identity](docs/design/brand_identity.md)
- [Guidelines for AI agents](AGENTS.md)
- [Development flow with Spec-Kit](docs/agent/spec_kit_guide.md)
- [Security](SECURITY.md)

## License

[MIT](LICENSE)

## Author

Aldair Azevedo: [Website](https://www.aldairazevedo.com) · [LinkedIn](https://www.linkedin.com/in/aldair-azevedo/) · [GitHub](https://github.com/AldairAzevedo)
