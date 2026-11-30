"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/utils";
import { reviews as allReviews } from "./data";
import { CloseIcon, Container, RatingSummary, Reveal, Stars, Verified, media } from "./primitives";

type Item = { key: string; name: string; quote: string; photo: string | null; rating: number };

/** Photo-only reviews are spread evenly between text reviews, as on the source. */
function interleave(text: Item[], photos: Item[]) {
  if (!photos.length) return text;
  if (!text.length) return photos;
  const out: Item[] = [];
  const step = text.length / photos.length;
  let n = 0;
  for (let i = 0; i < text.length; i++) {
    out.push(text[i]);
    if (n < photos.length && i + 1 >= Math.round((n + 1) * step)) out.push(photos[n++]);
  }
  while (n < photos.length) out.push(photos[n++]);
  return out;
}

function ReviewCard({
  r,
  i,
  onEnter,
  onMove,
  onLeave,
  onReadAll,
}: {
  r: Item;
  i: number;
  onEnter: (e: React.MouseEvent) => void;
  onMove: (e: React.MouseEvent) => void;
  onLeave: () => void;
  onReadAll: () => void;
}) {
  const quoteRef = useRef<HTMLQuoteElement>(null);
  const [clamped, setClamped] = useState(false);

  useEffect(() => {
    const el = quoteRef.current;
    if (!el) return;
    const check = () => setClamped(el.scrollHeight > el.clientHeight + 2);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, [r.quote]);

  return (
    <figure className="review-in flex min-h-[180px] flex-col p-8" style={{ animationDelay: `${100 * i}ms` }}>
      <div className={cn("flex-1", r.photo && "cursor-default")} onMouseEnter={onEnter} onMouseMove={onMove} onMouseLeave={onLeave}>
        <Stars rating={r.rating} className="mb-3.5" />
        <blockquote ref={quoteRef} className="line-clamp-5 whitespace-pre-line text-[length:var(--text-body-lg)] leading-[1.4] text-ink">
          “{r.quote}”
        </blockquote>
      </div>
      <figcaption className="flex items-center justify-between gap-3 pt-6 text-[0.8125rem] text-ink-3">
        <span className="flex min-w-0 items-center gap-2">
          <span className="truncate">{r.name}</span>
          <Verified compact={clamped} />
        </span>
        {clamped && (
          <button type="button" onClick={onReadAll} className="shrink-0 font-medium text-ink underline-offset-4 transition-colors hover:underline">
            Read all
          </button>
        )}
      </figcaption>
    </figure>
  );
}

export function Reviews() {
  const { text, ordered, rating, count } = useMemo(() => {
    const t: Item[] = [];
    const p: Item[] = [];
    allReviews.forEach((r, i) => {
      const item = { key: String(i), ...r };
      if (r.quote.trim()) t.push(item);
      else p.push(item);
    });
    const avg = allReviews.reduce((s, r) => s + (r.rating || 5), 0) / allReviews.length;
    return { text: t, ordered: interleave(t, p), rating: avg, count: allReviews.length };
  }, []);

  // Three text reviews at a time, advancing by three every 6s.
  const [page, setPage] = useState(0);
  useEffect(() => {
    if (text.length <= 3) return;
    const id = window.setInterval(() => setPage((p) => p + 1), 6000);
    return () => window.clearInterval(id);
  }, [text.length]);
  const offset = (3 * page) % text.length;
  const visible = Array.from({ length: Math.min(3, text.length) }, (_, i) => text[(offset + i) % text.length]);

  // Modal with every review; "Read all" highlights and scrolls to one.
  const [open, setOpen] = useState(false);
  const [focusKey, setFocusKey] = useState<string | null>(null);
  const focusRef = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);
  useEffect(() => {
    if (!open || focusKey === null) return;
    const id = window.setTimeout(() => focusRef.current?.scrollIntoView({ block: "center" }), 80);
    return () => window.clearTimeout(id);
  }, [open, focusKey]);

  // Hovering a review that has a photo shows the photo next to the cursor.
  const [hovered, setHovered] = useState<number | null>(null);
  const [photo, setPhoto] = useState("");
  const target = useRef({ x: 0, y: 0 });
  const pos = useRef({ x: 0, y: 0 });
  const floatRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    const loop = () => {
      pos.current.x += (target.current.x - pos.current.x) * 0.2;
      pos.current.y += (target.current.y - pos.current.y) * 0.2;
      if (floatRef.current) floatRef.current.style.transform = `translate(${pos.current.x}px, ${pos.current.y}px) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section id="reviews" className="bg-paper pb-28 pt-16">
      <Container>
        <Reveal>
          <div className="relative aspect-[16/10] rounded-[32px] bg-paper-2">
            <div className="absolute inset-0 overflow-hidden rounded-[32px]">
              <img loading="lazy" src={media("/review-hero.jpg")} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover object-center" />
            </div>
            <div className="relative max-w-[55%] p-16">
              <RatingSummary rating={rating} count={count} />
              <h2 className="mt-5 max-w-[13ch] text-[length:var(--text-h2)] font-semibold leading-[1.05] tracking-[-0.02em] text-balance text-ink">
                What buyers say.
              </h2>
              <button
                type="button"
                onClick={() => {
                  setFocusKey(null);
                  setOpen(true);
                }}
                className="mt-6 inline-flex h-10 items-center rounded-full border border-line bg-paper/80 px-4 text-[0.875rem] font-medium text-ink backdrop-blur-md transition-colors hover:border-ink/30"
              >
                See all reviews
              </button>
            </div>
            <div className="absolute inset-x-14 bottom-12 z-10">
              <div className="grid h-[268px] grid-cols-3 divide-x divide-line overflow-hidden rounded-[24px] border border-line bg-paper shadow-[0_24px_60px_-24px_rgba(0,0,0,0.3)]">
                {visible.map((r, i) => (
                  <ReviewCard
                    key={`${page}-${i}`}
                    r={r}
                    i={i}
                    onEnter={(e) => {
                      if (!r.photo) return;
                      target.current = { x: e.clientX, y: e.clientY };
                      if (hovered === null) pos.current = { x: e.clientX, y: e.clientY };
                      setHovered(i);
                      setPhoto(r.photo);
                    }}
                    onMove={(e) => {
                      target.current = { x: e.clientX, y: e.clientY };
                    }}
                    onLeave={() => setHovered(null)}
                    onReadAll={() => {
                      setFocusKey(r.key);
                      setOpen(true);
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </Container>

      {open &&
        createPortal(
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <button type="button" aria-label="Close" onClick={() => setOpen(false)} className="qb-backdrop absolute inset-0 cursor-default bg-ink/45 backdrop-blur-sm" />
            <div
              role="dialog"
              aria-modal="true"
              aria-label="What buyers say."
              className="qb-panel relative z-10 flex max-h-[90vh] w-full max-w-[1080px] flex-col overflow-hidden rounded-[28px] border border-line bg-paper shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 border-b border-line px-8 py-5">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                  <h2 className="text-[length:var(--text-h3)] font-semibold tracking-[-0.01em] text-ink">What buyers say.</h2>
                  <RatingSummary rating={rating} count={count} />
                </div>
                <button
                  type="button"
                  aria-label="Close"
                  onClick={() => setOpen(false)}
                  className="flex size-9 shrink-0 items-center justify-center rounded-full border border-line text-ink-2 transition-colors hover:border-ink/40 hover:text-ink"
                >
                  <CloseIcon />
                </button>
              </div>
              <div className="overflow-y-auto p-6">
                <div className="columns-3 gap-4">
                  {ordered.map((r) => (
                    <figure
                      key={r.key}
                      ref={r.key === focusKey ? focusRef : undefined}
                      className={cn(
                        "mb-4 break-inside-avoid rounded-2xl border bg-paper p-6 transition-shadow",
                        r.key === focusKey ? "border-ink shadow-[0_12px_40px_-12px_rgba(0,0,0,0.35)] ring-1 ring-ink" : "border-line",
                      )}
                    >
                      {r.photo && <img src={r.photo} alt="" loading="lazy" className="mb-4 aspect-[4/3] w-full rounded-xl object-cover" />}
                      <Stars rating={r.rating} className={r.quote ? "mb-3" : "mb-2.5"} />
                      {r.quote && <blockquote className="whitespace-pre-line text-[0.9375rem] leading-[1.5] text-ink">“{r.quote}”</blockquote>}
                      <figcaption className={cn("flex flex-wrap items-center gap-2 text-[0.8125rem] text-ink-3", r.quote && "mt-3")}>
                        <span>{r.name}</span>
                        <Verified />
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )}

      <div
        ref={floatRef}
        aria-hidden
        className={cn(
          "pointer-events-none fixed left-0 top-0 z-[60] block transition-opacity duration-200 ease-[var(--ease-norma)]",
          hovered !== null ? "opacity-100" : "opacity-0",
        )}
      >
        {photo && (
          <img
            loading="lazy"
            src={photo}
            alt=""
            className={cn(
              "max-h-[300px] w-[210px] rounded-2xl shadow-2xl transition-transform duration-200 ease-[var(--ease-norma)]",
              hovered !== null ? "scale-100" : "scale-90",
            )}
          />
        )}
      </div>
    </section>
  );
}
