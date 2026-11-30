"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { CheckIcon, ChevronDown, SITE } from "./primitives";

const LOCALES = [
  { code: "en", label: "English", flag: "US" },
  { code: "de", label: "Deutsch", flag: "DE" },
  { code: "fr", label: "Français", flag: "FR" },
  { code: "es", label: "Español", flag: "ES" },
  { code: "pl", label: "Polski", flag: "PL" },
  { code: "nl", label: "Nederlands", flag: "NL" },
  { code: "cs", label: "Čeština", flag: "CZ" },
  { code: "hu", label: "Magyar", flag: "HU" },
  { code: "sv", label: "Svenska", flag: "SE" },
  { code: "is", label: "Íslenska", flag: "IS" },
  { code: "it", label: "Italiano", flag: "IT" },
  { code: "ro", label: "Română", flag: "RO" },
  { code: "ar", label: "العربية", flag: "AE" },
  { code: "hi", label: "हिन्दी", flag: "IN" },
] as const;

const CURRENCIES = [
  { code: "EUR", flag: "EU" },
  { code: "USD", flag: "US" },
  { code: "GBP", flag: "GB" },
  { code: "PLN", flag: "PL" },
  { code: "CAD", flag: "CA" },
  { code: "CZK", flag: "CZ" },
  { code: "HUF", flag: "HU" },
  { code: "SEK", flag: "SE" },
  { code: "ISK", flag: "IS" },
  { code: "RON", flag: "RO" },
  { code: "AED", flag: "AE" },
  { code: "INR", flag: "IN" },
] as const;

const flagEmoji = (cc: string) => cc.toUpperCase().replace(/[A-Z]/g, (c) => String.fromCodePoint(127397 + c.charCodeAt(0)));

type Props = {
  light?: boolean;
  attached?: boolean;
  openUp?: boolean;
  align?: "left" | "right";
  className?: string;
};

export function RegionMenu({ light = false, attached = false, openUp = false, align = "left", className }: Props) {
  const [open, setOpen] = useState(false);
  const [currency, setCurrency] = useState<string>("USD");
  const ref = useRef<HTMLDivElement>(null);
  const locale = "en";

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const flag = CURRENCIES.find((c) => c.code === currency)?.flag ?? "US";

  return (
    <div ref={ref} className={cn("relative", className)}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Language and currency"
        className={cn(
          "inline-flex h-10 items-center gap-1.5 px-3 text-[0.8125rem] font-medium backdrop-blur-md transition-colors",
          attached ? "rounded-s-full pe-9" : "rounded-full",
          light ? "bg-white/15 text-white/80 hover:text-white" : "border border-line bg-paper/80 text-ink-2 hover:border-ink/30 hover:text-ink",
        )}
      >
        <span className="text-[0.95rem] leading-none">{flagEmoji(flag)}</span>
        <span className="uppercase">{locale}</span>
        <ChevronDown className={cn("transition-transform", open && "rotate-180")} />
      </button>
      {open && (
        <div
          role="menu"
          className={cn(
            "absolute z-50 w-[min(26rem,calc(100vw-1.5rem))] rounded-2xl border border-line bg-paper p-1.5 shadow-lg",
            align === "right" ? "right-0" : "left-0",
            openUp ? "bottom-full mb-2" : "top-full mt-2",
          )}
        >
          <div className="grid grid-cols-2">
            <div className="max-h-[min(60vh,26rem)] overflow-y-auto overscroll-contain pr-1.5">
              <p className="px-2.5 pb-1 pt-1.5 text-[0.6875rem] font-semibold uppercase tracking-[0.1em] text-ink-3">Language</p>
              {LOCALES.map((l) => (
                <a
                  key={l.code}
                  href={l.code === locale ? "#" : `${SITE}/${l.code}`}
                  onClick={(e) => {
                    if (l.code === locale) e.preventDefault();
                    setOpen(false);
                  }}
                  className={cn(
                    "flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left text-[0.875rem] transition-colors hover:bg-paper-2",
                    l.code === locale ? "font-semibold text-ink" : "text-ink-2",
                  )}
                >
                  <span className="flex items-center gap-2.5">
                    <span className="text-[0.95rem] leading-none">{flagEmoji(l.flag)}</span>
                    {l.label}
                  </span>
                  {l.code === locale && <CheckIcon size={13} strokeWidth={2} />}
                </a>
              ))}
            </div>
            <div className="max-h-[min(60vh,26rem)] overflow-y-auto overscroll-contain border-l border-line pl-1.5">
              <p className="px-2.5 pb-1 pt-1.5 text-[0.6875rem] font-semibold uppercase tracking-[0.1em] text-ink-3">Currency</p>
              {CURRENCIES.map((c) => (
                <button
                  key={c.code}
                  type="button"
                  aria-label={c.code}
                  onClick={() => {
                    setCurrency(c.code);
                    setOpen(false);
                  }}
                  className={cn(
                    "flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left text-[0.875rem] transition-colors hover:bg-paper-2",
                    c.code === currency ? "font-semibold text-ink" : "text-ink-2",
                  )}
                >
                  <span className="flex items-center gap-2.5">
                    <span className="text-[0.95rem] leading-none">{flagEmoji(c.flag)}</span>
                    {c.code}
                  </span>
                  {c.code === currency && <CheckIcon size={13} strokeWidth={2} />}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
