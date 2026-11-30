"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { cn } from "@/lib/utils";
import { CloseIcon, Container, SITE, media } from "./primitives";
import { RegionMenu } from "./region-menu";

/**
 * There is no backend in this clone: a valid email reveals the source's fallback
 * code (WELCOME10) instead of posting to /api/waitlist.
 */
const DISCOUNT_CODE = "WELCOME10";
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const KEY_SUBSCRIBED = "norma_waitlist";
const KEY_CODE = "norma_waitlist_code";
const KEY_LAST_SHOWN = "norma_waitlist_last_shown";

function useCopy(text: string) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {}
  };
  return { copied, copy };
}

/* ----------------------------------------------------------------- Footer */

function FooterSignup() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [code, setCode] = useState("");
  const { copied, copy } = useCopy(code);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!EMAIL.test(email)) {
      setError("Please enter a valid email.");
      return;
    }
    setCode(DISCOUNT_CODE);
  };

  if (code) {
    return (
      <div className="mt-6 w-full max-w-sm">
        <p className="text-[0.9375rem] font-medium text-ink">Your 10% code.</p>
        <button
          type="button"
          onClick={copy}
          aria-label="Copy discount code"
          className="mt-3 flex w-full items-center justify-between gap-3 rounded-full border border-line bg-paper px-5 py-2.5 text-ink transition-colors hover:border-ink"
        >
          <span className="font-mono text-[0.9375rem] font-semibold tracking-[0.15em]">{code}</span>
          <span className="text-[0.8125rem] text-ink-2">{copied ? "Copied" : "Copy"}</span>
        </button>
      </div>
    );
  }

  return (
    <>
      <form onSubmit={submit} noValidate className="mt-6 flex w-full max-w-sm items-center gap-2 rounded-full border border-line p-1.5 ps-5">
        <input
          type="email"
          required
          aria-label="Email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (error) setError("");
          }}
          placeholder="you@email.com"
          className="min-w-0 flex-1 bg-transparent text-[0.9375rem] text-ink outline-none transition-opacity placeholder:text-ink-3"
        />
        <button type="submit" className="inline-flex h-9 shrink-0 items-center rounded-full bg-ink px-4 text-[0.875rem] font-medium text-paper transition-colors hover:bg-ink/85">
          Get 10% off
        </button>
      </form>
      {error && <p className="mt-2 text-[0.8125rem] text-ink-2">{error}</p>}
    </>
  );
}

const COLUMNS = [
  {
    title: "Explore",
    links: [
      { label: "How it works", href: "#how" },
      { label: "Features", href: "#features" },
      { label: "Shop", href: `${SITE}/shop` },
      { label: "FAQ", href: `${SITE}/faq` },
    ],
  },
  {
    title: "Product",
    links: [
      { label: "Norma for Mac", href: `${SITE}/mac` },
      { label: "Download app", href: `${SITE}/app` },
      { label: "For teams", href: `${SITE}/business` },
      { label: "Norma vs Brick", href: `${SITE}/brick-alternative` },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Our story", href: `${SITE}/story` },
      { label: "Affiliates", href: `${SITE}/affiliates` },
      { label: "Student 20% off", href: `${SITE}/student` },
    ],
  },
  {
    title: "Contact",
    links: [
      { label: "Support", href: `${SITE}/support` },
      { label: "Email", href: "mailto:contact@nor.ma" },
      { label: "Instagram", href: "https://instagram.com/nordotma", external: true },
      { label: "X", href: "https://x.com/nordotma", external: true },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-paper py-20">
      <Container>
        <div className="grid grid-cols-[1.3fr_2.4fr] gap-16">
          <div className="max-w-sm">
            <img loading="lazy" src="/sites/nor-ma/root/wordmarkblack.svg" alt="Norma" className="h-[18px] w-auto" />
            <p className="mt-4 text-[0.9375rem] leading-[1.5] text-ink-2">A steel disc that blocks the apps you choose.</p>
            <FooterSignup />
            <RegionMenu openUp className="mt-6 inline-block" />
          </div>
          <div className="grid grid-cols-4 gap-x-8 gap-y-10">
            {COLUMNS.map((col) => (
              <div key={col.title}>
                <p className="text-[0.8125rem] font-semibold text-ink">{col.title}</p>
                <ul className="mt-3.5 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        {...("external" in link && link.external ? { target: "_blank", rel: "noreferrer" } : {})}
                        className="text-[0.875rem] text-ink-2 transition-colors hover:text-ink"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-14 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6 text-[0.8125rem] text-ink-3">
          <span>© 2026 Norma. All rights reserved.</span>
          <span className="flex flex-wrap gap-x-5 gap-y-1">
            <a className="transition-colors hover:text-ink" href={`${SITE}/legal/privacy-policy`}>
              Privacy
            </a>
            <a className="transition-colors hover:text-ink" href={`${SITE}/legal/shipping-refund-policy`}>
              Shipping &amp; Refund
            </a>
          </span>
        </div>
      </Container>
    </footer>
  );
}

/* ------------------------------------------------------- 10% off popup */

/**
 * Opens on its own 4s after load (at most once a day, tracked in localStorage).
 * Closing it leaves the "Get 10% off" pill in the bottom-left corner, which reopens it.
 */
export function WaitlistPopup() {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pill, setPill] = useState(false);
  const [pillIn, setPillIn] = useState(false);
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [code, setCode] = useState("");
  const closeTimer = useRef<number | null>(null);
  const { copied, copy } = useCopy(code);

  const showPill = () => {
    setPill(true);
    requestAnimationFrame(() => requestAnimationFrame(() => setPillIn(true)));
  };
  const openModal = () => {
    try {
      localStorage.setItem(KEY_LAST_SHOWN, String(Date.now()));
    } catch {}
    setMounted(true);
    requestAnimationFrame(() => requestAnimationFrame(() => setVisible(true)));
  };
  const closeModal = () => {
    setVisible(false);
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setMounted(false), 300);
    if (!done) showPill();
  };

  useEffect(() => {
    let subscribed = false;
    let lastShown = 0;
    let savedCode = "";
    try {
      subscribed = localStorage.getItem(KEY_SUBSCRIBED) === "subscribed";
      lastShown = Number(localStorage.getItem(KEY_LAST_SHOWN) || 0);
      savedCode = localStorage.getItem(KEY_CODE) || "";
    } catch {}
    // Restore saved state on the next frame (after hydration).
    const restore = requestAnimationFrame(() => {
      if (subscribed) {
        setCode(savedCode || DISCOUNT_CODE);
        setDone(true);
      } else showPill();
    });
    if (Date.now() - lastShown < 864e5) return () => cancelAnimationFrame(restore);

    let fired = false;
    const fire = () => {
      if (fired) return;
      fired = true;
      document.removeEventListener("visibilitychange", onVisible);
      openModal();
    };
    const onVisible = () => {
      if (document.visibilityState === "visible") window.setTimeout(fire, 600);
    };
    const t = window.setTimeout(fire, 4000);
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      cancelAnimationFrame(restore);
      window.clearTimeout(t);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!EMAIL.test(email)) {
      setError("Please enter a valid email.");
      return;
    }
    setCode(DISCOUNT_CODE);
    setDone(true);
    try {
      localStorage.setItem(KEY_SUBSCRIBED, "subscribed");
      localStorage.setItem(KEY_CODE, DISCOUNT_CODE);
    } catch {}
    setPill(false);
    setPillIn(false);
  };

  return (
    <>
      {mounted && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={closeModal}
          className={cn(
            "fixed inset-0 z-[100] flex items-center justify-center bg-ink/40 p-4 backdrop-blur-sm transition-opacity duration-300",
            visible ? "opacity-100" : "opacity-0",
          )}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={cn(
              "relative w-full max-w-md overflow-hidden rounded-[28px] bg-paper p-10 shadow-2xl transition-all duration-300 ease-[var(--ease-norma)]",
              visible ? "translate-y-0 scale-100 opacity-100" : "translate-y-6 scale-[0.97] opacity-0",
            )}
          >
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close"
              className="absolute right-4 top-4 z-10 flex size-8 items-center justify-center rounded-full bg-paper/90 text-ink shadow-sm ring-1 ring-ink/5 backdrop-blur-md transition-colors hover:bg-paper"
            >
              <CloseIcon strokeWidth={1.5} />
            </button>
            {done ? (
              <div className="text-center">
                <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-ink text-paper">
                  <svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m5 10.5 3.5 3.5L15 7" />
                  </svg>
                </div>
                <h2 className="mt-5 text-[1.625rem] font-semibold leading-[1.1] tracking-[-0.02em] text-ink">Your 10% code.</h2>
                <p className="mt-3 text-[0.9375rem] leading-[1.5] text-ink-2">Copy it and use it at checkout.</p>
                <button
                  type="button"
                  onClick={copy}
                  aria-label="Copy discount code"
                  className="mt-6 flex w-full items-center justify-between gap-3 rounded-2xl border border-line bg-paper px-5 py-4 text-ink transition-colors hover:border-ink"
                >
                  <span className="font-mono text-[1.0625rem] font-semibold tracking-[0.18em]">{code}</span>
                  <span className="shrink-0 text-[0.8125rem] font-medium text-ink-2">{copied ? "Copied" : "Copy"}</span>
                </button>
              </div>
            ) : (
              <>
                <img src={media("/promo.jpg")} alt="" className="-mx-10 -mt-10 mb-7 block aspect-video w-[calc(100%+5rem)] max-w-none object-cover" />
                <h2 className="text-[1.625rem] font-semibold leading-[1.1] tracking-[-0.02em] text-balance text-ink">Get 10% off your Norma.</h2>
                <p className="mt-3 text-[0.9375rem] leading-[1.5] text-ink-2">Drop your email and your 10% code appears right here. Copy it and use it at checkout.</p>
                <form onSubmit={submit} noValidate className="mt-6 flex flex-col gap-2.5">
                  <input
                    type="email"
                    required
                    aria-label="Email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError("");
                    }}
                    placeholder="you@email.com"
                    className="h-12 w-full rounded-full border border-line bg-paper px-5 text-[0.9375rem] text-ink outline-none transition-colors placeholder:text-ink-3 focus:border-ink"
                  />
                  <button type="submit" className="h-12 w-full rounded-full bg-ink text-[0.9375rem] font-semibold text-paper transition-transform hover:bg-ink/90 active:scale-[0.99]">
                    Get my 10% code
                  </button>
                </form>
                {error ? (
                  <p className="mt-3 text-center text-[0.8125rem] text-ink-2">{error}</p>
                ) : (
                  <p className="mt-3 text-center text-[0.75rem] text-ink-3">Your code appears instantly. No spam.</p>
                )}
              </>
            )}
          </div>
        </div>
      )}
      {pill && !mounted && (
        <button
          type="button"
          onClick={() => {
            setPillIn(false);
            openModal();
          }}
          aria-label="Get 10% off"
          className={cn(
            "fixed bottom-4 left-4 z-[90] inline-flex items-center gap-2 rounded-full border border-line bg-paper/90 py-2.5 pl-3 pr-4 text-[0.8125rem] font-medium text-ink shadow-lg backdrop-blur-md transition-all duration-300 ease-[var(--ease-norma)] hover:bg-paper",
            pillIn ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
          )}
        >
          <span className="flex size-5 items-center justify-center rounded-full bg-ink text-[0.625rem] font-bold text-paper">%</span>
          Get 10% off
        </button>
      )}
    </>
  );
}
