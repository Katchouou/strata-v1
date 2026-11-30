import type { ReactNode } from "react";
import localFont from "next/font/local";
import { htmlLang, type Lang } from "./i18n";
import { LangProvider } from "./i18n/context";
import { SiteShell } from "./site/shell";
import "./strata.css";
import "./molar/molar-host.css";

/** Same Suisse Intl files the nor.ma clone uses. CJK text falls back to PingFang / Noto Sans SC. */
const suisse = localFont({
  variable: "--font-suisse",
  display: "swap",
  src: [
    { path: "../../public/sites/nor-ma/fonts/SuisseIntl_Book.woff2", weight: "400", style: "normal" },
    { path: "../../public/sites/nor-ma/fonts/SuisseIntl_BookIt.woff2", weight: "400", style: "italic" },
    { path: "../../public/sites/nor-ma/fonts/SuisseIntl_Medium.woff2", weight: "500", style: "normal" },
    { path: "../../public/sites/nor-ma/fonts/SuisseIntl_Semibold.woff2", weight: "600", style: "normal" },
    { path: "../../public/sites/nor-ma/fonts/SuisseIntl_Bold.woff2", weight: "700", style: "normal" },
  ],
});

/** Root <html> for one language. Each language has its own route group and root layout. */
export function StrataRoot({ lang, children }: { lang: Lang; children: ReactNode }) {
  return (
    <html lang={htmlLang[lang]} data-theme="light" data-density="comfortable" className={suisse.variable}>
      <body className="min-h-screen antialiased">
        <LangProvider lang={lang}>
          <SiteShell>{children}</SiteShell>
        </LangProvider>
      </body>
    </html>
  );
}
