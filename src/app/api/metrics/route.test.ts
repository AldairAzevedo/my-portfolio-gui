import { expect, it, vi } from "vitest";

import { GET } from "./route";

const TOKEN = "a-token-only-for-tests";

const request = (authorization?: string) =>
  GET(
    new Request("https://example.com/api/metrics", {
      headers: authorization ? { authorization } : {},
    })
  );

it("does not exist without a token in the configuration", async () => {
  vi.stubEnv("METRICS_TOKEN", "");

  expect(await request(`Bearer ${TOKEN}`)).toHaveProperty("status", 404);
});

it.each([undefined, "Bearer wrong", TOKEN])(
  "refuses the authorization %j",
  async authorization => {
    vi.stubEnv("METRICS_TOKEN", TOKEN);

    expect(await request(authorization)).toHaveProperty("status", 401);
  }
);

it("gives the metrics to whoever has the token", async () => {
  vi.stubEnv("METRICS_TOKEN", TOKEN);

  const response = await request(`Bearer ${TOKEN}`);

  expect(response.status).toBe(200);
  expect(response.headers.get("Content-Type")).toContain("text/plain");
  await expect(response.text()).resolves.toContain("sign_in_attempts_total");
});
