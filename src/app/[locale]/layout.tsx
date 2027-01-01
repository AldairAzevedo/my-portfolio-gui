import InitColorSchemeScript from "@mui/material/InitColorSchemeScript";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getLocale } from "next-intl/server";
import { Archivo } from "next/font/google";

import { getEnv } from "@/shared/config/env";
import { site } from "@/shared/config/site";
import { routing } from "@/shared/i18n/routing";
import { COLOR_SCHEME_ATTRIBUTE } from "@/shared/theme/attribute";
import { Providers } from "@/shared/ui/providers";

import "../global.css";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
});

export const generateStaticParams = () =>
  routing.locales.map(locale => ({ locale }));

export const generateMetadata = (): Metadata => ({
  metadataBase: new URL(getEnv().siteUrl),
  title: { template: `%s | ${site.name}`, default: site.name },
  applicationName: site.name,
  authors: [{ name: site.owner, url: site.links.linkedin }],
  creator: site.owner,
});

export default async function LocaleLayout({
  children,
}: LayoutProps<"/[locale]">) {
  const locale = await getLocale();

  return (
    <html lang={locale} className={archivo.variable} suppressHydrationWarning>
      <body>
        <InitColorSchemeScript
          attribute={COLOR_SCHEME_ATTRIBUTE}
          defaultMode="system"
        />
        <AppRouterCacheProvider>
          <NextIntlClientProvider>
            <Providers>{children}</Providers>
          </NextIntlClientProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
