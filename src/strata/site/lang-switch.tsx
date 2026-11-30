"use client";

import { type MouseEvent } from "react";
import { Menu } from "@base-ui/react/menu";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { LANGS, langShort, switchHref, type Lang } from "../i18n";
import { useLang } from "../i18n/context";
import { Icon } from "../ui/icons";

const STORAGE_KEY = "strata_lang";

/** Follows a language link, keeping the query string and hash (e.g. catalog filters). */
function go(e: MouseEvent<HTMLAnchorElement>, to: Lang) {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
  e.preventDefault();
  try {
    localStorage.setItem(STORAGE_KEY, to);
  } catch {}
  window.location.assign(switchHref(window.location.pathname, to) + window.location.search + window.location.hash);
}

/**
 * Language menu. `iconOnly` renders the trigger as a bare globe icon whose look comes from
 * `className` (the header nav pill styles it like its other items).
 */
export function LangMenu({ dark = false, iconOnly = false, openUp = false, className }: { dark?: boolean; iconOnly?: boolean; openUp?: boolean; className?: string }) {
  const lang = useLang();
  const pathname = usePathname() ?? "/";
  return (
    <Menu.Root>
      <Menu.Trigger
        aria-label={lang === "zh" ? "语言：简体中文" : "Language: English"}
        className={cn(
          iconOnly
            ? "inline-flex items-center"
            : cn(
                "inline-flex h-10 items-center gap-1.5 rounded-full px-3 text-[0.8125rem] font-medium transition-colors data-[popup-open]:[&>svg:last-child]:rotate-180",
                dark ? "bg-white/15 text-white/80 hover:text-white" : "border border-line bg-bg/80 text-fg-2 backdrop-blur-md hover:border-fg/30 hover:text-fg",
              ),
          className,
        )}
      >
        <Icon name="globe" size={iconOnly ? 15 : 14} />
        {!iconOnly && (
          <>
            <span>{langShort[lang]}</span>
            <Icon name="chevron" size={12} className="transition-transform" />
          </>
        )}
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner side={openUp ? "top" : "bottom"} align={iconOnly ? "end" : "start"} sideOffset={8} className="z-[90]">
          <Menu.Popup className="w-32 rounded-2xl border border-line bg-surface p-1.5 text-fg shadow-lg outline-none transition-[opacity,transform] duration-150 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0">
            {LANGS.map((l) => (
              <Menu.LinkItem
                key={l}
                href={switchHref(pathname, l)}
                hrefLang={l === "zh" ? "zh-CN" : "en"}
                lang={l === "zh" ? "zh-CN" : "en"}
                onClick={(e) => go(e, l)}
                className={cn(
                  "flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-[0.875rem] outline-none transition-colors data-[highlighted]:bg-subtle",
                  l === lang ? "font-semibold text-fg" : "text-fg-2",
                )}
              >
                {langShort[l]}
                {l === lang && <Icon name="check" size={13} />}
              </Menu.LinkItem>
            ))}
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}

/** Two pills side by side, used in the mobile menu. */
export function LangPills() {
  const lang = useLang();
  const pathname = usePathname() ?? "/";
  return (
    <div className="flex gap-1.5" role="group" aria-label={lang === "zh" ? "语言" : "Language"}>
      {LANGS.map((l) => (
        <a
          key={l}
          href={switchHref(pathname, l)}
          hrefLang={l === "zh" ? "zh-CN" : "en"}
          aria-current={l === lang ? "true" : undefined}
          onClick={(e) => go(e, l)}
          className={cn(
            "inline-flex h-9 items-center rounded-full border px-4 text-[0.875rem] font-medium transition-colors",
            l === lang ? "border-inverse bg-inverse text-on-inverse" : "border-line text-fg-2 hover:border-fg/30 hover:text-fg",
          )}
        >
          {langShort[l]}
        </a>
      ))}
    </div>
  );
}
