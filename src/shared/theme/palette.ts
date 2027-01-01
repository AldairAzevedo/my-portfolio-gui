import type { ColorSystemOptions } from "@mui/material/styles";

/**
 * The reason for each color is in docs/design/brand_identity.md. Every color
 * here is used on a screen: remove it when its last use is removed.
 */
const brand = {
  deep: "#0B2E35",
  sand: "#E3B04B",
  onDeep: "#F2F7F7",
  onDeepMuted: "#A9C3C6",
  line: "#5C8C92",
};

export const lightScheme: ColorSystemOptions = {
  palette: {
    brand,
    primary: { main: "#0E5A66", contrastText: "#FFFFFF" },
    secondary: { main: brand.sand, contrastText: brand.deep },
    info: { main: "#27599F" },
    success: { main: "#1F7048" },
    warning: { main: "#A8440F" },
    error: { main: "#AE2335" },
    background: { default: "#F0F5F5", paper: "#FFFFFF" },
    text: { primary: "#10272C", secondary: "#48636A" },
    divider: "#CBD9DB",
  },
};

export const darkScheme: ColorSystemOptions = {
  palette: {
    brand,
    primary: { main: "#82CBD3", contrastText: brand.deep },
    secondary: { main: brand.sand, contrastText: brand.deep },
    info: { main: "#94BCF2" },
    success: { main: "#7BCB9F" },
    warning: { main: "#F2A47A" },
    error: { main: "#F2929C" },
    background: { default: "#08191D", paper: "#0F262C" },
    text: { primary: "#E4EEEF", secondary: "#9DB5B9" },
    divider: "#27444B",
  },
};
