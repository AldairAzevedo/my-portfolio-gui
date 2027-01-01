import HomeIcon from "@mui/icons-material/HomeOutlined";
import ServicesIcon from "@mui/icons-material/HubOutlined";

import { routes } from "@/shared/config/routes";

/** Menu of the private area. A new screen is a new line here. */
export const navigationItems = [
  { id: "home", href: routes.home, Icon: HomeIcon },
  { id: "services", href: routes.services, Icon: ServicesIcon },
] as const;
