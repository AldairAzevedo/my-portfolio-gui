import { useTranslations } from "next-intl";

import { routes } from "@/shared/config/routes";
import { ButtonLink } from "@/shared/ui/link";
import { StatusPage } from "@/shared/ui/status-page";

export default function NotFoundPage() {
  const t = useTranslations("notFound");

  return (
    <StatusPage title={t("title")} description={t("description")}>
      <ButtonLink href={routes.landing} color="inherit" variant="outlined">
        {t("action")}
      </ButtonLink>
    </StatusPage>
  );
}
