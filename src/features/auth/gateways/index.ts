import "server-only";

import { getEnv } from "@/shared/config/env";

import { createHttpAuthGateway } from "./http-auth-gateway";
import { sampleAuthGateway } from "./sample-auth-gateway";

export const isSampleMode = () => {
  const { apiUrl, sampleAccount } = getEnv();
  return apiUrl === undefined && sampleAccount;
};

/** Without an API, only an explicit choice opens the area to visitors. */
export const getAuthGateway = () => {
  const { apiUrl, apiTimeoutMs } = getEnv();
  if (apiUrl) return createHttpAuthGateway({ apiUrl, timeoutMs: apiTimeoutMs });
  if (isSampleMode()) return sampleAuthGateway;
  throw new Error("Set API_URL, or SAMPLE_ACCOUNT=true to use sample data.");
};
