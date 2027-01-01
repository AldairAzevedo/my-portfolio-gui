"use client";

import MenuIcon from "@mui/icons-material/MenuOutlined";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import { useTranslations } from "next-intl";
import { type ReactNode, useState } from "react";

import { routes } from "@/shared/config/routes";
import { TextLink } from "@/shared/ui/link";
import { Logo } from "@/shared/ui/logo";
import { Preferences } from "@/shared/ui/preferences";

import { NavigationList } from "./navigation-list";

const NAVIGATION_WIDTH = 256;

interface PrivateShellProps {
  account: ReactNode;
  /** Identifies the sample account, used while there is no API. */
  sampleMode: boolean;
  children: ReactNode;
}

const panel = {
  width: NAVIGATION_WIDTH,
  bgcolor: "brand.deep",
  color: "brand.onDeep",
} as const;

export const PrivateShell = ({
  account,
  sampleMode,
  children,
}: PrivateShellProps) => {
  const t = useTranslations("navigation");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const navigation = (
    <>
      <Box sx={{ display: "flex", alignItems: "center", height: 72, px: 3 }}>
        <TextLink href={routes.landing} color="inherit" underline="none">
          <Logo />
        </TextLink>
      </Box>
      <NavigationList onNavigate={closeMenu} />
    </>
  );

  return (
    <Box sx={{ display: "flex", minHeight: "100dvh" }}>
      <Box
        sx={{
          ...panel,
          display: { xs: "none", md: "block" },
          position: "sticky",
          top: 0,
          height: "100dvh",
          flexShrink: 0,
        }}
      >
        {navigation}
      </Box>
      <Drawer
        open={isMenuOpen}
        onClose={closeMenu}
        sx={{ display: { md: "none" } }}
        slotProps={{ paper: { sx: panel } }}
      >
        {navigation}
      </Drawer>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          flexGrow: 1,
          minWidth: 0,
        }}
      >
        <Box
          component="header"
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 0.5,
            minHeight: 72,
            px: "var(--gutter)",
          }}
        >
          <IconButton
            edge="start"
            color="inherit"
            aria-label={t("open")}
            sx={{ display: { md: "none" } }}
            onClick={() => {
              setIsMenuOpen(true);
            }}
          >
            <MenuIcon />
          </IconButton>
          <Box sx={{ flexGrow: 1 }} />
          {sampleMode && (
            <Chip
              size="small"
              color="info"
              variant="outlined"
              label={t("sample")}
            />
          )}
          <Preferences />
          {account}
        </Box>
        <Box
          component="main"
          sx={{ flexGrow: 1, px: "var(--gutter)", pt: 2, pb: 6 }}
        >
          {children}
        </Box>
      </Box>
    </Box>
  );
};
