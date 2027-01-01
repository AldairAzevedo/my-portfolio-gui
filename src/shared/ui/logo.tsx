import Box from "@mui/material/Box";

import { site } from "@/shared/config/site";
import { wideText } from "@/shared/theme/typography";

/** Two currents side by side. Same drawing as src/app/icon.svg. */
const LogoMark = () => (
  <Box
    component="svg"
    viewBox="0 0 64 64"
    aria-hidden
    sx={{
      width: 30,
      height: 30,
      flexShrink: 0,
      fill: "none",
      strokeWidth: 13,
      strokeLinecap: "round",
    }}
  >
    <path stroke="currentColor" d="M8 56C22 50 18 14 31 8" />
    <Box
      component="path"
      d="M56 56C42 50 47 24 38 20"
      sx={{ color: "brand.sand", stroke: "currentColor" }}
    />
  </Box>
);

export const Logo = () => (
  <Box
    component="span"
    sx={{
      ...wideText,
      display: "flex",
      alignItems: "center",
      gap: 1,
      fontSize: "1.0625rem",
      whiteSpace: "nowrap",
    }}
  >
    <LogoMark />
    {site.name}
  </Box>
);
