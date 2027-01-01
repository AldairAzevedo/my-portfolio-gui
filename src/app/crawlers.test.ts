import { beforeEach, expect, it, vi } from "vitest";

import manifest from "./manifest";
import robots from "./robots";
import sitemap from "./sitemap";

beforeEach(() => {
  vi.stubEnv("SITE_URL", "https://example.com");
});

it("the manifest has the identity of the application and its icons", async () => {
  await expect(manifest()).resolves.toMatchObject({
    name: "my-portfolio",
    start_url: "/",
    icons: [{ src: "/icon-192.png" }, { src: "/icon-512.png" }],
  });
});

it("robots keeps the API out and gives the sitemap", () => {
  expect(robots()).toEqual({
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: "https://example.com/sitemap.xml",
  });
});

it("the sitemap has each public page in each language", () => {
  const pages = sitemap();

  expect(pages.map(({ url }) => url)).toEqual([
    "https://example.com/pt-BR",
    "https://example.com/en-US",
    "https://example.com/es-ES",
    "https://example.com/pt-BR/sign-in",
    "https://example.com/en-US/sign-in",
    "https://example.com/es-ES/sign-in",
  ]);
  expect(pages.at(0)?.alternates?.languages).toEqual({
    "pt-BR": "https://example.com/pt-BR",
    "en-US": "https://example.com/en-US",
    "es-ES": "https://example.com/es-ES",
    "x-default": "https://example.com/en-US",
  });
});
