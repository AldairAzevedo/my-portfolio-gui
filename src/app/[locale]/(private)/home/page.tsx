import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { getCurrentProfile } from "@/features/auth/server";
import { ServicesProgress, services } from "@/features/services";
import { PageHeading } from "@/shared/ui/page-heading";

export const generateMetadata = async (): Promise<Metadata> => {
  const t = await getTranslations("home");
  return { title: t("metaTitle") };
};

export default async function HomePage() {
  const t = await getTranslations("home");
  const profile = await getCurrentProfile();
  const name = profile.ok ? profile.value.name : "";

  return (
    <>
      <PageHeading
        title={t("greeting", { name })}
        description={t("description")}
      />
      <ServicesProgress services={services} />
    </>
  );
}
