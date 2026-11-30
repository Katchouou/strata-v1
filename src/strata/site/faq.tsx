"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Icon, type IconName } from "../ui/icons";

export type FaqItem = { q: string; a: string; icon: IconName };

/** The reference's single-open accordion: icon, question, rotating plus, grid-rows height animation. */
export function FaqList({ items, className }: { items: FaqItem[]; className?: string }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className={cn("overflow-hidden rounded-2xl border border-line", className)}>
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q} className={cn("bg-bg transition-colors hover:bg-subtle", i > 0 && "border-t border-line")}>
            <h3>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="flex w-full cursor-pointer items-center justify-between gap-6 px-6 py-5 text-left text-[length:var(--text-body-lg)] font-medium text-fg sm:px-8"
              >
                <span className="flex items-center gap-3.5">
                  <Icon name={item.icon} size={20} className="shrink-0 text-fg-3" />
                  <span>{item.q}</span>
                </span>
                <span aria-hidden className={cn("shrink-0 text-fg-3 transition-transform duration-300 ease-[var(--ease-strata)]", isOpen && "rotate-45")}>
                  <Icon name="plus" size={18} />
                </span>
              </button>
            </h3>
            <div className={cn("grid transition-[grid-template-rows] duration-300 ease-[var(--ease-strata)]", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
              <div className="overflow-hidden">
                <p className={cn("max-w-[70ch] px-6 pb-6 text-[1rem] leading-[1.55] text-fg-2 transition-opacity duration-300 sm:px-8", isOpen ? "opacity-100" : "opacity-0")}>{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
