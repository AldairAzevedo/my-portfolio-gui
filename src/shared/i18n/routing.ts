import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["pt-BR", "en-US", "es-ES"],
  defaultLocale: "en-US",
});

export type Locale = (typeof routing.locales)[number];

/** Each language is written in the language itself, so it is not translated. */
export const LOCALE_NAMES: Record<Locale, string> = {
  "pt-BR": "Português (Brasil)",
  "en-US": "English (US)",
  "es-ES": "Español (España)",
};
