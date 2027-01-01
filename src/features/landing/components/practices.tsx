import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { useTranslations } from "next-intl";

const PRACTICES = ["server", "security", "languages", "checks"] as const;

/** What this application already demonstrates. Keep it true to the code. */
export const Practices = () => {
  const t = useTranslations("landing.practices");

  return (
    <Box
      component="section"
      sx={{
        px: "var(--gutter)",
        py: { xs: 7, md: 12 },
        display: "grid",
        gridTemplateColumns: { md: "5fr 7fr" },
        gap: { xs: 4, md: 8 },
      }}
    >
      <Typography variant="h2" sx={{ maxWidth: "16ch", textWrap: "balance" }}>
        {t("title")}
      </Typography>
      <Box
        component="dl"
        sx={{
          m: 0,
          display: "grid",
          gridTemplateColumns: { sm: "1fr 1fr" },
          columnGap: 6,
          rowGap: 5,
        }}
      >
        {PRACTICES.map(practice => (
          <div key={practice}>
            <Typography component="dt" variant="h3">
              {t(`${practice}.title`)}
            </Typography>
            <Typography
              component="dd"
              sx={{ m: 0, mt: 1, color: "text.secondary" }}
            >
              {t(`${practice}.text`)}
            </Typography>
          </div>
        ))}
      </Box>
    </Box>
  );
};
