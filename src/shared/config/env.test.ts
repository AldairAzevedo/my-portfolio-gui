import { describe, expect, it } from "vitest";

import { parseEnv } from "./env";

describe("parseEnv", () => {
  it("uses the defaults when the variables are empty", () => {
    expect(parseEnv({ API_URL: "", METRICS_TOKEN: "" })).toEqual({
      apiUrl: undefined,
      isProduction: false,
      sampleAccount: false,
      apiTimeoutMs: 10_000,
      siteUrl: "http://localhost:3333",
      metricsToken: undefined,
    });
  });

  it("offers the sample account by itself only in development", () => {
    const development = { NODE_ENV: "development" };

    expect(parseEnv(development).sampleAccount).toBe(true);
    expect(
      parseEnv({ ...development, SAMPLE_ACCOUNT: "false" }).sampleAccount
    ).toBe(false);
  });

  it("converts the values", () => {
    const env = parseEnv({
      API_URL: "https://api.example.com",
      API_TIMEOUT_MS: "500",
      SAMPLE_ACCOUNT: "true",
    });

    expect(env).toMatchObject({
      apiUrl: "https://api.example.com",
      apiTimeoutMs: 500,
      sampleAccount: true,
    });
  });

  it.each([
    { API_URL: "not an address" },
    { API_TIMEOUT_MS: "-1" },
    { METRICS_TOKEN: "short" },
    { SAMPLE_ACCOUNT: "maybe" },
  ])("refuses %o", source => {
    expect(() => parseEnv(source)).toThrow();
  });
});
