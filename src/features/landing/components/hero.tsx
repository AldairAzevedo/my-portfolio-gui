import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useTranslations } from "next-intl";
import type { ReactNode } from "react";

import { routes } from "@/shared/config/routes";
import { site } from "@/shared/config/site";
import { ButtonLink } from "@/shared/ui/link";

interface HeroProps {
  /** Drawing of the applications, which reaches the edge of the page. */
  children: ReactNode;
}

export const Hero = ({ children }: HeroProps) => {
  const t = useTranslations("landing");

  return (
    <Box
      component="section"
      sx={{
        bgcolor: "brand.deep",
        color: "brand.onDeep",
        overflow: "hidden",
        pt: { xs: 5, md: 8 },
        pb: { xs: 6, md: 9 },
      }}
    >
      <Box sx={{ pl: "var(--gutter)" }}>
        <Box sx={{ pr: "var(--gutter)" }}>
          <Typography
            variant="h1"
            sx={{ maxWidth: "17ch", textWrap: "balance" }}
          >
            {t("title")}
          </Typography>
          <Typography
            variant="subtitle1"
            sx={{ mt: 3, maxWidth: "58ch", color: "brand.onDeepMuted" }}
          >
            {t("lead", { owner: site.owner })}
          </Typography>
          <Stack
            direction="row"
            useFlexGap
            sx={{ mt: 4, gap: 1.5, flexWrap: "wrap" }}
          >
            <ButtonLink
              href={routes.signIn}
              size="large"
              sx={{
                bgcolor: "brand.sand",
                color: "brand.deep",
                "&:hover": { bgcolor: "brand.onDeep" },
              }}
            >
              {t("explore")}
            </ButtonLink>
            <ButtonLink
              href={site.links.github}
              size="large"
              color="inherit"
              variant="outlined"
            >
              {t("github")}
            </ButtonLink>
          </Stack>
        </Box>
        <Typography
          component="h2"
          variant="h3"
          sx={{ mt: { xs: 6, md: 8 }, mb: 1 }}
        >
          {t("applications")}
        </Typography>
        {children}
      </Box>
    </Box>
  );
};
