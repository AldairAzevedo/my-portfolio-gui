import type { MetadataRoute } from "next";

import { getEnv } from "@/shared/config/env";
import { routes } from "@/shared/config/routes";
import { getLanguageAlternates } from "@/shared/i18n/metadata";
import { getPathname } from "@/shared/i18n/navigation";
import { routing } from "@/shared/i18n/routing";

const PUBLIC_PAGES = [routes.landing, routes.signIn];

export default function sitemap(): MetadataRoute.Sitemap {
  const { siteUrl } = getEnv();
  const toUrl = (path: string) => new URL(path, siteUrl).href;

  return PUBLIC_PAGES.flatMap(href => {
    const languages = Object.fromEntries(
      Object.entries(getLanguageAlternates(href)).map(([locale, path]) => [
        locale,
        toUrl(path),
      ])
    );
    return routing.locales.map(locale => ({
      url: toUrl(getPathname({ locale, href })),
      alternates: { languages },
    }));
  });
}
