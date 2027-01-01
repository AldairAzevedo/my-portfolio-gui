import type {} from "@mui/material/themeCssVarsAugmentation";

interface BrandPalette {
  deep: string;
  sand: string;
  onDeep: string;
  onDeepMuted: string;
  line: string;
}

declare module "@mui/material/styles" {
  interface Palette {
    brand: BrandPalette;
  }
  interface PaletteOptions {
    brand: BrandPalette;
  }
}
