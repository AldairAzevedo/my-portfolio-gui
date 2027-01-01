import { UnsecuredJWT } from "jose";
import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";

import proxy from "./proxy";

const ORIGIN = "http://localhost:3333";
const activeToken = new UnsecuredJWT({}).setExpirationTime("1h").encode();

const visit = (path: string, token?: string) => {
  const headers = token ? { cookie: `my-portfolio-token=${token}` } : {};
  const response = proxy(new NextRequest(`${ORIGIN}${path}`, { headers }));
  return response.headers.get("location")?.replace(ORIGIN, "");
};

describe("without a session", () => {
  it.each([
    ["/pt-BR/home", "/pt-BR/sign-in"],
    ["/es-ES/services", "/es-ES/sign-in"],
    ["/pt-BR", undefined],
    ["/pt-BR/sign-in", undefined],
    ["/pt-BR/unknown", undefined],
    ["/", "/en-US"],
  ])("%s goes to %s", (path, target) => {
    expect(visit(path)).toBe(target);
  });

  it("treats an invalid token as no session", () => {
    expect(visit("/en-US/home", "invalid")).toBe("/en-US/sign-in");
  });
});

describe("with a session", () => {
  it.each([
    ["/pt-BR/home", undefined],
    ["/pt-BR/sign-in", "/pt-BR/home"],
    ["/pt-BR/sign-in?reason=session-expired", undefined],
  ])("%s goes to %s", (path, target) => {
    expect(visit(path, activeToken)).toBe(target);
  });
});
