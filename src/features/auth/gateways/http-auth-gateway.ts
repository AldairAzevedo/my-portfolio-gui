import "server-only";

import { z } from "zod";

import { logError } from "@/shared/lib/logger";
import { failure, success } from "@/shared/lib/result";

import type { SignInError } from "../model/errors";
import type { AuthGateway } from "./auth-gateway";

interface HttpAuthGatewayOptions {
  apiUrl: string;
  timeoutMs: number;
}

const sessionSchema = z.object({ token: z.string().min(1) });

const profileSchema = z.object({ name: z.string() });

const reportUnexpected = (path: string, { status }: Response) => {
  logError("api_response_unexpected", { path, status });
  return failure("unexpected");
};

const getSignInError = ({ status }: Response): SignInError => {
  if (status >= 500) return "serviceUnavailable";
  if (status === 401) return "invalidCredentials";
  return status === 403 ? "inactiveAccount" : "unexpected";
};

const readJson = async (response: Response): Promise<unknown> => {
  try {
    return await response.json();
  } catch {
    return undefined;
  }
};

export const createHttpAuthGateway = ({
  apiUrl,
  timeoutMs,
}: HttpAuthGatewayOptions): AuthGateway => {
  // With the slash at the end, a path in the address, such as /v1, is kept.
  const baseUrl = apiUrl.endsWith("/") ? apiUrl : `${apiUrl}/`;

  /** Returns `undefined` when the API does not answer. */
  const request = async (
    path: string,
    init: RequestInit & { token?: string }
  ) => {
    const { token, ...options } = init;
    const headers = new Headers({ Accept: "application/json" });
    if (options.body) headers.set("Content-Type", "application/json");
    if (token) headers.set("Authorization", `Bearer ${token}`);

    try {
      const response = await fetch(new URL(path, baseUrl), {
        ...options,
        headers,
        cache: "no-store",
        signal: AbortSignal.timeout(timeoutMs),
      });
      if (response.status >= 500) {
        logError("api_request_failed", { path, status: response.status });
      }
      return response;
    } catch (error) {
      logError("api_request_failed", {
        path,
        reason: error instanceof Error ? error.name : "unknown",
      });
      return undefined;
    }
  };

  return {
    signIn: async credentials => {
      const response = await request("sessions", {
        method: "POST",
        body: JSON.stringify(credentials),
      });
      if (!response) return failure("serviceUnavailable");
      if (!response.ok) {
        const error = getSignInError(response);
        return error === "unexpected"
          ? reportUnexpected("sessions", response)
          : failure(error);
      }

      const body = sessionSchema.safeParse(await readJson(response));
      return body.success
        ? success(body.data.token)
        : reportUnexpected("sessions", response);
    },

    signOut: async token => {
      await request("sessions/current", { method: "DELETE", token });
    },

    getProfile: async token => {
      const response = await request("profile", { token });
      if (!response || response.status >= 500) {
        return failure("serviceUnavailable");
      }
      if (response.status === 401) return failure("unauthorized");

      const body = profileSchema.safeParse(await readJson(response));
      return body.success
        ? success({ name: body.data.name })
        : reportUnexpected("profile", response);
    },
  };
};
