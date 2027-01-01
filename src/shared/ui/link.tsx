"use client";

import Button, { type ButtonProps } from "@mui/material/Button";
import MuiLink, { type LinkProps as MuiLinkProps } from "@mui/material/Link";
import type { ReactNode } from "react";

import { Link } from "@/shared/i18n/navigation";

interface TextLinkProps extends Pick<
  MuiLinkProps,
  "color" | "sx" | "underline"
> {
  href: string;
  children: ReactNode;
  "aria-label"?: string;
}

interface ButtonLinkProps extends Pick<
  ButtonProps,
  "color" | "size" | "sx" | "variant"
> {
  href: string;
  children: ReactNode;
}

const isExternal = (href: string) => href.startsWith("https://");

/** Address inside the application, with the locale, or an external one. */
const getLinkProps = (href: string) =>
  isExternal(href)
    ? ({ component: "a", href, rel: "noopener noreferrer" } as const)
    : ({ component: Link, href } as const);

export const TextLink = ({ href, ...props }: TextLinkProps) => (
  <MuiLink {...props} {...getLinkProps(href)} />
);

export const ButtonLink = ({ href, ...props }: ButtonLinkProps) => (
  <Button {...props} {...getLinkProps(href)} />
);
