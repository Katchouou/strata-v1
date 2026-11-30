"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { faq, moments, posts } from "./data";
import { GlobeCanvas } from "./globe-canvas";
import { ArrowRight, Container, Reveal, SHOP_HREF, SITE, media } from "./primitives";

/* ---------------------------------------------------------------- Moments */

const Chevron = ({ dir }: { dir: -1 | 1 }) => (
  <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d={dir < 0 ? "M10 3.5 5.5 8l4.5 4.5" : "M6 3.5 10.5 8 6 12.5"} />
  </svg>
);

export function Moments() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollBy = (dir: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector("figure");
    track.scrollLeft += dir * (card ? card.getBoundingClientRect().width + 16 : 360);
  };
  const gutter = "max(2rem, calc((100vw - 1040px) / 2 + 2rem))";

  return (
    <section className="overflow-hidden bg-paper py-16">
      <Container>
        <Reveal>
          <div className="flex items-end justify-between gap-6">
            <div>
              <h2 className="max-w-[18ch] text-[length:var(--text-h2)] font-semibold leading-[1.1] tracking-[-0.015em] text-balance">
                A preset for each part of your day.
              </h2>
              <p className="mt-4 max-w-[48ch] text-[length:var(--text-body-lg)] leading-[1.5] text-ink-2">
                Each preset has its own list of apps. One scan starts the one you need.
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              {([-1, 1] as const).map((dir) => (
                <button
                  key={dir}
                  type="button"
                  aria-label={dir < 0 ? "Previous" : "Next"}
                  onClick={() => scrollBy(dir)}
                  className="flex size-11 items-center justify-center rounded-full border border-line bg-paper text-ink transition-colors hover:border-ink/40"
                >
                  <Chevron dir={dir} />
                </button>
              ))}
            </div>
          </div>
        </Reveal>
        <Reveal delay={80}>
          {/* Full-bleed track whose first card lines up with the 1040px container. */}
          <div className="ml-[calc(-50vw+50%)] mr-[calc(-50vw+50%)] w-screen">
            <div
              ref={trackRef}
              className="mt-12 flex snap-x gap-4 overflow-x-auto scroll-smooth pb-2 [&::-webkit-scrollbar]:hidden"
              style={{ scrollbarWidth: "none", paddingLeft: gutter, paddingRight: gutter, scrollPaddingLeft: gutter }}
            >
              {moments.map((m) => (
                <figure key={m.title} className="w-[340px] shrink-0 snap-start">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-coal">
                    <img src={m.img} alt="" aria-hidden loading="lazy" className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: m.pos }} />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="flex items-center gap-2.5 rounded-full border border-white/25 bg-white/15 py-1.5 pl-4 pr-1.5 backdrop-blur-md">
                        <span className="text-[0.9375rem] font-semibold text-white">{m.title}</span>
                        <span className="rounded-full bg-black/35 px-2.5 py-1 text-[0.75rem] font-medium leading-none text-white/90">{m.count} apps</span>
                      </span>
                    </div>
                  </div>
                  <figcaption className="mt-4 px-1 text-[0.9375rem] leading-[1.5] text-ink-2">{m.desc}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------ Grab reveal */

/** Full-screen video scrubbed by scroll: 0 → 2.7s while the section top moves from 70% to -10% of the viewport. */
export function GrabReveal() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    const section = sectionRef.current;
    if (!video || !section) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const io = new IntersectionObserver(([e]) => e.isIntersecting && video.play().catch(() => {}), { threshold: 0.4 });
      io.observe(section);
      return () => io.disconnect();
    }

    const preload = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        preload.disconnect();
        video.preload = "auto";
        video.load();
        video
          .play()
          .then(() => video.pause())
          .catch(() => {});
      },
      { rootMargin: "1200px 0px" },
    );
    preload.observe(section);

    let shown = 0;
    let raf = 0;
    let running = false;
    const tick = () => {
      const duration = video.duration;
      if (isFinite(duration) && duration > 0) {
        const vh = window.innerHeight;
        const progress = Math.min(1, Math.max(0, (0.7 * vh - section.getBoundingClientRect().top) / (0.8 * vh)));
        const goal = progress * Math.min(duration, 2.7);
        shown += (goal - shown) * 0.12;
        if (video.readyState >= 2 && Math.abs(video.currentTime - shown) > 0.004) {
          try {
            video.currentTime = shown;
          } catch {}
        }
      }
      raf = requestAnimationFrame(tick);
    };
    const near = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !running) {
          running = true;
          raf = requestAnimationFrame(tick);
        } else if (!e.isIntersecting && running) {
          running = false;
          cancelAnimationFrame(raf);
        }
      },
      { rootMargin: "100% 0px 100% 0px" },
    );
    near.observe(section);

    return () => {
      preload.disconnect();
      near.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative h-screen overflow-hidden bg-paper">
      <video
        ref={videoRef}
        muted
        playsInline
        preload="none"
        poster={media("/reveal/norma-grab-poster.jpg")}
        aria-label="Order your Norma."
        className="h-full w-full object-cover"
      >
        <source src={media("/reveal/norma-grab.mp4")} type="video/mp4" />
      </video>
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[26vh] bg-gradient-to-t from-paper to-[rgb(255_255_255/0)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col items-center gap-5 px-6 pb-14">
        <h2 className="text-center text-[length:var(--text-h2)] font-semibold tracking-[-0.015em] text-ink text-balance">Order your Norma.</h2>
        <a
          href={SHOP_HREF}
          className="group pointer-events-auto inline-flex h-12 items-center justify-center gap-2.5 rounded-full bg-ink px-7 text-[1rem] font-semibold text-paper transition-[background-color,transform] duration-200 ease-[var(--ease-norma)] hover:bg-ink/90 active:scale-[0.99]"
        >
          Order
          <ArrowRight />
        </a>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- Mac + FAQ */

/** Tap "Block" on the phone: phone video plays, phone lifts to the disc, then the Mac video plays. */
function MacShowcaseVideo() {
  const macRef = useRef<HTMLVideoElement>(null);
  const phoneRef = useRef<HTMLVideoElement>(null);
  const timers = useRef<number[]>([]);
  const [lifted, setLifted] = useState(false);
  const [disc, setDisc] = useState(false);
  const [started, setStarted] = useState(false);

  const clear = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };
  useEffect(() => clear, []);
  const reset = (v: HTMLVideoElement | null) => {
    if (!v) return;
    v.pause();
    v.currentTime = 0;
  };

  const start = () => {
    clear();
    setLifted(false);
    setDisc(false);
    setStarted(true);
    const phone = phoneRef.current;
    const mac = macRef.current;
    if (phone) {
      phone.currentTime = 0;
      phone.play().catch(() => {});
    }
    if (mac) {
      mac.currentTime = 0;
      mac.pause();
    }
    const at = (ms: number, fn: () => void) => timers.current.push(window.setTimeout(fn, ms));
    at(2100, () => macRef.current?.play().catch(() => {}));
    at(1000, () => setDisc(true));
    at(3200, () => setDisc(false));
    at(1200, () => setLifted(true));
    at(2700, () => setLifted(false));
  };

  return (
    <div className="relative mt-12 flex items-end justify-between gap-6">
      <div className="relative aspect-[1440/930] w-[74%] shrink-0 overflow-hidden rounded-[20px] border border-line-inverse bg-coal-2">
        <video
          ref={macRef}
          aria-hidden
          muted
          playsInline
          preload="none"
          poster={media("/mac/onmymac-poster.jpg")}
          onEnded={() => reset(macRef.current)}
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src={media("/mac/onmymac.webm")} type="video/webm" />
          <source src={media("/mac/onmymac.mp4")} type="video/mp4" />
        </video>
      </div>
      <div className="relative z-10 w-[20%] shrink-0">
        <div className={cn("transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]", lifted ? "-translate-y-[10.3%]" : "translate-y-0")}>
          <div className="relative aspect-[540/1170] w-full overflow-hidden rounded-[24px] border border-line-inverse bg-coal-2">
            <video
              ref={phoneRef}
              aria-hidden
              muted
              playsInline
              preload="none"
              poster={media("/mac/iphonescan-poster.jpg")}
              onEnded={() => {
                reset(phoneRef.current);
                setLifted(false);
                setDisc(false);
                setStarted(false);
              }}
              className="absolute inset-0 h-full w-full object-cover"
            >
              <source src={media("/mac/iphonescan.webm")} type="video/webm" />
              <source src={media("/mac/iphonescan.mp4")} type="video/mp4" />
            </video>
            <div
              aria-hidden
              className={cn(
                "pointer-events-none absolute left-1/2 top-[30%] z-30 flex -translate-x-1/2 flex-col items-center gap-1 transition-opacity duration-500 ease-[var(--ease-norma)]",
                started ? "opacity-0" : "opacity-100",
              )}
            >
              <span className="whitespace-nowrap rounded-full bg-ink px-2.5 py-1 text-[0.625rem] font-semibold tracking-tight text-paper shadow-[0_4px_14px_rgba(0,0,0,0.25)]">
                Tap Block
              </span>
              <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="animate-bounce text-ink">
                <path d="M8 3v9M4.5 8.5 8 12l3.5-3.5" />
              </svg>
            </div>
            <button
              type="button"
              onClick={start}
              aria-label="Tap Block to start the demo"
              className="absolute left-1/2 top-[52%] z-20 aspect-square w-[48%] -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full opacity-0 outline-none focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-ink/40"
            />
          </div>
        </div>
      </div>
      <img
        loading="lazy"
        src={media("/mac/disc.png")}
        alt=""
        aria-hidden
        className={cn(
          "pointer-events-none absolute left-[90%] top-0 z-0 w-[20%] max-w-none -translate-x-1/2 -translate-y-1/2 select-none drop-shadow-[0_14px_40px_rgba(0,0,0,0.5)] transition-opacity duration-500 ease-[var(--ease-norma)]",
          disc ? "opacity-100" : "opacity-0",
        )}
      />
    </div>
  );
}

function Faq() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section id="faq" className="scroll-mt-24 py-16">
      <Container>
        <Reveal>
          <h2 className="max-w-[16ch] text-[length:var(--text-h2)] font-semibold leading-[1.1] tracking-[-0.015em] text-balance">Questions.</h2>
        </Reveal>
        <Reveal delay={80}>
          <div className="mt-12 overflow-hidden rounded-2xl border border-line">
            {faq.map((item, i) => {
              const isOpen = open === i;
              return (
                <div key={item.q} className={cn("bg-paper hover:bg-paper-2", i > 0 && "border-t border-line")}>
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      className="flex w-full cursor-pointer items-center justify-between gap-6 px-8 py-5 text-left text-[length:var(--text-body-lg)] font-medium text-ink"
                    >
                      <span className="flex items-center gap-3.5">
                        <svg width="21" height="21" fill="currentColor" viewBox="0 0 256 256" className="shrink-0 text-ink-3" aria-hidden>
                          {item.icon.map((d) => (
                            <path key={d} d={d} />
                          ))}
                        </svg>
                        <span>{item.q}</span>
                      </span>
                      <span aria-hidden className={cn("shrink-0 text-ink-3 transition-transform duration-300 ease-[var(--ease-norma)]", isOpen && "rotate-45")}>
                        <svg viewBox="0 0 16 16" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                          <path d="M8 3v10M3 8h10" />
                        </svg>
                      </span>
                    </button>
                  </h3>
                  <div className={cn("grid transition-[grid-template-rows] duration-300 ease-[var(--ease-norma)]", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                    <div className="overflow-hidden">
                      <p
                        className={cn(
                          "max-w-[70ch] px-8 pb-6 text-[length:var(--text-body)] leading-[1.55] text-ink-2 transition-opacity duration-300",
                          isOpen ? "opacity-100" : "opacity-0",
                        )}
                      >
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

export function MacAndFaq() {
  return (
    <div className="bg-paper px-4">
      <div className="mx-auto max-w-[1920px] overflow-hidden rounded-[28px] bg-paper-2">
        <section className="pb-14 pt-24">
          <Container>
            <Reveal>
              <h2 className="max-w-[18ch] text-[length:var(--text-h2)] font-semibold leading-[1.1] tracking-[-0.015em] text-balance">
                Your Mac, blocked by the same scan.
              </h2>
              <p className="mt-4 max-w-[50ch] text-[length:var(--text-body-lg)] leading-[1.5] text-ink-2">
                When a session starts on your iPhone, the sites you chose are blocked on your Mac too, in every browser. They come back when you scan
                again.
              </p>
            </Reveal>
            <Reveal delay={80}>
              <div className="mt-12">
                <MacShowcaseVideo />
              </div>
            </Reveal>
            <Reveal delay={120}>
              <a href={`${SITE}/mac`} className="group mt-8 inline-flex items-center gap-2 text-[0.9375rem] font-medium text-ink transition-colors hover:text-ink-2">
                See Norma for Mac
                <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="transition-transform duration-300 ease-[var(--ease-norma)] group-hover:translate-x-1">
                  <path d="M3 8h9M8.5 4l4 4-4 4" />
                </svg>
              </a>
            </Reveal>
          </Container>
        </section>
        <Faq />
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- Journal */

export function Journal() {
  const [featured, ...rest] = posts;
  const imgHover = "absolute inset-0 h-full w-full object-cover transition-transform duration-[600ms] ease-[var(--ease-norma)] group-hover:scale-[1.04]";

  return (
    <section className="bg-paper py-16">
      <Container>
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
            <div className="max-w-[26ch]">
              <h2 className="text-[length:var(--text-h2)] font-semibold leading-[1.1] tracking-[-0.015em] text-balance">Journal.</h2>
              <p className="mt-4 max-w-[46ch] text-[length:var(--text-body-lg)] leading-[1.5] text-ink-2">Articles on attention and screen time.</p>
            </div>
            <a href={`${SITE}/blog`} className="group inline-flex shrink-0 items-center gap-1.5 text-[0.875rem] font-medium text-ink-2 transition-colors hover:text-ink">
              Read all
              <ArrowRight size={14} />
            </a>
          </div>
        </Reveal>
        <div className="mt-12 grid grid-cols-[1.4fr_1fr] gap-12">
          <Reveal delay={80}>
            <a className="group block" href={`${SITE}${featured.href}`}>
              <div className="relative aspect-[16/10] overflow-hidden rounded-[24px] bg-paper-2">
                <img alt={featured.title} loading="lazy" src={featured.img} className={imgHover} />
                <span className="absolute bottom-3.5 left-3.5 rounded-full bg-paper px-3 py-1 text-[0.78rem] font-semibold text-ink shadow-[0_2px_8px_rgba(0,0,0,0.12)] ring-1 ring-ink/5">
                  {featured.tag}
                </span>
                <span className="absolute bottom-3.5 right-3.5 rounded-full bg-paper px-3 py-1 text-[0.78rem] font-medium text-ink-2 shadow-[0_2px_8px_rgba(0,0,0,0.12)] ring-1 ring-ink/5">
                  6 min read
                </span>
              </div>
              <h3 className="mt-5 max-w-[24ch] text-[length:var(--text-h3)] font-semibold leading-[1.15] tracking-[-0.015em] text-ink">{featured.title}</h3>
              <p className="mt-2.5 line-clamp-2 max-w-[54ch] text-[length:var(--text-body)] leading-[1.5] text-ink-2">{featured.desc}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-[0.875rem] font-semibold text-ink">
                Read
                <ArrowRight size={14} />
              </span>
            </a>
          </Reveal>
          <Reveal delay={140}>
            <div className="flex flex-col">
              {rest.map((post, i) => (
                <a key={post.href} className={cn("group flex items-start gap-4 py-5", i > 0 && "border-t border-line")} href={`${SITE}${post.href}`}>
                  <div className="relative aspect-square w-24 shrink-0 overflow-hidden rounded-xl bg-paper-2">
                    <img alt={post.title} loading="lazy" src={post.img} className={imgHover} />
                  </div>
                  <div className="min-w-0 pt-0.5">
                    <div className="flex items-center gap-2 text-[0.75rem] text-ink-3">
                      <span className="rounded-full border border-line px-2 py-0.5 font-medium text-ink-2">{post.tag}</span>
                      <span>{post.date}</span>
                    </div>
                    <h3 className="mt-2 line-clamp-2 text-[1.0625rem] font-semibold leading-snug tracking-[-0.01em] text-ink">{post.title}</h3>
                  </div>
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------ Object globe */

export function ObjectGlobe() {
  return (
    <section id="object" className="bg-paper px-4 py-16">
      <Reveal>
        <div className="relative mx-auto flex min-h-[78vh] max-w-[1920px] flex-col justify-center overflow-hidden rounded-[28px]">
          <GlobeCanvas className="absolute inset-0 z-0" />
          <Container className="relative z-10 flex w-full flex-col items-center py-24 text-center">
            <h2 className="max-w-[16ch] text-[length:var(--text-h2)] font-semibold leading-[1.05] tracking-[-0.015em] text-paper text-balance">
              One payment. No subscription.
            </h2>
            <a
              href={SHOP_HREF}
              className="group mt-8 inline-flex h-12 shrink-0 items-center justify-center gap-2.5 rounded-full bg-paper px-7 text-[1rem] font-semibold text-ink transition-[background-color,transform] duration-200 ease-[var(--ease-norma)] hover:bg-paper/90 active:scale-[0.99]"
            >
              Get your Norma
              <ArrowRight />
            </a>
          </Container>
        </div>
      </Reveal>
    </section>
  );
}
