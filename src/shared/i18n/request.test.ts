import { getLocale, getTranslations } from "next-intl/server";
import { locale } from "next/root-params";
import { expect, it, vi } from "vitest";

it.each([
  ["pt-BR", "Aplicações"],
  ["en-US", "Applications"],
  ["es-ES", "Aplicaciones"],
])("uses the texts of the address in %s", async (address, title) => {
  vi.mocked(locale).mockResolvedValue(address);

  const t = await getTranslations("services");

  expect(t("title")).toBe(title);
});

it("prefers the explicit locale", async () => {
  const t = await getTranslations({ locale: "pt-BR", namespace: "services" });

  expect(t("title")).toBe("Aplicações");
});

it("answers 404 for an unknown locale", async () => {
  vi.mocked(locale).mockResolvedValue("fr-FR");

  await expect(getLocale()).rejects.toThrow("NEXT_HTTP_ERROR_FALLBACK;404");
});
