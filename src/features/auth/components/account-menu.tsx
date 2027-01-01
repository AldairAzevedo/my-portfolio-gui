"use client";

import LogoutIcon from "@mui/icons-material/LogoutOutlined";
import Avatar from "@mui/material/Avatar";
import IconButton from "@mui/material/IconButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Tooltip from "@mui/material/Tooltip";
import { useTranslations } from "next-intl";
import { useState, useTransition } from "react";

import { routes } from "@/shared/config/routes";
import { useRouter } from "@/shared/i18n/navigation";
import { getInitials } from "@/shared/lib/initials";

import { signOut } from "../actions";

interface AccountMenuProps {
  name: string;
}

export const AccountMenu = ({ name }: AccountMenuProps) => {
  const t = useTranslations("account");
  const router = useRouter();
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const [isSigningOut, startSigningOut] = useTransition();

  const leave = () => {
    startSigningOut(async () => {
      await signOut();
      router.replace(routes.signIn);
    });
  };

  return (
    <>
      <Tooltip title={name}>
        <IconButton
          aria-label={t("open", { name })}
          aria-haspopup="menu"
          onClick={event => {
            setAnchor(event.currentTarget);
          }}
        >
          <Avatar>{getInitials(name)}</Avatar>
        </IconButton>
      </Tooltip>
      <Menu
        open={anchor !== null}
        anchorEl={anchor}
        onClose={() => {
          setAnchor(null);
        }}
      >
        <MenuItem disabled={isSigningOut} onClick={leave}>
          <ListItemIcon>
            <LogoutIcon fontSize="small" />
          </ListItemIcon>
          {t("signOut")}
        </MenuItem>
      </Menu>
    </>
  );
};
