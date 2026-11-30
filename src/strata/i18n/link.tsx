"use client";

import { forwardRef, type ComponentPropsWithoutRef } from "react";
import NextLink from "next/link";
import { localizeHref } from "./index";
import { useLang } from "./context";

/** next/link that keeps the reader in their language: "/components" becomes "/zh/components" on Chinese pages. */
export const Link = forwardRef<HTMLAnchorElement, ComponentPropsWithoutRef<typeof NextLink>>(function Link({ href, ...rest }, ref) {
  const lang = useLang();
  return <NextLink ref={ref} href={typeof href === "string" ? localizeHref(href, lang) : href} {...rest} />;
});
