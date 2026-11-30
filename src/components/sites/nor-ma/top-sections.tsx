"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import { cn } from "@/lib/utils";
import { ArrowRight, Container, OrderLink, Reveal, SHOP_HREF, media } from "./primitives";

/* ------------------------------------------------------------------ Hero */

export function Hero() {
  return (
    <section className="relative z-10 px-4 pt-4">
      <div className="relative mx-auto flex min-h-[84vh] max-w-[1920px] flex-col overflow-hidden rounded-[28px]">
        <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,#3a3b3d_0%,#6b6c6e_55%,#b9bab9_100%)]" />
        <video
          aria-hidden
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={media("/hero/poster.jpg")}
          className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover"
        >
          <source src={media("/hero/video.webm")} type="video/webm" />
          <source src={media("/hero/video.mp4")} type="video/mp4" />
        </video>
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-black/55 via-black/25 to-transparent" />
        <Container className="relative z-10 pt-36">
          <Reveal>
            <div className="flex">
              <span className="inline-flex select-none items-center gap-2 whitespace-nowrap rounded-full bg-white/15 px-3.5 py-2 text-[0.8125rem] font-medium text-white/80 backdrop-blur-md">
                Free worldwide shipping on 2+ Units
              </span>
            </div>
          </Reveal>
          <div className="mt-7 grid grid-cols-[1.15fr_0.85fr] items-start gap-8">
            <Reveal delay={80}>
              <h1 className="text-[length:var(--text-h1)] font-semibold leading-[1.02] tracking-[-0.03em] text-balance">
                <span className="text-white/55">Cut your screen time.</span>
                <br />
                <span className="text-white">In one scan.</span>
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="max-w-[44ch] text-[length:var(--text-body-lg)] font-medium leading-[1.5] text-white/80">
                A <span className="text-white">stainless steel disc</span>. Scan it with your iPhone and the apps you choose
                <span className="text-white"> disappear until you scan again</span>.
              </p>
              <div className="mt-6 flex flex-row flex-wrap items-center gap-3">
                <a
                  href={SHOP_HREF}
                  className="inline-flex h-9 w-auto cursor-pointer items-center justify-center rounded-full bg-white px-4 text-[0.875rem] font-medium text-ink transition-colors hover:bg-white/90"
                >
                  Quick buy
                </a>
                <a
                  href="#features"
                  className="inline-flex h-9 w-auto items-center justify-center rounded-full border border-white/30 bg-white/10 px-4 text-[0.875rem] font-medium text-white backdrop-blur-md transition-colors hover:bg-white/20"
                >
                  What are the features
                </a>
              </div>
            </Reveal>
          </div>
        </Container>
        <div className="pointer-events-none absolute inset-x-0 bottom-8 z-20 flex justify-center px-4">
          <span className="stock-rise inline-flex select-none items-center gap-3 rounded-full bg-white/15 px-5 py-3 text-[1rem] font-medium text-white ring-1 ring-white/25 backdrop-blur-xl">
            <span aria-hidden className="relative flex size-2.5 shrink-0 items-center justify-center">
              <span className="stock-ping absolute size-2.5 rounded-full bg-white" />
              <span className="relative size-2.5 rounded-full bg-white" />
            </span>
            New batch in stock
          </span>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- Trusted by */

const LOGOS = [
  { name: "OpenAI", src: "/logos/openai.svg", h: 25 },
  { name: "Mercury", src: "/logos/mercury.svg", h: 25 },
  { name: "Framer", src: "/logos/framer-2.svg", h: 23 },
  { name: "Disneyland Paris", src: "/logos/disneyland-paris.svg", h: 26 },
  { name: "Walmart", src: "/logos/walmart.svg", h: 22 },
  { name: "Amazon", src: "/logos/amazon.svg", h: 22 },
  { name: "LoveFrom", src: "/logos/lovefrom.svg", h: 21 },
  { name: "Shopify", src: "/logos/shopify.svg", h: 23 },
  { name: "Meta", src: "/logos/meta.png", h: 21 },
];
const SLOTS = 7;

/** Seven slots; every 2s one random slot fades out and swaps to a logo not on screen. */
export function TrustedBy() {
  const [slots, setSlots] = useState(() => LOGOS.slice(0, SLOTS).map((_, i) => i));
  const [opacity, setOpacity] = useState(() => Array.from({ length: SLOTS }, () => 1));
  const slotsRef = useRef(slots);
  useEffect(() => {
    slotsRef.current = slots;
  }, [slots]);

  useEffect(() => {
    let swap = 0;
    const tick = () => {
      const current = slotsRef.current;
      const free = LOGOS.map((_, i) => i).filter((i) => !current.includes(i));
      if (!free.length) return;
      const slot = Math.floor(Math.random() * current.length);
      const next = free[Math.floor(Math.random() * free.length)];
      setOpacity((o) => o.map((v, i) => (i === slot ? 0 : v)));
      swap = window.setTimeout(() => {
        setSlots((s) => s.map((v, i) => (i === slot ? next : v)));
        setOpacity((o) => o.map((v, i) => (i === slot ? 1 : v)));
      }, 420);
    };
    const id = window.setInterval(tick, 2000);
    return () => {
      window.clearInterval(id);
      window.clearTimeout(swap);
    };
  }, []);

  // Cursor-following "Even Meta needs a break" note, eased toward the pointer.
  const [hover, setHover] = useState(false);
  const target = useRef({ x: 0, y: 0 });
  const pos = useRef({ x: 0, y: 0 });
  const tipRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    const loop = () => {
      pos.current.x += (target.current.x - pos.current.x) * 0.2;
      pos.current.y += (target.current.y - pos.current.y) * 0.2;
      if (tipRef.current) tipRef.current.style.transform = `translate(${pos.current.x}px, ${pos.current.y}px)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section className="relative z-0 -mt-8 px-4">
      <div className="mx-auto max-w-[1920px] overflow-hidden rounded-b-[28px] bg-paper-2 px-6 pb-16 pt-24 text-center">
        <p className="mx-auto max-w-[34ch] text-[1.75rem] font-semibold leading-[1.2] tracking-[-0.01em] text-balance text-ink">
          Used by people at these companies.
        </p>
        <div className="mx-auto mt-14 flex w-full max-w-[calc(var(--container-norma)-4rem)] flex-nowrap items-center gap-x-6">
          {slots.map((logoIndex, i) => {
            const logo = LOGOS[logoIndex];
            return (
              <div
                key={i}
                className="relative flex min-w-0 flex-1 basis-0 items-center justify-center transition-opacity duration-500 ease-[var(--ease-norma)]"
                style={{ opacity: opacity[i] ?? 1 }}
              >
                <img
                  src={media(logo.src)}
                  alt={logo.name}
                  loading="lazy"
                  style={{ height: logo.h, width: "auto", filter: "brightness(0) invert(0.25)" }}
                  className="max-w-full shrink-0 object-contain opacity-80"
                />
                {logo.name === "Meta" && (
                  <span
                    className="absolute -inset-x-10 -inset-y-8 block cursor-default"
                    onMouseEnter={(e) => {
                      target.current = { x: e.clientX, y: e.clientY };
                      pos.current = { x: e.clientX, y: e.clientY };
                      setHover(true);
                    }}
                    onMouseMove={(e) => {
                      target.current = { x: e.clientX, y: e.clientY };
                    }}
                    onMouseLeave={() => setHover(false)}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
      <div
        ref={tipRef}
        aria-hidden
        className={cn(
          "pointer-events-none fixed left-0 top-0 z-[60] block transition-opacity duration-200 ease-[var(--ease-norma)]",
          hover ? "opacity-100" : "opacity-0",
        )}
      >
        <span className="-ml-3 -mt-2 inline-block -translate-x-full -translate-y-full whitespace-nowrap rounded-full bg-ink px-3 py-1.5 text-[0.75rem] font-medium italic text-paper shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)]">
          Even Meta needs a break from Meta.
        </span>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- Boundary */

const SCENES = [
  { type: "image", src: "/boundary/scene-1.jpg" },
  { type: "image", src: "/boundary/scene-2.jpg" },
  { type: "image", src: "/boundary/scene-3.jpg" },
  { type: "image", src: "/boundary/scene-4.jpg" },
  { type: "video", src: "/boundary/texture.mp4" },
] as const;

/** Auto-advancing gallery: 4.2s per photo, the closing video runs to its end (8s cap). Pauses off-screen. */
function BoundaryGallery() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const next = useCallback(() => setIndex((i) => (i + 1) % SCENES.length), []);
  const prev = useCallback(() => setIndex((i) => (i - 1 + SCENES.length) % SCENES.length), []);
  const isVideo = SCENES[index].type === "video";

  useEffect(() => {
    const el = rootRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const setBar = (p: number) => {
      if (barRef.current) barRef.current.style.width = `${100 * Math.max(0, Math.min(1, p))}%`;
    };
    if (!visible) {
      videoRef.current?.pause();
      return;
    }
    setBar(0);
    const video = videoRef.current;
    if (isVideo && video) {
      try {
        video.currentTime = 0;
      } catch {}
      video.play().catch(() => {});
    }
    let start: number | null = null;
    let raf = 0;
    const step = (now: number) => {
      if (start === null) start = now;
      if (isVideo) {
        setBar(video && video.duration ? video.currentTime / video.duration : (now - start) / 4000);
      } else {
        const p = (now - start) / 4200;
        setBar(p);
        if (p >= 1) {
          next();
          return;
        }
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    const cap = isVideo ? window.setTimeout(next, 8000) : undefined;
    return () => {
      cancelAnimationFrame(raf);
      if (cap) window.clearTimeout(cap);
    };
  }, [index, visible, isVideo, next]);

  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    const start = pointer.current;
    if (!start) return;
    pointer.current = null;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 30) return;
    if (Math.abs(dx) >= 40) return dx < 0 ? next() : prev();
    const rect = e.currentTarget.getBoundingClientRect();
    if (e.clientX - rect.left < rect.width / 2) prev();
    else next();
  };

  return (
    <div ref={rootRef} className="relative h-full min-h-[600px] overflow-hidden rounded-[28px] bg-coal">
      {SCENES.map((scene, i) => (
        <div
          key={scene.src}
          aria-hidden={i !== index}
          className={cn("absolute inset-0 transition-opacity duration-700 ease-[var(--ease-norma)]", i === index ? "opacity-100" : "opacity-0")}
        >
          {scene.type === "image" ? (
            <img src={media(scene.src)} alt="The Norma disc at home" loading="lazy" className="h-full w-full object-cover object-center" />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-paper">
              <video
                ref={videoRef}
                muted
                playsInline
                preload="none"
                poster={media("/boundary/texture-poster.jpg")}
                onEnded={() => visible && next()}
                className="max-h-[76%] max-w-[76%]"
              >
                <source src={media(scene.src)} type="video/mp4" />
              </video>
            </div>
          )}
        </div>
      ))}
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0 z-10 rounded-[28px] ring-1 ring-inset transition-[box-shadow] duration-700 ease-[var(--ease-norma)]",
          isVideo ? "ring-black/10" : "ring-transparent",
        )}
      />
      <div
        aria-hidden
        className="absolute inset-0 z-10 cursor-pointer touch-pan-y select-none"
        onPointerDown={(e) => {
          pointer.current = { x: e.clientX, y: e.clientY };
        }}
        onPointerUp={onPointerUp}
        onPointerCancel={() => {
          pointer.current = null;
        }}
      />
      <div className="absolute inset-x-0 bottom-5 z-20 flex justify-center">
        <div className="flex items-center gap-1.5 rounded-full bg-black/20 px-2.5 py-1.5 backdrop-blur-md">
          {SCENES.map((scene, i) => {
            const active = i === index;
            return (
              <button
                key={scene.src}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`View ${i + 1} of ${SCENES.length}`}
                aria-current={active}
                className={cn(
                  "relative h-1.5 overflow-hidden rounded-full transition-all duration-300 ease-[var(--ease-norma)]",
                  active ? "w-6 bg-white/40" : "w-1.5 bg-white/45 hover:bg-white/80",
                )}
              >
                {active && <span ref={barRef} aria-hidden className="absolute inset-y-0 left-0 rounded-full bg-white" style={{ width: "0%" }} />}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function Boundary() {
  return (
    <section className="bg-paper py-16">
      <Container>
        <div className="grid grid-cols-2 items-stretch gap-4">
          <Reveal>
            <div className="flex h-full min-h-[600px] flex-col justify-between rounded-[28px] bg-paper-2 p-14">
              <div>
                <h2 className="max-w-[16ch] text-[length:var(--text-h2)] font-semibold leading-[1.1] tracking-[-0.015em] text-ink text-balance">
                  Blocking that lives outside your phone.
                </h2>
                <p className="mt-5 max-w-[38ch] text-[length:var(--text-body-lg)] leading-[1.5] text-ink-2">
                  An app that blocks apps can be switched off from the same phone, in two taps. Norma&apos;s switch is a steel disc. To end a
                  session, you get up and scan it.
                </p>
              </div>
              <div className="mt-10">
                <a
                  href={SHOP_HREF}
                  className="group flex h-12 w-full items-center justify-center gap-2.5 rounded-full bg-ink text-[1rem] font-semibold text-paper transition-[background-color,transform] duration-200 ease-[var(--ease-norma)] hover:bg-ink/90 active:scale-[0.99]"
                >
                  Order
                  <ArrowRight />
                </a>
              </div>
            </div>
          </Reveal>
          <Reveal delay={80} className="h-full">
            <BoundaryGallery />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

/* ----------------------------------------------------------- How it works */

const STEPS = [
  { title: "Build a preset", desc: "Pick the apps to block, once.", img: "/how-it-works-1.jpg" },
  { title: "Scan your Norma", desc: "Hold your iPhone to the disc.", img: "/how-it-works-2.jpg" },
  { title: "They disappear", desc: "Gone until you scan again.", img: "/how-it-works-3.jpg" },
];

export function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-24 bg-paper py-32">
      <Container>
        <Reveal>
          <h2 className="text-[length:var(--text-h2)] font-semibold leading-[1.1] tracking-[-0.015em] text-balance">How it works.</h2>
          <p className="mt-4 max-w-[46ch] text-[length:var(--text-body-lg)] leading-[1.5] text-ink-2">
            Pick your apps once. Scan to block them, scan again to get them back.
          </p>
        </Reveal>
        <div className="mt-16 grid grid-cols-3 gap-5">
          {STEPS.map((step, i) => (
            <Reveal key={step.title} delay={i * 110}>
              <div className="group flex h-full flex-col overflow-hidden rounded-[36px] border border-line bg-paper transition-colors duration-300 ease-[var(--ease-norma)] hover:border-ink/20">
                <div className="p-7">
                  <span className="nums flex size-7 items-center justify-center rounded-full border border-line text-[0.8125rem] font-semibold text-ink-2 transition-colors group-hover:border-ink/40 group-hover:text-ink">
                    {i + 1}
                  </span>
                  <h3 className="mt-4 text-[length:var(--text-h3)] font-semibold text-ink">{step.title}</h3>
                  <p className="mt-1.5 text-[0.9375rem] leading-[1.45] text-ink-2">{step.desc}</p>
                </div>
                <div className="relative min-h-[240px] w-full flex-1 overflow-hidden border-t border-line">
                  <img
                    loading="lazy"
                    src={media(step.img)}
                    alt={`Norma: ${step.title}`}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-[600ms] ease-[var(--ease-norma)] group-hover:scale-[1.05]"
                  />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={120}>
          <p className="mt-12 flex flex-wrap items-center justify-center gap-2 text-[0.9375rem] text-ink-3">
            Or start a scan from
            {["Siri", "Action Button", "Widget"].map((s) => (
              <span key={s} className="select-none rounded-full bg-paper-2 px-2.5 py-1 text-[0.8125rem] font-medium text-ink">
                {s}
              </span>
            ))}
          </p>
        </Reveal>
        <Reveal delay={160}>
          <div className="mt-8 flex justify-center">
            <OrderLink />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
