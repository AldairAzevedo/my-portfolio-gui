import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { services } from "@/features/services";
import { ServicesTable } from "@/features/services/table";
import { PageHeading } from "@/shared/ui/page-heading";

export const generateMetadata = async (): Promise<Metadata> => {
  const t = await getTranslations("services");
  return { title: t("title") };
};

export default async function ServicesPage() {
  const t = await getTranslations("services");

  return (
    <>
      <PageHeading title={t("title")} description={t("description")} />
      <ServicesTable services={services} />
    </>
  );
}
