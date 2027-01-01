import { expect, it } from "vitest";

import { getInitials } from "./initials";

it.each([
  ["Alex Rivera", "AR"],
  ["  alex  de souza rivera ", "AR"],
  ["Alex", "A"],
  ["홍길동", "홍"],
  ["", ""],
])("gets the initials of %j", (name, initials) => {
  expect(getInitials(name)).toBe(initials);
});
