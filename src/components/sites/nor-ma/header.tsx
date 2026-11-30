"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { Container, SHOP_HREF, SITE } from "./primitives";
import { RegionMenu } from "./region-menu";

const BAR_HEIGHT = 32;

const icon = { fill: "none", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const NAV = [
  {
    label: "How it works",
    href: "#how",
    icon: (
      <svg viewBox="0 0 16 16" width="15" height="15" {...icon}>
        <circle cx="4" cy="12" r="1.05" fill="currentColor" stroke="none" />
        <path d="M4 8.2a3.8 3.8 0 0 1 3.8 3.8" />
        <path d="M4 4.4a7.6 7.6 0 0 1 7.6 7.6" />
      </svg>
    ),
  },
  {
    label: "FAQ",
    href: `${SITE}/faq`,
    icon: (
      <svg viewBox="0 0 16 16" width="15" height="15" {...icon}>
        <circle cx="8" cy="8" r="5.6" />
        <path d="M6.4 6.3a1.65 1.65 0 0 1 3.2.5c0 1.05-1.6 1.25-1.6 2.25" />
        <circle cx="8" cy="11" r="0.5" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "Mac",
    href: `${SITE}/mac`,
    icon: (
      <svg viewBox="0 0 16 16" width="15" height="15" {...icon}>
        <rect x="2.4" y="3" width="11.2" height="7.4" rx="1" />
        <path d="M6 13.2h4M7.1 10.4l-.3 2.8M8.9 10.4l.3 2.8" />
      </svg>
    ),
  },
  {
    label: "Journal",
    href: `${SITE}/blog`,
    icon: (
      <svg viewBox="0 0 16 16" width="15" height="15" {...icon}>
        <rect x="3" y="2.6" width="10" height="10.8" rx="1.2" />
        <path d="M5.4 5.6h5.2M5.4 8h5.2M5.4 10.4h3.2" />
      </svg>
    ),
  },
];

export function AnnouncementBar() {
  return (
    <div
      className="flex items-center justify-center gap-2 overflow-hidden bg-coal px-4 text-center text-[0.8125rem] font-medium text-faint"
      style={{ height: BAR_HEIGHT }}
    >
      <span aria-hidden>🇺🇸</span>
      <span className="truncate">
        Order by Dec 7 to get it before Christmas
        <span aria-hidden className="mx-2 text-faint/40">
          ·
        </span>
        Base $22 instead of $27
      </span>
    </div>
  );
}

/**
 * Fixed header. It sits 28px below the announcement bar and slides up with the page
 * until it docks at the top; it uses the dark-glass style while scrollY < 72% of the
 * viewport height (over the hero) and the light style after that.
 */
export function Header() {
  const [scrollY, setScrollY] = useState(0);
  const [overHero, setOverHero] = useState(true);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrollY(y);
      setOverHero(y < 0.72 * window.innerHeight);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const top = Math.max(0, 28 + BAR_HEIGHT - scrollY);
  const pill = cn(
    "flex items-center rounded-full transition-colors",
    overHero ? "bg-white/15 backdrop-blur-xl" : "border border-line bg-paper/80 backdrop-blur-md",
  );

  return (
    <header className="fixed inset-x-0 z-50" style={{ top }}>
      <Container className="grid h-16 grid-cols-[1fr_auto_1fr] items-center">
        <a href="#" className={cn(pill, "h-10 justify-self-start px-4")}>
          <img
            src={overHero ? "/sites/nor-ma/root/wordmarkwhite.svg" : "/sites/nor-ma/root/wordmarkblack.svg"}
            alt="Norma"
            className={cn("h-3.5 w-auto", overHero && "drop-shadow-[0_1px_3px_rgba(0,0,0,0.35)]")}
          />
        </a>
        <nav className={cn(pill, "h-10 justify-self-center p-1")}>
          {NAV.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={cn(
                "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[0.875rem] font-medium transition-colors",
                overHero
                  ? "text-white/85 [text-shadow:0_1px_3px_rgb(0_0_0/0.35)] hover:bg-white/15 hover:text-white"
                  : "text-ink-2 hover:bg-ink/5 hover:text-ink",
              )}
            >
              {item.icon}
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center justify-self-end">
          <RegionMenu light={overHero} align="right" attached />
          <a
            href={SHOP_HREF}
            className={cn(
              "relative z-[1] -ms-7 inline-flex h-10 cursor-pointer items-center justify-center whitespace-nowrap rounded-full px-4 text-[0.875rem] font-medium transition-colors",
              overHero ? "bg-paper text-ink hover:bg-paper/90" : "bg-ink text-paper hover:bg-ink/85",
            )}
          >
            Order
          </a>
        </div>
      </Container>
    </header>
  );
}
