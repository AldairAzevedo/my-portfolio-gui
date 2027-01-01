"use server";

import { cookies } from "next/headers";

import { getEnv } from "@/shared/config/env";
import { getMetrics } from "@/shared/lib/metrics";
import { type Result, failure, success } from "@/shared/lib/result";

import { getAuthGateway } from "./gateways";
import { type Credentials, credentialsSchema } from "./model/credentials";
import type { SignInError } from "./model/errors";
import { SESSION_COOKIE, getSessionExpiration } from "./session";

const authenticate = async (
  credentials: Credentials
): Promise<Result<null, SignInError>> => {
  // An action is a public endpoint, so the input is validated again.
  const input = credentialsSchema.safeParse(credentials);
  if (!input.success) return failure("invalidCredentials");

  const session = await getAuthGateway().signIn(input.data);
  if (!session.ok) return session;

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, session.value, {
    httpOnly: true,
    secure: getEnv().isProduction,
    sameSite: "lax",
    path: "/",
    expires: getSessionExpiration(session.value),
  });
  return success(null);
};

export const signIn = async (credentials: Credentials) => {
  const result = await authenticate(credentials);
  getMetrics().signIns.inc({ result: result.ok ? "success" : result.error });
  return result;
};

export const signOut = async () => {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  cookieStore.delete(SESSION_COOKIE);
  if (token) await getAuthGateway().signOut(token);
};
