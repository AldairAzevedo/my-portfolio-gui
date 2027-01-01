# Contract: Authentication

Provisional contract with my-portfolio-api, which does not exist yet. In the code, it is `AuthGateway`, in `src/features/auth/gateways/auth-gateway.ts`.

- **Address:** `API_URL`. Only the server of the GUI calls it.
- **Time limit:** `API_TIMEOUT_MS`.
- **Session:** JWT with `exp`. The API signs and checks it. The GUI only reads the expiration.
- **Authentication:** the routes that require the session receive `Authorization: Bearer <jwt>`.

## `POST /sessions`

```json
{ "email": "name@example.com", "password": "…" }
```

Success: status 201.

```json
{ "token": "<jwt>" }
```

The GUI keeps the token in the `my-portfolio-token` cookie: `HttpOnly`, `Secure` in production, and `SameSite=Lax`.

The password travels over HTTPS, without additional encryption, and the API keeps only its hash.

| Answer                                       | Code in the GUI      |
| :------------------------------------------- | :------------------- |
| Status 401                                   | `invalidCredentials` |
| Status 403                                   | `inactiveAccount`    |
| Status 5xx, no answer, or time limit reached | `serviceUnavailable` |
| Anything else                                | `unexpected`         |

The API answers 401 both for an unknown email and for a wrong password, so that nobody finds out who has an account.

## `GET /profile`

Requires the session.

```json
{ "name": "Alex Rivera" }
```

| Answer                                       | Code in the GUI      | Effect                                 |
| :------------------------------------------- | :------------------- | :------------------------------------- |
| Status 401                                   | `unauthorized`       | Sign-in, with the session ended notice |
| Status 5xx, no answer, or time limit reached | `serviceUnavailable` | Error screen, with a new attempt       |
| Another format                               | `unexpected`         | Error screen, with a new attempt       |

## `DELETE /sessions/current`

Requires the session. Success: status 204. The GUI removes its own cookie whatever the answer is.
