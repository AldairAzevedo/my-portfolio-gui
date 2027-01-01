import Box from "@mui/material/Box";
import { useTranslations } from "next-intl";

import { routes } from "@/shared/config/routes";
import { TextLink } from "@/shared/ui/link";
import { Logo } from "@/shared/ui/logo";
import { Preferences } from "@/shared/ui/preferences";

export const PublicHeader = () => {
  const t = useTranslations("navigation");

  return (
    <Box
      component="header"
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 0.5,
        minHeight: 72,
        px: "var(--gutter)",
        bgcolor: "brand.deep",
        color: "brand.onDeep",
      }}
    >
      <TextLink href={routes.landing} color="inherit" underline="none">
        <Logo />
      </TextLink>
      <Box sx={{ flexGrow: 1 }} />
      <Preferences />
      <TextLink
        href={routes.signIn}
        color="inherit"
        underline="hover"
        sx={{ ml: 1, fontWeight: 600, whiteSpace: "nowrap" }}
      >
        {t("signIn")}
      </TextLink>
    </Box>
  );
};
