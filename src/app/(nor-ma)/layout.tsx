import type { Metadata } from "next";
import localFont from "next/font/local";
import "./nor-ma.css";

const suisse = localFont({
  variable: "--font-suisse",
  display: "swap",
  src: [
    { path: "../../../public/sites/nor-ma/fonts/SuisseIntl_Book.woff2", weight: "400", style: "normal" },
    { path: "../../../public/sites/nor-ma/fonts/SuisseIntl_BookIt.woff2", weight: "400", style: "italic" },
    { path: "../../../public/sites/nor-ma/fonts/SuisseIntl_Medium.woff2", weight: "500", style: "normal" },
    { path: "../../../public/sites/nor-ma/fonts/SuisseIntl_Semibold.woff2", weight: "600", style: "normal" },
    { path: "../../../public/sites/nor-ma/fonts/SuisseIntl_Bold.woff2", weight: "700", style: "normal" },
  ],
});

export const metadata: Metadata = {
  title: "Norma: Block distracting apps by scanning a steel disc",
  description:
    "A stainless steel disc. Scan it with your iPhone and the apps you choose disappear until you scan again.",
  icons: { icon: "/sites/nor-ma/root/favicon.ico" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={suisse.variable}>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
