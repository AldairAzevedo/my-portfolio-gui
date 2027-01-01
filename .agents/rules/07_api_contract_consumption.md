---
id: "07"
title: "API Contract Consumption"
description: "How the GUI consumes responses, errors, session, and configuration from the other microservices."
trigger: glob
globs: "src/features/**, src/shared/config/**"
applies_to:
  - planner
  - executor
  - auditor
---

# 07. API Contract Consumption

## 1. Purpose

Allow the GUI and the other microservices to evolve in parallel, with explicit contracts.

## 2. Scope

- **Paths:** gateways, schemas, server actions, and configuration.
- **Roles:** `planner`, `executor`, and `auditor`.
- **Out of scope:** implementation of the API.

## 3. Normative Guidelines

### 3.1 Contract before integration

Every new integration MUST have its contract in `specs/<NNN>-<slug>/contracts/`: method, route, input, output, errors, and authentication.

### 3.2 Addresses and timeout

The address may have a path, such as `/v1`, and the gateway keeps it. URL and timeout come from validated environment variables. A hardcoded address is prohibited.

### 3.3 Responses and errors

- The gateway validates the external response with Zod and converts it to the types in `model/`. Screens do not know the API envelope.
- Expected failures are values, with `Result` from `src/shared/lib/result.ts`. Exceptions are for the unexpected.
- Errors are converted to stable codes, and the GUI translates the code. Text coming from the API is never shown nor used as a translation key.
- 401 leads to sign-in, 403 reports a lack of permission, and a network failure allows retrying.

### 3.4 Routes and cancellation

- Resources use plural nouns in `kebab-case`.
- An answer outside of the contract is recorded with `logError`, because it is a defect of one of the two sides.
- Every request has a time limit, from `API_TIMEOUT_MS`.
- Automatic retry only for idempotent operations.

### 3.5 Sample data

While the API does not exist, a sample gateway with the same interface provides fictitious data, identified as sample in the interface. It is active only when `API_URL` is empty and the sample account is on: `SAMPLE_ACCOUNT=true`, or by default in development.

## 4. Positive Examples (Good) vs Anti-patterns (Bad)

- **✅ Good:** the gateway validates and isolates the envelope.

```ts
const body = profileSchema.safeParse(await readJson(response));
return body.success ? success({ name: body.data.name }) : failure("unexpected");
```

- **🚫 Bad:** the screen knows the external structure and trusts it.

```tsx
<Avatar alt={(response as ApiResponse).data.user.name} />
```

## 5. Auditor Checklist

- [ ] The contract exists in `specs/` before the integration.
- [ ] There is no hardcoded service address.
- [ ] Screens do not access the response envelope.
- [ ] Responses are validated before use.
- [ ] Sample data is identified.

## 6. Cross-References

- [`01_frontend_architecture.md`](./01_frontend_architecture.md)
- [`06_client_security_shielding.md`](./06_client_security_shielding.md)
- [`12_i18n_internationalization_standards.md`](./12_i18n_internationalization_standards.md)
