import { beforeEach, expect, it, vi } from "vitest";

import { register } from "./instrumentation";

beforeEach(() => {
  vi.stubEnv("API_URL", "");
  vi.stubEnv("SAMPLE_ACCOUNT", "false");
});

it("stops the server that has no API and no sample account", async () => {
  vi.stubEnv("NEXT_RUNTIME", "nodejs");

  await expect(register()).rejects.toThrow("Set API_URL");
});

it("does nothing outside of the Node.js server", async () => {
  vi.stubEnv("NEXT_RUNTIME", "edge");

  await expect(register()).resolves.toBeUndefined();
});
