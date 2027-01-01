import type { MetadataRoute } from "next";

import { getEnv } from "@/shared/config/env";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: new URL("/sitemap.xml", getEnv().siteUrl).href,
  };
}
