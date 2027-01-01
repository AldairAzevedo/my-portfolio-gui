import type { Components, Theme } from "@mui/material/styles";
import type {} from "@mui/x-data-grid/themeAugmentation";

/** Controls follow the brand: rounded ends, like the currents of the logo. */
const PILL = 999;
const SURFACE_RADIUS = 16;

const controls: Components<Theme> = {
  MuiButton: {
    defaultProps: { variant: "contained", disableElevation: true },
    styleOverrides: {
      root: { borderRadius: PILL },
      sizeLarge: { minHeight: 48, paddingInline: 28 },
    },
  },
  MuiButtonBase: {
    styleOverrides: {
      root: {
        "&.Mui-focusVisible": {
          outline: "3px solid currentColor",
          outlineOffset: 2,
        },
      },
    },
  },
  MuiLink: {
    styleOverrides: {
      root: {
        textUnderlineOffset: "0.2em",
        "&:focus-visible": {
          outline: "3px solid currentColor",
          outlineOffset: 2,
        },
      },
    },
  },
  MuiChip: { styleOverrides: { root: { fontWeight: 600 } } },
};

const surfaces: Components<Theme> = {
  MuiPaper: {
    defaultProps: { elevation: 0 },
    styleOverrides: { root: { backgroundImage: "none" } },
  },
  MuiMenu: {
    styleOverrides: {
      paper: ({ theme }) => ({
        border: `1px solid ${theme.vars.palette.divider}`,
      }),
    },
  },
  MuiAvatar: {
    styleOverrides: {
      root: ({ theme }) => ({
        backgroundColor: theme.vars.palette.primary.main,
        color: theme.vars.palette.primary.contrastText,
        width: 36,
        height: 36,
        fontSize: "0.875rem",
        fontWeight: 600,
      }),
    },
  },
  MuiDataGrid: {
    styleOverrides: {
      root: { borderRadius: SURFACE_RADIUS },
      toolbar: { flex: "none", flexWrap: "wrap", height: "auto" },
      columnHeaderTitle: { fontWeight: 620 },
      cell: { display: "flex", alignItems: "center" },
    },
  },
};

const baseline: Components<Theme> = {
  MuiCssBaseline: {
    styleOverrides: {
      body: { minHeight: "100dvh" },
      "@media (prefers-reduced-motion: reduce)": {
        "*, *::before, *::after": {
          animationDuration: "0.01ms !important",
          animationIterationCount: "1 !important",
          transitionDuration: "0.01ms !important",
        },
      },
    },
  },
};

export const components: Components<Theme> = {
  ...controls,
  ...surfaces,
  ...baseline,
};
