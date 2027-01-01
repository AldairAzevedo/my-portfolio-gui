import type { Metadata } from "next";
import { getLocale } from "next-intl/server";

import { AccountMenu } from "@/features/auth";
import { getCurrentProfile, isSampleMode } from "@/features/auth/server";
import { SESSION_EXPIRED } from "@/features/auth/session";
import { PrivateShell } from "@/features/shell";
import { routes } from "@/shared/config/routes";
import { redirect } from "@/shared/i18n/navigation";

export const metadata: Metadata = { robots: { index: false } };

export default async function PrivateLayout({
  children,
}: LayoutProps<"/[locale]">) {
  const locale = await getLocale();

  const profile = await getCurrentProfile();
  if (!profile.ok) {
    if (profile.error !== "unauthorized") throw new Error(profile.error);
    return redirect({
      locale,
      href: { pathname: routes.signIn, query: { reason: SESSION_EXPIRED } },
    });
  }

  return (
    <PrivateShell
      sampleMode={isSampleMode()}
      account={<AccountMenu name={profile.value.name} />}
    >
      {children}
    </PrivateShell>
  );
}
