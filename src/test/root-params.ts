import { vi } from "vitest";

/** Stands in for the locale of the address, which Next.js gives to the server. */
export const locale = vi.fn<() => Promise<string | undefined>>(() =>
  Promise.resolve("en-US")
);
