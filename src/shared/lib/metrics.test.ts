import { expect, it } from "vitest";

import { getMetrics } from "./metrics";

it("keeps one registry per process", async () => {
  getMetrics().signIns.inc({ result: "success" });

  expect(getMetrics()).toBe(getMetrics());
  await expect(getMetrics().registry.metrics()).resolves.toContain(
    'sign_in_attempts_total{result="success"} 1'
  );
});
