"use client";

import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import { useTranslations } from "next-intl";

import { Link, usePathname } from "@/shared/i18n/navigation";

import { navigationItems } from "../navigation";

interface NavigationListProps {
  onNavigate?: () => void;
}

export const NavigationList = ({ onNavigate }: NavigationListProps) => {
  const t = useTranslations("navigation");
  const pathname = usePathname();

  return (
    <List component="nav" aria-label={t("label")} sx={{ px: 1.5 }}>
      {navigationItems.map(({ id, href, Icon }) => {
        const isCurrent = pathname === href || pathname.startsWith(`${href}/`);
        return (
          <ListItem key={id} component="div" disablePadding sx={{ mb: 0.5 }}>
            <ListItemButton
              component={Link}
              href={href}
              selected={isCurrent}
              aria-current={isCurrent ? "page" : undefined}
              onClick={onNavigate}
              sx={{
                borderRadius: 999,
                "&.Mui-selected, &.Mui-selected:hover": {
                  bgcolor: "brand.sand",
                  color: "brand.deep",
                },
              }}
            >
              <ListItemIcon sx={{ color: "inherit" }}>
                <Icon fontSize="small" />
              </ListItemIcon>
              <ListItemText
                primary={t(id)}
                slotProps={{ primary: { sx: { fontWeight: 600 } } }}
              />
            </ListItemButton>
          </ListItem>
        );
      })}
    </List>
  );
};
