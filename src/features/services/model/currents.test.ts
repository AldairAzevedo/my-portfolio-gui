import { expect, it } from "vitest";

import { getCurrentPaths } from "./currents";

it("starts each current at its row and keeps the distance at the exit", () => {
  expect(
    getCurrentPaths({ count: 2, rowHeight: 60, gap: 10, exit: 0 })
  ).toEqual([
    "M0 30C380 30 420 -5 760 -5H1000",
    "M0 90C380 90 420 5 760 5H1000",
  ]);
});
