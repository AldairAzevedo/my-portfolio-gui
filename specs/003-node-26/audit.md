# Audit: Node.js 26

**Date**: 2027-01-01 | **Verdict**: APPROVED, after the corrections below

Audit in solo mode: Claude implemented and audited, so it was not independent. Each conclusion has evidence.

## Problems found and corrected

| No. | Problem                                                                                   | Evidence                                                                         | Correction                                            |
| :-- | :---------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------- | :---------------------------------------------------- |
| 1   | The image of Node.js 26 has no Corepack, so the pull request of Dependabot would break it | `node:26-slim` has only `node`, `npm`, and `npx`, and CI did not build the image | Corepack from npm, and the job `image` in CI          |
| 2   | In the Dev Container, the installation of Corepack failed, because `pnpm` already exists  | `npm error EEXIST`                                                               | Installed in `/usr/local`, where there is no conflict |

## Requirements

| Requirement    | Evidence                                                             |
| :------------- | :------------------------------------------------------------------- |
| FR-001, SC-001 | Node.js 26 in the 5 places, and no configuration mentions version 24 |
| FR-002         | Schedule of the Node.js project: LTS since October 28, 2026          |
| FR-003         | The image was built and opened `/pt-BR` with status 200              |
| FR-004         | Major versions ignored in `dependabot.yml`                           |
| SC-002         | `yarn verify` and 16 end-to-end tests passed on Node.js 26           |

## Not verified

- The new workflow on GitHub, before the push
