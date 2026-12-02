import type { SVGProps } from "react";

export type IconName =
  | "search"
  | "user"
  | "cart"
  | "heart"
  | "menu"
  | "close"
  | "chevronLeft"
  | "chevronRight"
  | "chevronDown"
  | "chevronUp"
  | "star"
  | "sun"
  | "moon"
  | "truck"
  | "shield"
  | "phone"
  | "plus"
  | "minus"
  | "trash"
  | "check"
  | "arrowLeft"
  | "grid"
  | "list"
  | "filter"
  | "sparkles"
  | "percent"
  | "clock"
  | "mail"
  | "mapPin"
  | "zoom"
  | "card"
  | "package"
  | "instagram"
  | "telegram"
  | "whatsapp"
  | "globe"
  | "gift"
  | "fire"
  | "home"
  | "sort"
  | "external"
  | "eye"
  | "lock"
  | "refresh"
  | "laptop"
  | "wand"
  | "tag"
  | "leaf"
  | "baby"
  | "flower";

const paths: Record<IconName, React.ReactNode> = {
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.2-3.2" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="3.6" />
      <path d="M4.5 20c.9-3.6 3.9-5.4 7.5-5.4s6.6 1.8 7.5 5.4" />
    </>
  ),
  cart: (
    <>
      <path d="M3 4h2.2l2.1 11.2a2 2 0 0 0 2 1.6h8.6a2 2 0 0 0 2-1.6L21.5 8H6" />
      <circle cx="10" cy="20" r="1.3" />
      <circle cx="18" cy="20" r="1.3" />
    </>
  ),
  heart: <path d="M12 20.3c-6.1-3.5-8.2-6.5-8.2-9.4A4.5 4.5 0 0 1 12 8.2a4.5 4.5 0 0 1 8.2 2.7c0 2.9-2.1 5.9-8.2 9.4Z" />,
  menu: (
    <>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h10" />
    </>
  ),
  close: (
    <>
      <path d="m6 6 12 12" />
      <path d="m18 6-12 12" />
    </>
  ),
  chevronLeft: <path d="m14.5 5-7 7 7 7" />,
  chevronRight: <path d="m9.5 5 7 7-7 7" />,
  chevronDown: <path d="m5 9.5 7 7 7-7" />,
  chevronUp: <path d="m5 14.5 7-7 7 7" />,
  star: (
    <path
      d="M12 3.6l2.5 5.2 5.7.8-4.1 4 1 5.7-5.1-2.7-5.1 2.7 1-5.7-4.1-4 5.7-.8L12 3.6Z"
      fill="currentColor"
      stroke="none"
    />
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4.2" />
      <path d="M12 2.5v2M12 19.5v2M4.3 4.3l1.4 1.4M18.3 18.3l1.4 1.4M2.5 12h2M19.5 12h2M4.3 19.7l1.4-1.4M18.3 5.7l1.4-1.4" />
    </>
  ),
  moon: <path d="M20 14.2A8.2 8.2 0 1 1 9.8 4a6.6 6.6 0 0 0 10.2 10.2Z" />,
  truck: (
    <>
      <path d="M2.8 6.5h10.4v10H2.8z" />
      <path d="M13.2 9.5h4l3 3.2v3.8h-7" />
      <circle cx="7" cy="18" r="1.6" />
      <circle cx="17" cy="18" r="1.6" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 5.5 5.6v5.7c0 4 2.7 7.3 6.5 9 3.8-1.7 6.5-5 6.5-9V5.6L12 3Z" />
      <path d="m9 11.7 2 2 4-4.2" />
    </>
  ),
  phone: <path d="M6.2 3.8h3l1.4 3.6-1.9 1.5a12.4 12.4 0 0 0 5.5 5.5l1.5-1.9 3.6 1.4v3c0 1-.8 1.9-1.9 1.9C10.6 18.8 5.2 13.4 4.3 5.7c0-1 .9-1.9 1.9-1.9Z" />,
  plus: (
    <>
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </>
  ),
  minus: <path d="M5 12h14" />,
  trash: (
    <>
      <path d="M4.5 7h15" />
      <path d="M9 7V4.5h6V7" />
      <path d="M6.5 7l.8 12.1a2 2 0 0 0 2 1.9h5.4a2 2 0 0 0 2-1.9L17.5 7" />
      <path d="M10 11v6M14 11v6" />
    </>
  ),
  check: <path d="m5 12.5 4.4 4.4L19 7.2" />,
  arrowLeft: (
    <>
      <path d="M20 12H4" />
      <path d="m10 6-6 6 6 6" />
    </>
  ),
  grid: (
    <>
      <rect x="4" y="4" width="6.5" height="6.5" rx="1.6" />
      <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6" />
      <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6" />
      <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.6" />
    </>
  ),
  list: (
    <>
      <path d="M8 6h12M8 12h12M8 18h12" />
      <circle cx="4.5" cy="6" r="1" />
      <circle cx="4.5" cy="12" r="1" />
      <circle cx="4.5" cy="18" r="1" />
    </>
  ),
  filter: (
    <>
      <path d="M4 6h16M7 12h10M10 18h4" />
    </>
  ),
  sparkles: (
    <>
      <path d="M12 3.5 13.6 8l4.4 1.6-4.4 1.6L12 15.7l-1.6-4.5L6 9.6 10.4 8 12 3.5Z" />
      <path d="M18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2Z" />
    </>
  ),
  percent: (
    <>
      <circle cx="7.5" cy="7.5" r="2" />
      <circle cx="16.5" cy="16.5" r="2" />
      <path d="M18 6 6 18" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 1.8" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
  mapPin: (
    <>
      <path d="M12 21c4.5-4.4 7-7.8 7-11a7 7 0 1 0-14 0c0 3.2 2.5 6.6 7 11Z" />
      <circle cx="12" cy="10" r="2.6" />
    </>
  ),
  zoom: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m20 20-3.5-3.5M11 8.5v5M8.5 11h5" />
    </>
  ),
  card: (
    <>
      <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
      <path d="M3 10h18" />
      <path d="M7 15h4" />
    </>
  ),
  package: (
    <>
      <path d="m12 3 8 4.2v9.6L12 21l-8-4.2V7.2L12 3Z" />
      <path d="m4 7.2 8 4.2 8-4.2M12 11.4V21" />
    </>
  ),
  instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </>
  ),
  telegram: <path d="m21 4.5-3.4 15.2-5-4-2.7 2.6-.5-4.6 10-8-11.6 6.4-4.3-1.4L21 4.5Z" />,
  whatsapp: (
    <>
      <path d="M20 11.7a8 8 0 0 1-11.8 7l-4.2 1.1 1.1-4.1A8 8 0 1 1 20 11.7Z" />
      <path d="M8.8 8.2c.3-.6.7-.6 1-.6h.5c.2 0 .4 0 .6.5l.7 1.7c.1.3 0 .5-.2.7l-.5.6c-.2.2-.3.4-.1.7.5.9 1.2 1.6 2.1 2.1.3.2.5.1.7-.1l.6-.6c.2-.2.4-.3.7-.2l1.7.8c.4.2.5.4.5.6 0 .3-.2 1-.6 1.3-.5.4-1.2.6-2 .4-1-.2-2.4-.8-3.8-2.1-1.4-1.4-2.4-3-2.6-3.8-.2-.9 0-1.6.4-2Z" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.8 12h16.4M12 3.5c2.3 2.4 3.5 5.3 3.5 8.5S14.3 18.1 12 20.5c-2.3-2.4-3.5-5.3-3.5-8.5S9.7 5.9 12 3.5Z" />
    </>
  ),
  gift: (
    <>
      <rect x="3.5" y="8.5" width="17" height="4" rx="1" />
      <path d="M5 12.5V20h14v-7.5M12 8.5V20" />
      <path d="M12 8.5C10 8.5 8 8 8 6.3 8 5 9 4 10.2 4c1.5 0 1.8 2.2 1.8 4.5Zm0 0c2 0 4-.5 4-2.2C16 5 15 4 13.8 4c-1.5 0-1.8 2.2-1.8 4.5Z" />
    </>
  ),
  fire: <path d="M12 21c3.7 0 6.2-2.4 6.2-5.8 0-2.7-1.7-5-3.4-6.6-.6 1.7-1.5 2.3-2.2 2.5.3-2.9-1-5.4-2.8-6.6.1 3.2-2 4.5-3 7-.6 1.4-.9 2.6-.9 3.8C6 18.7 8.4 21 12 21Z" />,
  home: (
    <>
      <path d="m4 10.5 8-7 8 7" />
      <path d="M6 9.5V20h12V9.5" />
      <path d="M10 20v-5h4v5" />
    </>
  ),
  sort: (
    <>
      <path d="M7 4v16M4 17l3 3 3-3M17 20V4M14 7l3-3 3 3" />
    </>
  ),
  external: (
    <>
      <path d="M14 4h6v6M20 4l-8 8" />
      <path d="M18 13v5.5A1.5 1.5 0 0 1 16.5 20h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6H11" />
    </>
  ),
  eye: (
    <>
      <path d="M2.5 12S6 5.8 12 5.8 21.5 12 21.5 12 18 18.2 12 18.2 2.5 12 2.5 12Z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  lock: (
    <>
      <rect x="4.5" y="10" width="15" height="10.5" rx="2.5" />
      <path d="M8 10V7.5a4 4 0 0 1 8 0V10" />
    </>
  ),
  refresh: (
    <>
      <path d="M20 11.5A8 8 0 1 0 18.4 17" />
      <path d="M20 5v6h-6" />
    </>
  ),
  laptop: (
    <>
      <rect x="4" y="5" width="16" height="11" rx="2" />
      <path d="M2 19h20" />
    </>
  ),
  wand: (
    <>
      <path d="m4 20 12-12" />
      <path d="M15 4.5 16 7l2.5 1-2.5 1L15 11.5 14 9l-2.5-1L14 7l1-2.5Z" />
      <path d="M20 13.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8Z" />
    </>
  ),
  tag: (
    <>
      <path d="M20 12.5 12.5 20a2 2 0 0 1-2.8 0L4 14.3a2 2 0 0 1-.6-1.4V5a1.5 1.5 0 0 1 1.5-1.5h7.9a2 2 0 0 1 1.4.6L20 10a2 2 0 0 1 0 2.5Z" />
      <circle cx="9" cy="9" r="1.4" />
    </>
  ),
  leaf: (
    <>
      <path d="M20 4C12 4 5 8 5 15c0 2 .7 3.6 2 5 6-.5 13-4 13-16Z" />
      <path d="M4 21c2-6 6-9 12-11" />
    </>
  ),
  baby: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M5 21c0-3.5 3-6 7-6s7 2.5 7 6" />
    </>
  ),
  flower: (
    <>
      <circle cx="12" cy="12" r="2.5" />
      <path d="M12 4c2 2 2 3.5 0 5.5C10 7.5 10 6 12 4ZM12 20c-2-2-2-3.5 0-5.5 2 2 2 3.5 0 5.5ZM4 12c2-2 3.5-2 5.5 0-2 2-3.5 2-5.5 0ZM20 12c-2 2-3.5 2-5.5 0 2-2 3.5-2 5.5 0Z" />
    </>
  ),
};

export function Icon({ name, size = 20, ...rest }: { name: IconName; size?: number } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      {paths[name]}
    </svg>
  );
}
