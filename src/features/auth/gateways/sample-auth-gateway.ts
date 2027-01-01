import { UnsecuredJWT } from "jose";

import { failure, success } from "@/shared/lib/result";

import { SAMPLE_CREDENTIALS } from "../model/sample-account";
import type { AuthGateway } from "./auth-gateway";

const SAMPLE_PROFILE = { name: "Alex Rivera" };

/** Same contract as the API, with fictitious data and no network. */
export const sampleAuthGateway: AuthGateway = {
  signIn: ({ email, password }) => {
    const isSampleAccount =
      email === SAMPLE_CREDENTIALS.email &&
      password === SAMPLE_CREDENTIALS.password;
    if (!isSampleAccount) {
      return Promise.resolve(failure("invalidCredentials"));
    }

    const token = new UnsecuredJWT({ sample: true })
      .setExpirationTime("1h")
      .encode();
    return Promise.resolve(success(token));
  },
  signOut: () => Promise.resolve(),
  getProfile: () => Promise.resolve(success(SAMPLE_PROFILE)),
};
