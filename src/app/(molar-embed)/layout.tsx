import type { ReactNode } from "react";
import "@/strata/molar/molar-host.css";
import "@/strata/molar/embed.css";

/**
 * Bare root for full-page Molar previews. The docs site shows these pages in a scaled
 * <iframe>, so they get the library's CSS only and render at their real 1440px width.
 */
export default function EmbedLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-CN">
      <body className="molar-scope">{children}</body>
    </html>
  );
}
