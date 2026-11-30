"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Local copy of the source's r2.dev media bucket. */
export const media = (path: string) => `/sites/nor-ma/r2${path.startsWith("/") ? path : `/${path}`}`;

/** Out-of-scope routes keep pointing at the live site. */
export const SITE = "https://nor.ma";
export const SHOP_HREF = `${SITE}/shop`;

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-[var(--container-norma)] px-6 sm:px-8", className)}>{children}</div>;
}

/** Blur-and-rise entrance used by every section (IntersectionObserver, 15% threshold). */
export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const raf = requestAnimationFrame(() => setShown(true));
      return () => cancelAnimationFrame(raf);
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShown(true);
            io.disconnect();
          }
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: shown ? `${delay}ms` : "0ms" }}
      className={cn(
        "transition-[opacity,filter,transform] duration-700 ease-[var(--ease-norma)] motion-reduce:transition-none",
        shown ? "translate-y-0 opacity-100 blur-0" : "translate-y-3 opacity-0 blur-[10px]",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function ArrowRight({ size = 16, className }: { size?: number; className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("transition-transform duration-300 ease-[var(--ease-norma)] group-hover:translate-x-1", className)}
    >
      <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" />
    </svg>
  );
}

export function ChevronDown({ size = 12, strokeWidth = 1.5, className }: { size?: number; strokeWidth?: number; className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M4 6l4 4 4-4" />
    </svg>
  );
}

export function CloseIcon({ size = 15, strokeWidth = 1.6 }: { size?: number; strokeWidth?: number }) {
  return (
    <svg aria-hidden viewBox="0 0 16 16" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round">
      <path d="M4 4l8 8M12 4l-8 8" />
    </svg>
  );
}

export function CheckIcon({ size = 10, strokeWidth = 2.2 }: { size?: number; strokeWidth?: number }) {
  return (
    <svg aria-hidden viewBox="0 0 16 16" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
    </svg>
  );
}

/** Primary pill CTA ("Order →"). */
export function OrderLink({ tone = "ink", className, label = "Order" }: { tone?: "ink" | "paper"; className?: string; label?: string }) {
  return (
    <a
      href={SHOP_HREF}
      className={cn(
        "group inline-flex h-12 items-center justify-center gap-2.5 rounded-full px-7 text-[1rem] font-semibold transition-[background-color,transform] duration-200 ease-[var(--ease-norma)] active:scale-[0.99]",
        tone === "ink" ? "bg-ink text-paper hover:bg-ink/90" : "bg-paper text-ink hover:bg-paper/90",
        className,
      )}
    >
      {label}
      <ArrowRight />
    </a>
  );
}

const STAR = "M10 1.6l2.47 5.18 5.7.74-4.2 3.9 1.07 5.64L10 14.9l-5.04 2.16 1.07-5.64-4.2-3.9 5.7-.74L10 1.6z";

function Star({ fill, size }: { fill: number; size: number }) {
  return (
    <span className="relative inline-block" style={{ width: size, height: size }}>
      <svg viewBox="0 0 20 20" width={size} height={size} fill="currentColor" className="absolute inset-0 opacity-20" aria-hidden>
        <path d={STAR} />
      </svg>
      <span className="absolute inset-0 overflow-hidden" style={{ width: `${Math.round(100 * Math.max(0, Math.min(1, fill)))}%` }}>
        <svg viewBox="0 0 20 20" width={size} height={size} fill="currentColor" aria-hidden>
          <path d={STAR} />
        </svg>
      </span>
    </span>
  );
}

export function Stars({ rating = 5, size = 12, className }: { rating?: number; size?: number; className?: string }) {
  return (
    <div className={cn("flex items-center gap-0.5 text-ink", className)} aria-label={`${rating} out of 5 stars`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} fill={rating - i} size={size} />
      ))}
    </div>
  );
}

export function RatingSummary({ rating, count }: { rating: number; count: number }) {
  return (
    <div className="flex items-center gap-2.5" aria-label={`${rating.toFixed(1)} out of 5 stars, ${count} ratings`}>
      <div className="flex items-center gap-0.5 text-ink">
        {[0, 1, 2, 3, 4].map((i) => (
          <Star key={i} fill={rating - i} size={18} />
        ))}
      </div>
      <span className="text-[1rem] font-semibold text-ink">{rating.toFixed(1)}</span>
      {count > 0 && <span className="text-[0.875rem] text-ink-3">({count})</span>}
    </div>
  );
}

export function Verified({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <span
        title="Verified buyer"
        aria-label="Verified buyer"
        role="img"
        className="inline-flex size-[1.125rem] shrink-0 items-center justify-center rounded-full bg-paper-2 text-ink-2"
      >
        <CheckIcon />
      </span>
    );
  }
  return (
    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-paper-2 px-2 py-0.5 text-[0.6875rem] font-medium text-ink-2">
      <CheckIcon />
      Verified buyer
    </span>
  );
}

/** Plays a muted looping video only while it is near the viewport (source: LazyVideo). */
export function LazyVideo({ base, poster, className }: { base: string | null; poster: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v || !base) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(true);
            v.play().catch(() => {});
          } else {
            v.pause();
          }
        }
      },
      { rootMargin: "200px" },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [base]);

  useEffect(() => {
    const v = ref.current;
    if (v && active) {
      v.load();
      v.play().catch(() => {});
    }
  }, [active]);

  return (
    <video ref={ref} poster={poster} preload="none" muted loop playsInline className={className}>
      {active && base && (
        <>
          <source src={`${base}.webm`} type="video/webm" />
          <source src={`${base}.mp4`} type="video/mp4" />
        </>
      )}
    </video>
  );
}
