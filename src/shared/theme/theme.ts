import { createTheme } from "@mui/material/styles";

import { COLOR_SCHEME_ATTRIBUTE } from "./attribute";
import { components } from "./components";
import { darkScheme, lightScheme } from "./palette";
import { typography } from "./typography";

export const theme = createTheme({
  cssVariables: { colorSchemeSelector: COLOR_SCHEME_ATTRIBUTE },
  colorSchemes: { light: lightScheme, dark: darkScheme },
  shape: { borderRadius: 10 },
  typography,
  components,
});
