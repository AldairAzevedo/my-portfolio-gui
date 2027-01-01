import { expect, it, vi } from "vitest";

import { logError } from "./logger";

it("writes one JSON object per line", () => {
  const write = vi.spyOn(process.stderr, "write").mockReturnValue(true);

  logError("api_request_failed", { path: "profile", status: 503 });

  const line = String(write.mock.lastCall?.[0]);
  expect(line.endsWith("\n")).toBe(true);
  expect(JSON.parse(line)).toMatchObject({
    level: "error",
    event: "api_request_failed",
    path: "profile",
    status: 503,
  });
  write.mockRestore();
});
