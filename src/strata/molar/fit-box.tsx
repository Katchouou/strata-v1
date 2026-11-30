"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Shows a Molar component at its natural size, scaled to fit the box instead of being
 * squeezed: the child is laid out at `width` (or its own max-content width), measured, then
 * scaled with a transform, so controls keep their real proportions and never re-wrap.
 * - `max` lets small components grow on big showcase cards.
 * - `min` keeps wide components readable: below it the component is cropped instead of
 *   shrunk further, anchored top-left, with a fade on the cropped edge.
 * `anchorY="bottom"` keeps the bottom edge when cropping vertically (e.g. player controls).
 * The box needs a height.
 */
export function FitBox({ children, width, max = 1, min = 0, pad = 24, anchorY = "top", className }: { children: ReactNode; width?: number; max?: number; min?: number; pad?: number; anchorY?: "top" | "bottom"; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState<{ s: number; cropX: boolean; cropY: boolean } | null>(null);

  useLayoutEffect(() => {
    const b = box.current;
    const i = inner.current;
    if (!b || !i) return;
    const measure = () => {
      // scrollWidth also counts children that overflow their own container.
      const w = Math.max(i.offsetWidth, i.scrollWidth);
      const h = Math.max(i.offsetHeight, i.scrollHeight);
      if (!w || !h) return;
      const availW = b.clientWidth - pad * 2;
      const availH = b.clientHeight - pad * 2;
      const s = Math.max(min, Math.min(max, availW / w, availH / h));
      setFit({ s, cropX: w * s > availW + 1, cropY: h * s > availH + 1 });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(b);
    ro.observe(i);
    return () => ro.disconnect();
  }, [max, min, pad, anchorY]);

  const x = fit?.cropX ? `${pad}px` : "50%";
  const fromBottom = fit?.cropY && anchorY === "bottom";
  const y = fit?.cropY ? (fromBottom ? `calc(100% - ${pad}px)` : `${pad}px`) : "50%";
  const tx = fit?.cropX ? "0" : "-50%";
  const ty = fit?.cropY ? (fromBottom ? "-100%" : "0") : "-50%";
  const mask = [fit?.cropX && "linear-gradient(to right, #000 78%, transparent)", fit?.cropY && (fromBottom ? "linear-gradient(to top, #000 72%, transparent)" : "linear-gradient(to bottom, #000 72%, transparent)")].filter(Boolean).join(", ");

  return (
    <div ref={box} className={cn("relative h-full w-full overflow-hidden", className)} style={mask ? { maskImage: mask, WebkitMaskImage: mask, maskComposite: "intersect", WebkitMaskComposite: "source-in" } : undefined}>
      <div
        ref={inner}
        className="absolute"
        style={{
          left: x,
          top: y,
          width: width ?? "max-content",
          transformOrigin: `${fit?.cropX ? "left" : "center"} ${fit?.cropY ? (fromBottom ? "bottom" : "top") : "center"}`,
          transform: `translate(${tx}, ${ty}) scale(${fit?.s ?? 1})`,
          visibility: fit ? "visible" : "hidden",
        }}
      >
        {children}
      </div>
    </div>
  );
}
