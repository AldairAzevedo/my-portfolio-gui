import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import { useTranslations } from "next-intl";

import { routes } from "@/shared/config/routes";
import { ButtonLink } from "@/shared/ui/link";

import { type Service, countByStatus } from "../model/service";

interface ServicesProgressProps {
  services: readonly Service[];
}

/** Where the project is now, with one mark for each application. */
export const ServicesProgress = ({ services }: ServicesProgressProps) => {
  const t = useTranslations("services");
  const count = countByStatus(services);

  return (
    <Paper
      component="section"
      variant="outlined"
      sx={{ maxWidth: 760, p: { xs: 3, md: 4 }, borderRadius: "16px" }}
    >
      <Typography component="h2" variant="h3">
        {t("progress.title")}
      </Typography>
      <Box aria-hidden sx={{ display: "flex", gap: 0.75, my: 3 }}>
        {services.map(({ id, status }) => (
          <Box
            key={id}
            sx={{
              flex: 1,
              height: 10,
              borderRadius: 999,
              bgcolor:
                status === "inDevelopment" ? "secondary.main" : "divider",
            }}
          />
        ))}
      </Box>
      <Typography sx={{ mb: 3 }}>
        {t("progress.summary", {
          inDevelopment: count.inDevelopment,
          planned: count.planned,
        })}
      </Typography>
      <ButtonLink href={routes.services}>{t("progress.action")}</ButtonLink>
    </Paper>
  );
};
