import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";

import { site } from "@/shared/config/site";

import { getPathname } from "./navigation";
import { routing } from "./routing";

type PublicPage = "landing" | "signIn";

interface PageMetadataOptions {
  page: PublicPage;
  href: string;
}

/** Address of a page in each locale, for `hreflang` and the sitemap. */
export const getLanguageAlternates = (href: string) =>
  Object.fromEntries<string>([
    ...routing.locales.map(
      locale => [locale, getPathname({ locale, href })] as const
    ),
    ["x-default", getPathname({ locale: routing.defaultLocale, href })],
  ]);

export const createPageMetadata = async ({
  page,
  href,
}: PageMetadataOptions): Promise<Metadata> => {
  const locale = await getLocale();
  const t = await getTranslations("metadata");
  const title = t(`${page}.title`);
  const description = t(`${page}.description`);
  const url = getPathname({ locale, href });

  return {
    title,
    description,
    alternates: { canonical: url, languages: getLanguageAlternates(href) },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: locale.replace("-", "_"),
      url,
      title,
      description,
      images: [{ url: "/sharing.png", width: 1200, height: 630, alt: "" }],
    },
    twitter: { card: "summary_large_image" },
  };
};
