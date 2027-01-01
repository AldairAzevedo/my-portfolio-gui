# Implementation Plan: Node.js 26

**Date**: 2027-01-01 | **Spec**: [spec.md](./spec.md)

## Summary

Move every place to Node.js 26 in one change. It has been LTS since October 2026, and it receives support until April 2029.

## Decisions

| Need                  | Choice                                                | Alternative refused and reason                                                                                  |
| :-------------------- | :---------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------- |
| Yarn without Corepack | Install `corepack` from npm, in a fixed version       | Yarn inside the repository: a generated file of some megabytes. Node.js stopped bringing Corepack in version 25 |
| Check of the image    | Job `image` in CI, which builds it and opens a page   | Only the tests: they passed in the pull request that would have broken the image, because CI did not build it   |
| Next major versions   | Dependabot ignores them for Node.js and for its types | One pull request for each place: each one would leave the project with two versions                             |
| Cache of CI           | None                                                  | The cache of `setup-node`: it needs Yarn before Node.js is installed, and would save only some seconds          |

## Constitution Check

| Principle                     | Result | How                                                         |
| :---------------------------- | :----- | :---------------------------------------------------------- |
| II. Clean provenance          | Pass   | Official images, and no code of third parties               |
| III. Quality gates            | Pass   | One more check in CI                                        |
| IV. Mandatory tests           | Pass   | The same tests, on the new version, and the image is opened |
| IX. Reusable by configuration | Pass   | Versions fixed in the repository                            |

The other principles are not affected: no code of the application changed.

## Next update of Node.js

Change these together: `.devcontainer/devcontainer.json` (version and digest), `Dockerfile`, `.github/workflows/ci.yml`, and, in `package.json`, `engines` and `@types/node`. The README mentions the version too.
