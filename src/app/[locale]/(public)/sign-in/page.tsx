import Box from "@mui/material/Box";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { SignInForm } from "@/features/auth";
import { isSampleMode } from "@/features/auth/server";
import { SESSION_EXPIRED } from "@/features/auth/session";
import { routes } from "@/shared/config/routes";
import { createPageMetadata } from "@/shared/i18n/metadata";
import { PageHeading } from "@/shared/ui/page-heading";

export const generateMetadata = (): Promise<Metadata> =>
  createPageMetadata({
    page: "signIn",
    href: routes.signIn,
  });

export default async function SignInPage({
  searchParams,
}: PageProps<"/[locale]/sign-in">) {
  const t = await getTranslations("signIn");
  const { reason } = await searchParams;

  return (
    <Box
      component="main"
      sx={{
        width: "100%",
        maxWidth: 480,
        minHeight: "calc(100dvh - 160px)",
        mx: "auto",
        px: 2.5,
        py: { xs: 5, md: 10 },
      }}
    >
      <PageHeading title={t("title")} description={t("description")} />
      <SignInForm
        sampleMode={isSampleMode()}
        sessionExpired={reason === SESSION_EXPIRED}
      />
    </Box>
  );
}
