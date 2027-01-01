import "server-only";

import { cookies } from "next/headers";
import { cache } from "react";

import { type Result, failure } from "@/shared/lib/result";

import { getAuthGateway } from "./gateways";
import type { ProfileError } from "./model/errors";
import type { Profile } from "./model/profile";
import { SESSION_COOKIE } from "./session";

export { isSampleMode } from "./gateways";

/** Throws when there is neither an API nor the sample account. */
export const checkAuthConfiguration = () => {
  getAuthGateway();
};

/** Profile of the signed-in person, requested once per render. */
export const getCurrentProfile = cache(
  async (): Promise<Result<Profile, ProfileError>> => {
    const token = (await cookies()).get(SESSION_COOKIE)?.value;
    return token
      ? await getAuthGateway().getProfile(token)
      : failure("unauthorized");
  }
);
