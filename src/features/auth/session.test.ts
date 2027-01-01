import { UnsecuredJWT } from "jose";
import { describe, expect, it } from "vitest";

import { isSessionActive } from "./session";

const now = new Date("2026-01-01T12:00:00Z");

const createToken = (expiration: string) =>
  new UnsecuredJWT({}).setExpirationTime(new Date(expiration)).encode();

describe("isSessionActive", () => {
  it("accepts a token that has not expired", () => {
    expect(isSessionActive(createToken("2026-01-01T12:00:01Z"), now)).toBe(
      true
    );
  });

  it.each([
    ["an expired token", createToken("2026-01-01T12:00:00Z")],
    ["a token without expiration", new UnsecuredJWT({}).encode()],
    ["an invalid token", "invalid"],
    ["no token", undefined],
  ])("refuses %s", (_case, token) => {
    expect(isSessionActive(token, now)).toBe(false);
  });
});
