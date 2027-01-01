import { beforeEach, describe, expect, it, vi } from "vitest";

import { failure } from "@/shared/lib/result";

import {
  checkAuthConfiguration,
  getCurrentProfile,
  isSampleMode,
} from "./server";

const cookieStore = vi.hoisted(() => ({
  get: vi.fn<(name: string) => { value: string } | undefined>(),
}));

vi.mock("next/headers", () => ({
  cookies: () => Promise.resolve(cookieStore),
}));

beforeEach(() => {
  vi.stubEnv("API_URL", "");
  vi.stubEnv("SAMPLE_ACCOUNT", "true");
});

describe("getCurrentProfile", () => {
  it("requires a session", async () => {
    await expect(getCurrentProfile()).resolves.toEqual(failure("unauthorized"));
  });

  it("returns the profile of the session", async () => {
    cookieStore.get.mockReturnValueOnce({ value: "token" });

    await expect(getCurrentProfile()).resolves.toMatchObject({ ok: true });
  });
});

describe("sample mode", () => {
  it("is on when it is chosen and there is no API", () => {
    expect(isSampleMode()).toBe(true);
  });

  it("gives way to the API", () => {
    vi.stubEnv("API_URL", "https://api.example.com");

    expect(isSampleMode()).toBe(false);
    expect(checkAuthConfiguration).not.toThrow();
  });

  it("is never assumed in production", () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("SAMPLE_ACCOUNT", "");

    expect(isSampleMode()).toBe(false);
    expect(checkAuthConfiguration).toThrow(/Set API_URL/);
  });
});
