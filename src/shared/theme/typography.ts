import type { TypographyVariantsOptions } from "@mui/material/styles";

/** The width axis of Archivo sets the hierarchy: wide for titles and logo. */
export const wideText = {
  fontVariationSettings: '"wdth" 118',
  fontWeight: 620,
};

export const typography: TypographyVariantsOptions = {
  fontFamily: "var(--font-archivo), sans-serif",
  h1: {
    ...wideText,
    fontSize: "clamp(2.125rem, 1.1rem + 4.4vw, 4.75rem)",
    lineHeight: 1.04,
    letterSpacing: "-0.025em",
  },
  h2: {
    ...wideText,
    fontSize: "clamp(1.625rem, 1.3rem + 1.4vw, 2.375rem)",
    lineHeight: 1.15,
    letterSpacing: "-0.015em",
  },
  h3: { fontSize: "1.125rem", fontWeight: 620, lineHeight: 1.35 },
  subtitle1: { fontSize: "1.1875rem", lineHeight: 1.6 },
  body1: { lineHeight: 1.6 },
  button: { fontWeight: 600, textTransform: "none" },
};
