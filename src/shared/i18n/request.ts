import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";
import { notFound } from "next/navigation";
import { locale as getRootLocale } from "next/root-params";

import { type Locale, routing } from "./routing";

/** One catalog per locale. TypeScript refuses a locale without its catalog. */
const catalogs = {
  "pt-BR": () => import("@messages/pt-BR.json"),
  "en-US": () => import("@messages/en-US.json"),
  "es-ES": () => import("@messages/es-ES.json"),
} satisfies Record<Locale, unknown>;

export default getRequestConfig(async ({ locale: explicitLocale }) => {
  // Outside of the pages, such as in the manifest, the locale is explicit.
  const locale = explicitLocale ?? (await getRootLocale());
  if (!hasLocale(routing.locales, locale)) notFound();

  const catalog = await catalogs[locale]();
  return { locale, messages: catalog.default };
});
