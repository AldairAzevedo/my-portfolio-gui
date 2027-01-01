import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import type { ReactNode } from "react";

interface StatusPageProps {
  title: string;
  description: string;
  children: ReactNode;
}

/** Full page for a situation that stops the visit, with the way out of it. */
export const StatusPage = ({
  title,
  description,
  children,
}: StatusPageProps) => (
  <Box
    component="main"
    sx={{
      minHeight: "100dvh",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "flex-start",
      px: "var(--gutter)",
      py: 6,
      bgcolor: "brand.deep",
      color: "brand.onDeep",
    }}
  >
    <Typography variant="h1" sx={{ maxWidth: "16ch", textWrap: "balance" }}>
      {title}
    </Typography>
    <Typography
      variant="subtitle1"
      sx={{ mt: 2, mb: 4, maxWidth: "55ch", color: "brand.onDeepMuted" }}
    >
      {description}
    </Typography>
    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5 }}>{children}</Box>
  </Box>
);
