"use client";

import ContrastIcon from "@mui/icons-material/ContrastOutlined";
import TranslateIcon from "@mui/icons-material/TranslateOutlined";
import { useColorScheme } from "@mui/material/styles";
import { useLocale, useTranslations } from "next-intl";

import { usePathname, useRouter } from "@/shared/i18n/navigation";
import { LOCALE_NAMES, routing } from "@/shared/i18n/routing";

import { OptionMenu } from "./option-menu";

const MODES = ["system", "light", "dark"] as const;

const LOCALE_OPTIONS = routing.locales.map(locale => ({
  value: locale,
  label: LOCALE_NAMES[locale],
}));

/** Language and theme, kept by next-intl and by MUI between visits. */
export const Preferences = () => {
  const t = useTranslations("preferences");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const { mode, setMode } = useColorScheme();

  return (
    <>
      <OptionMenu
        label={t("language")}
        icon={<TranslateIcon />}
        options={LOCALE_OPTIONS}
        selected={locale}
        onSelect={next => {
          router.replace(pathname, { locale: next });
        }}
      />
      <OptionMenu
        label={t("theme")}
        icon={<ContrastIcon />}
        options={MODES.map(value => ({ value, label: t(`modes.${value}`) }))}
        selected={mode}
        onSelect={setMode}
      />
    </>
  );
};
