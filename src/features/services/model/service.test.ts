import { expect, it } from "vitest";

import { services } from "./catalog";
import { countByStatus } from "./service";

it("counts the applications by status", () => {
  const count = countByStatus(services);

  expect(count.inDevelopment + count.planned).toBe(services.length);
  expect(countByStatus([])).toEqual({ inDevelopment: 0, planned: 0 });
});
