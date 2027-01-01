import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { logError } from "@/shared/lib/logger";
import { failure, success } from "@/shared/lib/result";

import { createHttpAuthGateway } from "./http-auth-gateway";

vi.mock("@/shared/lib/logger", () => ({ logError: vi.fn() }));

const gateway = createHttpAuthGateway({
  apiUrl: "https://api.example.com",
  timeoutMs: 1000,
});
const credentials = { email: "alex@example.com", password: "secret" };
const fetchMock = vi.fn<typeof fetch>();

beforeEach(() => {
  vi.stubGlobal("fetch", fetchMock);
});

afterEach(() => {
  vi.unstubAllGlobals();
});

const getRequest = () => {
  const [url, init] = fetchMock.mock.lastCall ?? [];
  return {
    url: url instanceof URL ? url.href : url,
    headers: new Headers(init?.headers),
    init,
  };
};

describe("signIn", () => {
  it("returns the token of the session", async () => {
    fetchMock.mockResolvedValue(
      Response.json({ token: "abc.def" }, { status: 201 })
    );

    await expect(gateway.signIn(credentials)).resolves.toEqual(
      success("abc.def")
    );
    expect(getRequest().url).toBe("https://api.example.com/sessions");
    expect(getRequest().init?.method).toBe("POST");
    expect(getRequest().init?.body).toBe(JSON.stringify(credentials));
  });

  it.each([
    [401, "invalidCredentials"],
    [403, "inactiveAccount"],
    [400, "unexpected"],
    [503, "serviceUnavailable"],
  ])("converts status %i to %s", async (status, error) => {
    fetchMock.mockResolvedValue(new Response(null, { status }));

    await expect(gateway.signIn(credentials)).resolves.toEqual(failure(error));
  });

  it("reports an answer without the token", async () => {
    fetchMock.mockResolvedValue(Response.json({}, { status: 201 }));

    await expect(gateway.signIn(credentials)).resolves.toEqual(
      failure("unexpected")
    );
  });

  it("reports a body that is not JSON", async () => {
    fetchMock.mockResolvedValue(new Response("<html>", { status: 201 }));

    await expect(gateway.signIn(credentials)).resolves.toEqual(
      failure("unexpected")
    );
  });

  it("reports a network failure", async () => {
    fetchMock.mockRejectedValue(new TypeError("fetch failed"));

    await expect(gateway.signIn(credentials)).resolves.toEqual(
      failure("serviceUnavailable")
    );
    expect(logError).toHaveBeenCalledWith("api_request_failed", {
      path: "sessions",
      reason: "TypeError",
    });
  });
});

describe("getProfile", () => {
  it("sends the session and returns only the known fields", async () => {
    fetchMock.mockResolvedValue(
      Response.json({ name: "Alex Rivera", role: "x" })
    );

    await expect(gateway.getProfile("abc")).resolves.toEqual(
      success({ name: "Alex Rivera" })
    );
    expect(getRequest().url).toBe("https://api.example.com/profile");
    expect(getRequest().headers.get("Authorization")).toBe("Bearer abc");
  });

  it.each([
    [401, {}, "unauthorized"],
    [500, {}, "serviceUnavailable"],
    [200, { fullName: "Alex Rivera" }, "unexpected"],
  ])("converts status %i with %o to %s", async (status, body, error) => {
    fetchMock.mockResolvedValue(Response.json(body, { status }));

    await expect(gateway.getProfile("abc")).resolves.toEqual(failure(error));
  });
});

it("ends the session in the API", async () => {
  fetchMock.mockResolvedValue(new Response(null));

  await gateway.signOut("abc");

  expect(getRequest().url).toBe("https://api.example.com/sessions/current");
  expect(getRequest().init?.method).toBe("DELETE");
});

describe("every request", () => {
  it("is never cached and has a time limit", async () => {
    const timeout = vi.spyOn(AbortSignal, "timeout");
    fetchMock.mockResolvedValue(Response.json({ name: "Alex Rivera" }));

    await gateway.getProfile("abc");

    expect(timeout).toHaveBeenCalledWith(1000);
    expect(getRequest().init?.signal).toBe(timeout.mock.results[0]?.value);
    expect(getRequest().init?.cache).toBe("no-store");
  });

  it.each(["https://example.com/v1", "https://example.com/v1/"])(
    "keeps the path of %s",
    async apiUrl => {
      fetchMock.mockResolvedValue(Response.json({ name: "Alex Rivera" }));

      await createHttpAuthGateway({ apiUrl, timeoutMs: 1000 }).getProfile("a");

      expect(getRequest().url).toBe("https://example.com/v1/profile");
    }
  );

  it("records an answer outside of the contract", async () => {
    fetchMock.mockResolvedValue(Response.json({ fullName: "Alex Rivera" }));

    await gateway.getProfile("abc");

    expect(logError).toHaveBeenCalledExactlyOnceWith(
      "api_response_unexpected",
      { path: "profile", status: 200 }
    );
  });

  it("does not record a wrong password as a failure", async () => {
    fetchMock.mockResolvedValue(new Response(null, { status: 401 }));

    await gateway.signIn(credentials);

    expect(logError).not.toHaveBeenCalled();
  });

  it.each([
    [new TypeError("fetch failed"), "TypeError"],
    ["offline", "unknown"],
  ])(
    "records the reason when there is no answer: %s",
    async (error, reason) => {
      fetchMock.mockRejectedValue(error);

      await expect(gateway.getProfile("abc")).resolves.toEqual(
        failure("serviceUnavailable")
      );

      expect(logError).toHaveBeenCalledWith("api_request_failed", {
        path: "profile",
        reason,
      });
    }
  );

  it("records a failure of the API without the session", async () => {
    fetchMock.mockResolvedValue(new Response(null, { status: 503 }));

    await gateway.getProfile("abc");

    expect(logError).toHaveBeenCalledWith("api_request_failed", {
      path: "profile",
      status: 503,
    });
  });
});
