"use client";

import Button from "@mui/material/Button";
import { useTranslations } from "next-intl";

import { routes } from "@/shared/config/routes";
import { ButtonLink } from "@/shared/ui/link";
import { StatusPage } from "@/shared/ui/status-page";

interface ErrorPageProps {
  reset: () => void;
}

export default function ErrorPage({ reset }: ErrorPageProps) {
  const t = useTranslations("error");

  return (
    <StatusPage title={t("title")} description={t("description")}>
      <Button color="inherit" variant="outlined" onClick={reset}>
        {t("retry")}
      </Button>
      <ButtonLink href={routes.landing} color="inherit" variant="text">
        {t("home")}
      </ButtonLink>
    </StatusPage>
  );
}
