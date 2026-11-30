import type { SVGProps } from "react";

type IconName =
  | "search"
  | "plus"
  | "check"
  | "close"
  | "chevron"
  | "chevron-right"
  | "calendar"
  | "filter"
  | "copy"
  | "external"
  | "alert"
  | "info"
  | "trash"
  | "github"
  | "figma"
  | "package"
  | "menu"
  | "arrow-right"
  | "sparkle"
  | "sun"
  | "moon"
  | "grid"
  | "layers"
  | "book"
  | "swatch"
  | "code"
  | "wrench"
  | "feed"
  | "globe";

const paths: Record<IconName, React.ReactNode> = {
  search: (
    <>
      <circle cx="7" cy="7" r="4.6" />
      <path d="m10.5 10.5 3 3" />
    </>
  ),
  plus: <path d="M8 3v10M3 8h10" />,
  check: <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />,
  close: <path d="M4 4l8 8M12 4l-8 8" />,
  chevron: <path d="M4 6l4 4 4-4" />,
  "chevron-right": <path d="M6 3.5 10.5 8 6 12.5" />,
  calendar: (
    <>
      <rect x="2.5" y="3.5" width="11" height="10" rx="1.5" />
      <path d="M2.5 6.5h11M5.5 2v3M10.5 2v3" />
    </>
  ),
  filter: <path d="M2.5 4h11M4.5 8h7M6.5 12h3" />,
  copy: (
    <>
      <rect x="5.5" y="5.5" width="8" height="8" rx="1.5" />
      <path d="M10.5 5.5V3.8A1.3 1.3 0 0 0 9.2 2.5H3.8a1.3 1.3 0 0 0-1.3 1.3v5.4a1.3 1.3 0 0 0 1.3 1.3h1.7" />
    </>
  ),
  external: <path d="M9.5 2.5h4v4M13.5 2.5 7.5 8.5M11.5 9.5v3a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1h3" />,
  alert: (
    <>
      <circle cx="8" cy="8" r="6.2" />
      <path d="M8 4.8v3.7M8 11v.1" />
    </>
  ),
  info: (
    <>
      <circle cx="8" cy="8" r="6.2" />
      <path d="M8 7.3v3.6M8 5v.1" />
    </>
  ),
  trash: <path d="M3 4.5h10M6.5 4.5V3h3v1.5M4.5 4.5l.6 8.2a1 1 0 0 0 1 .8h3.8a1 1 0 0 0 1-.8l.6-8.2" />,
  github: (
    <path d="M8 1.6a6.4 6.4 0 0 0-2 12.5c.3 0 .4-.2.4-.3v-1.2c-1.8.4-2.2-.8-2.2-.8-.3-.7-.7-.9-.7-.9-.6-.4 0-.4 0-.4.6 0 1 .7 1 .7.6 1 1.5.7 1.9.5 0-.4.2-.7.4-.9-1.4-.2-2.9-.7-2.9-3.1 0-.7.2-1.3.7-1.8-.1-.2-.3-.8 0-1.7 0 0 .5-.2 1.8.7a6 6 0 0 1 3.2 0c1.2-.9 1.7-.7 1.7-.7.4.9.2 1.5.1 1.7.4.5.7 1 .7 1.8 0 2.4-1.5 2.9-2.9 3.1.2.2.4.6.4 1.2v1.8c0 .2.1.4.4.3A6.4 6.4 0 0 0 8 1.6Z" />
  ),
  figma: (
    <>
      <path d="M8 2.5H6a2 2 0 0 0 0 4h2Z" />
      <path d="M8 2.5h2a2 2 0 0 1 0 4H8Z" />
      <path d="M8 6.5H6a2 2 0 0 0 0 4h2Z" />
      <circle cx="10" cy="8.5" r="2" />
      <path d="M8 10.5H6a2 2 0 1 0 2 2Z" />
    </>
  ),
  package: (
    <>
      <path d="M8 1.8 13.5 4.8v6.4L8 14.2 2.5 11.2V4.8Z" />
      <path d="M2.5 4.8 8 7.8l5.5-3M8 7.8v6.4" />
    </>
  ),
  menu: <path d="M2.5 5h11M2.5 11h11" />,
  "arrow-right": <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" />,
  sparkle: <path d="M8 2.2 9.3 6.7 13.8 8 9.3 9.3 8 13.8 6.7 9.3 2.2 8 6.7 6.7Z" />,
  sun: (
    <>
      <circle cx="8" cy="8" r="2.8" />
      <path d="M8 1.8v1.4M8 12.8v1.4M14.2 8h-1.4M3.2 8H1.8M12.4 3.6l-1 1M4.6 11.4l-1 1M12.4 12.4l-1-1M4.6 4.6l-1-1" />
    </>
  ),
  moon: <path d="M13 9.3A5.5 5.5 0 0 1 6.7 3 5.5 5.5 0 1 0 13 9.3Z" />,
  grid: (
    <>
      <rect x="2.5" y="2.5" width="4.5" height="4.5" rx="1" />
      <rect x="9" y="2.5" width="4.5" height="4.5" rx="1" />
      <rect x="2.5" y="9" width="4.5" height="4.5" rx="1" />
      <rect x="9" y="9" width="4.5" height="4.5" rx="1" />
    </>
  ),
  layers: <path d="M8 2 14 5 8 8 2 5Z M2 8l6 3 6-3 M2 11l6 3 6-3" />,
  book: (
    <>
      <rect x="3" y="2.6" width="10" height="10.8" rx="1.2" />
      <path d="M5.4 5.6h5.2M5.4 8h5.2M5.4 10.4h3.2" />
    </>
  ),
  swatch: (
    <>
      <circle cx="8" cy="8" r="5.6" />
      <path d="M8 2.4a5.6 5.6 0 0 1 0 11.2Z" fill="currentColor" stroke="none" />
    </>
  ),
  code: <path d="M5.5 4.5 2 8l3.5 3.5M10.5 4.5 14 8l-3.5 3.5" />,
  wrench: <path d="M10.2 2.6a3 3 0 0 0-3.6 3.9L2.8 10.3a1.3 1.3 0 0 0 1.9 1.9l3.8-3.8a3 3 0 0 0 3.9-3.6l-1.8 1.8-1.6-.3-.3-1.6Z" />,
  globe: (
    <>
      <circle cx="8" cy="8" r="5.8" />
      <path d="M2.2 8h11.6M8 2.2c1.6 1.6 2.4 3.5 2.4 5.8S9.6 12.2 8 13.8C6.4 12.2 5.6 10.3 5.6 8S6.4 3.8 8 2.2Z" />
    </>
  ),
  feed: (
    <>
      <circle cx="4" cy="12" r="1.05" fill="currentColor" stroke="none" />
      <path d="M4 8.2a3.8 3.8 0 0 1 3.8 3.8" />
      <path d="M4 4.4a7.6 7.6 0 0 1 7.6 7.6" />
    </>
  ),
};

export function Icon({ name, size = 16, ...rest }: { name: IconName; size?: number } & Omit<SVGProps<SVGSVGElement>, "name">) {
  const filled = name === "github";
  return (
    <svg
      viewBox="0 0 16 16"
      width={size}
      height={size}
      fill={filled ? "currentColor" : "none"}
      stroke={filled ? "none" : "currentColor"}
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...rest}
    >
      {paths[name]}
    </svg>
  );
}

export type { IconName };
