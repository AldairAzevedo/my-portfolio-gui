"use client";

import IconButton from "@mui/material/IconButton";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Tooltip from "@mui/material/Tooltip";
import { type ReactNode, useState } from "react";

interface Option<Value extends string> {
  value: Value;
  label: string;
}

interface OptionMenuProps<Value extends string> {
  label: string;
  icon: ReactNode;
  options: readonly Option<Value>[];
  selected: Value | undefined;
  onSelect: (value: Value) => void;
}

/** Icon button that opens a list with one selected option. */
export const OptionMenu = <Value extends string>({
  label,
  icon,
  options,
  selected,
  onSelect,
}: OptionMenuProps<Value>) => {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);

  const close = () => {
    setAnchor(null);
  };

  return (
    <>
      <Tooltip title={label}>
        <IconButton
          color="inherit"
          aria-label={label}
          aria-haspopup="menu"
          onClick={event => {
            setAnchor(event.currentTarget);
          }}
        >
          {icon}
        </IconButton>
      </Tooltip>
      <Menu open={anchor !== null} anchorEl={anchor} onClose={close}>
        {options.map(option => (
          <MenuItem
            key={option.value}
            role="menuitemradio"
            aria-checked={option.value === selected}
            selected={option.value === selected}
            onClick={() => {
              close();
              onSelect(option.value);
            }}
          >
            {option.label}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
};
