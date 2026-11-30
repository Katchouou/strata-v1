"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";

/**
 * Locale for the Strata component library itself (built-in labels such as "Retry",
 * month names or "Close dialog"), independent of the docs site.
 */
export type StrataLocale = "en" | "zh";

const LocaleContext = createContext<StrataLocale>("en");

export function StrataLocaleProvider({ lang, children }: { lang: StrataLocale; children: ReactNode }) {
  return <LocaleContext.Provider value={lang}>{children}</LocaleContext.Provider>;
}

export const useStrataLocale = () => useContext(LocaleContext);

export function useUiT() {
  const lang = useStrataLocale();
  return useMemo(
    () =>
      <T,>(en: T, zh: T): T =>
        lang === "zh" ? zh : en,
    [lang],
  );
}
