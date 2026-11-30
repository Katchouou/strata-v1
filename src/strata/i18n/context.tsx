"use client";

import { createContext, useCallback, useContext, useMemo, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { StrataLocaleProvider } from "../ui/locale";
import { localizeHref, stripLang, tFor, type Lang } from "./index";

const LangContext = createContext<Lang>("en");

export function LangProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <LangContext.Provider value={lang}>
      <StrataLocaleProvider lang={lang}>{children}</StrataLocaleProvider>
    </LangContext.Provider>
  );
}

export const useLang = () => useContext(LangContext);

export function useT() {
  const lang = useLang();
  return useMemo(() => tFor(lang), [lang]);
}

export function useHref() {
  const lang = useLang();
  return useCallback((href: string) => localizeHref(href, lang), [lang]);
}

/** The current path without the /zh prefix, e.g. "/components". */
export function usePlainPathname() {
  return stripLang(usePathname() ?? "/");
}
