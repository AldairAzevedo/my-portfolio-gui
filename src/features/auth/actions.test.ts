import { beforeEach, describe, expect, it, vi } from "vitest";

import { failure, success } from "@/shared/lib/result";

import { signIn, signOut } from "./actions";
import { sampleAuthGateway } from "./gateways/sample-auth-gateway";
import { SAMPLE_CREDENTIALS } from "./model/sample-account";
import { SESSION_COOKIE, isSessionActive } from "./session";

const cookieStore = vi.hoisted(() => ({
  get: vi.fn<(name: string) => { value: string } | undefined>(),
  set: vi.fn<(name: string, value: string, options: object) => void>(),
  delete: vi.fn<(name: string) => void>(),
}));

vi.mock("next/headers", () => ({
  cookies: () => Promise.resolve(cookieStore),
}));

beforeEach(() => {
  vi.stubEnv("API_URL", "");
  vi.stubEnv("SAMPLE_ACCOUNT", "true");
});

describe("signIn", () => {
  it("keeps the session in a cookie that scripts cannot read", async () => {
    await expect(signIn(SAMPLE_CREDENTIALS)).resolves.toEqual(success(null));

    const [name, token, options] = cookieStore.set.mock.lastCall ?? [];
    expect(name).toBe(SESSION_COOKIE);
    expect(isSessionActive(token)).toBe(true);
    expect(options).toMatchObject({ httpOnly: true, sameSite: "lax" });
  });

  it("sends the cookie only over HTTPS in production", async () => {
    vi.stubEnv("NODE_ENV", "production");

    await signIn(SAMPLE_CREDENTIALS);

    expect(cookieStore.set.mock.lastCall?.[2]).toMatchObject({ secure: true });
  });

  it.each([
    { email: "alex@example.com", password: "wrong" },
    { email: "not an email", password: "" },
  ])("refuses %o", async credentials => {
    await expect(signIn(credentials)).resolves.toEqual(
      failure("invalidCredentials")
    );
    expect(cookieStore.set).not.toHaveBeenCalled();
  });
});

describe("signOut", () => {
  it("ends the session here and in the API", async () => {
    const endSession = vi.spyOn(sampleAuthGateway, "signOut");
    cookieStore.get.mockReturnValueOnce({ value: "token" });

    await signOut();

    expect(cookieStore.delete).toHaveBeenCalledWith(SESSION_COOKIE);
    expect(endSession).toHaveBeenCalledWith("token");
  });

  it("removes the cookie even when there is no session", async () => {
    const endSession = vi.spyOn(sampleAuthGateway, "signOut");

    await signOut();

    expect(cookieStore.delete).toHaveBeenCalledWith(SESSION_COOKIE);
    expect(endSession).not.toHaveBeenCalled();
  });
});
