import type * as NextIntl from "next-intl";
import type { ComponentProps } from "react";
import { renderToString } from "react-dom/server";
import { beforeEach, expect, it, vi } from "vitest";

import messages from "@messages/en-US.json";

import LocaleLayout, { generateMetadata, generateStaticParams } from "./layout";

vi.mock("next/font/google", () => ({
  Archivo: () => ({ variable: "font-archivo" }),
}));
// On the server, the provider gets the locale and the texts by itself.
vi.mock("next-intl", async importOriginal => {
  const original = await importOriginal<typeof NextIntl>();
  const { NextIntlClientProvider: Provider } = original;
  return {
    ...original,
    NextIntlClientProvider: (
      props: Omit<ComponentProps<typeof Provider>, "locale">
    ) => <Provider {...props} locale="en-US" messages={messages} />,
  };
});

beforeEach(() => {
  vi.stubEnv("SITE_URL", "https://example.com");
});

it("writes the language, the font, and the page", async () => {
  const html = renderToString(
    await LocaleLayout({
      children: <p>content</p>,
      params: Promise.resolve({ locale: "en-US" }),
    })
  );

  expect(html).toContain('<html lang="en-US" class="font-archivo">');
  expect(html).toContain("<p>content</p>");
  // The script that sets the color scheme before the first paint.
  expect(html).toContain("data-theme");
});

it("creates the pages of each language", () => {
  expect(generateStaticParams()).toEqual([
    { locale: "pt-BR" },
    { locale: "en-US" },
    { locale: "es-ES" },
  ]);
});

it("completes the title of each page with the name of the site", () => {
  expect(generateMetadata()).toMatchObject({
    metadataBase: new URL("https://example.com"),
    title: { template: "%s | my-portfolio", default: "my-portfolio" },
  });
});
