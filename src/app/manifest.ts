import type { MetadataRoute } from "next";
import { getTranslations } from "next-intl/server";

import { site } from "@/shared/config/site";
import { routing } from "@/shared/i18n/routing";

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const t = await getTranslations({
    locale: routing.defaultLocale,
    namespace: "metadata.landing",
  });

  return {
    name: site.name,
    short_name: site.name,
    description: t("description"),
    start_url: "/",
    display: "standalone",
    background_color: "#0B2E35",
    theme_color: "#0B2E35",
    icons: [192, 512].map(size => ({
      src: `/icon-${size}.png`,
      sizes: `${size}x${size}`,
      type: "image/png",
      purpose: "maskable",
    })),
  };
}
