---
id: "06"
title: "Client Security Shielding"
description: "Secrets, session, authorization, personal data, and untrusted content in the browser."
trigger: glob
globs: "src/**, next.config.ts, Dockerfile, .env.example"
applies_to:
  - planner
  - executor
  - auditor
---

# 06. Client Security Shielding

## 1. Purpose

Prevent the GUI from exposing secrets or treating the browser as a trusted place.

## 2. Scope

- **Paths:** client code, server code of the GUI, Next.js configuration, and Docker.
- **Roles:** `planner`, `executor`, and `auditor`.
- **Out of scope:** internal security of the API.

## 3. Normative Guidelines

### 3.1 Secrets

- Variables are read only in `src/shared/config/env.ts`, which validates them and is `server-only`. ESLint refuses `process.env` in the rest of `src/`, except in `instrumentation.ts`. Modules that handle secrets or the session import `server-only` too.
- Everything that starts with `NEXT_PUBLIC_` is public and must NOT hold a secret.
- Secrets exist only on the server and come from the environment. `.env.example` contains only names and fictitious values.
- Build secrets use the Docker secrets mechanism, without copying `.env` into the image.

### 3.2 Session and password

- The browser does not call the API. Server actions and server components call it and send the session.
- The session travels in an `HttpOnly`, `Secure`, and `SameSite` cookie. A token in `localStorage` or `sessionStorage` is prohibited.
- The password goes over HTTPS and is handled only by the API.

### 3.3 Authorization

Decoding a token in the client or in `src/proxy.ts` is for navigation only. Authorization MUST be done in the API.

The layout of `(private)` checks the session for navigation. Code that reads private data also calls `getCurrentProfile`, because a layout does not run again on every navigation.

The sample account is never assumed in production: without `API_URL`, the server only answers with `SAMPLE_ACCOUNT=true`.

### 3.4 Untrusted content

- `dangerouslySetInnerHTML` only with sanitized content and a justification in the plan.
- External links opened in a new tab use `rel="noopener noreferrer"`.
- Responses from other services and the input of server actions are validated with a schema.
- URLs coming from data are validated before use.
- Exported spreadsheets write text as text, never as a formula.

### 3.5 Headers and personal data

- Security headers, including the Content Security Policy, live in `next.config.ts` and must not be removed or loosened.
- `/api/metrics` answers only with `METRICS_TOKEN`, and labels have no personal data.
- Failures of other services are recorded with `logError`, from `src/shared/lib/logger.ts`, with the path and the status. The message of the error stays out.
- Personal data, tokens, and passwords do not appear in logs, URLs, metrics, or error messages.

## 4. Positive Examples (Good) vs Anti-patterns (Bad)

- **✅ Good:** secret read on the server.

```ts
const { metricsToken } = getEnv();
```

- **🚫 Bad:** secret sent to the browser.

```ts
const key = process.env.NEXT_PUBLIC_SECRET;
```

## 5. Auditor Checklist

- [ ] `process.env` with configuration is read only in `env.ts`.
- [ ] No secret uses the `NEXT_PUBLIC_` prefix.
- [ ] There is no token in `localStorage` or `sessionStorage`.
- [ ] The API remains responsible for authorization.
- [ ] Logs and errors do not expose personal data.

## 6. Cross-References

- [`02_quality_security.md`](./02_quality_security.md)
- [`07_api_contract_consumption.md`](./07_api_contract_consumption.md)
- [`11_content_provenance_shielding.md`](./11_content_provenance_shielding.md)
