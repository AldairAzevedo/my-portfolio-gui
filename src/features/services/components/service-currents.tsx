import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { useTranslations } from "next-intl";

import { CURRENTS_WIDTH, getCurrentPaths } from "../model/currents";
import type { Service } from "../model/service";

interface ServiceCurrentsProps {
  services: readonly Service[];
}

const ROW_HEIGHT = 60;
const GAP = 13;

/** On wide screens the currents rise next to the title. */
const RISING_EXIT = -400;

const drawing = {
  position: "absolute",
  top: 0,
  right: 0,
  left: { xs: "62%", md: "46%" },
  width: { xs: "38%", md: "54%" },
  overflow: "visible",
  fill: "none",
  strokeLinecap: "round",
  // The margins keep the part above the list and the line ends visible.
  "@keyframes flow": { from: { clipPath: "inset(-600px 100% -8px -8px)" } },
  clipPath: "inset(-600px 0 -8px -8px)",
  animation: "flow 1400ms cubic-bezier(0.3, 0, 0.2, 1) backwards",
  "& path": { vectorEffect: "non-scaling-stroke" },
} as const;

const strokes = {
  inDevelopment: {
    color: "brand.sand",
    stroke: "currentColor",
    strokeWidth: 8,
  },
  planned: { color: "brand.line", stroke: "currentColor", strokeWidth: 3 },
} as const;

interface DrawingProps extends ServiceCurrentsProps {
  exit: number;
  display: { xs: string; lg: string };
}

const Drawing = ({ services, exit, display }: DrawingProps) => {
  const height = services.length * ROW_HEIGHT;
  const paths = getCurrentPaths({
    count: services.length,
    rowHeight: ROW_HEIGHT,
    gap: GAP,
    exit,
  });

  return (
    <Box
      component="svg"
      aria-hidden
      viewBox={`0 0 ${CURRENTS_WIDTH} ${height}`}
      preserveAspectRatio="none"
      sx={{ ...drawing, height, display }}
    >
      {services.map(({ id, status }, index) => (
        <Box key={id} component="path" d={paths[index]} sx={strokes[status]} />
      ))}
    </Box>
  );
};

/** The applications of the project, drawn as currents that run side by side. */
export const ServiceCurrents = ({ services }: ServiceCurrentsProps) => {
  const t = useTranslations("services");

  return (
    <Box sx={{ position: "relative" }}>
      <Drawing
        services={services}
        exit={(services.length * ROW_HEIGHT) / 2}
        display={{ xs: "block", lg: "none" }}
      />
      <Drawing
        services={services}
        exit={RISING_EXIT}
        display={{ xs: "none", lg: "block" }}
      />
      <Box component="ul" sx={{ m: 0, p: 0, listStyle: "none" }}>
        {services.map(({ id, name, status }) => (
          <Box
            key={id}
            component="li"
            sx={{
              height: ROW_HEIGHT,
              width: { xs: "60%", md: "44%" },
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              alignItems: { md: "center" },
              justifyContent: { xs: "center", md: "space-between" },
              columnGap: 2,
            }}
          >
            <Typography component="span" sx={{ fontWeight: 620 }} noWrap>
              {t(`roles.${id}`)}
            </Typography>
            <Typography
              component="span"
              variant="body2"
              sx={{
                color:
                  status === "planned" ? "brand.onDeepMuted" : "brand.sand",
              }}
              noWrap
            >
              {name ? `${name}, ` : ""}
              {t(`statusInline.${status}`)}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
};
