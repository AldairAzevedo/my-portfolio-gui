import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { useTranslations } from "next-intl";

import { site } from "@/shared/config/site";
import { TextLink } from "@/shared/ui/link";

export const Footer = () => {
  const t = useTranslations("footer");

  return (
    <Typography
      component="footer"
      variant="body2"
      sx={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        columnGap: 3,
        rowGap: 1,
        mx: "var(--gutter)",
        py: 3,
        borderTop: 1,
        borderColor: "divider",
        color: "text.secondary",
      }}
    >
      <span>{t("author", { owner: site.owner })}</span>
      <span>{t("version", { version: site.version })}</span>
      <Box component="span" sx={{ flexGrow: 1 }} />
      <TextLink href={site.links.github}>GitHub</TextLink>
      <TextLink href={site.links.linkedin}>LinkedIn</TextLink>
    </Typography>
  );
};
