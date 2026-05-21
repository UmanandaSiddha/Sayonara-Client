import type { ReactNode } from "react";
import type { IconName } from "@/types/icons";

type IconProps = {
  name: IconName;
  size?: number;
  color?: string;
  strokeWidth?: number;
};

const paths: Record<IconName, ReactNode> = {
  search: <><circle cx="11" cy="11" r="6.5"/><path d="m20 20-3.5-3.5"/></>,
  chevron: <path d="m6 9 6 6 6-6"/>,
  chevronR: <path d="m9 6 6 6-6 6"/>,
  chevronL: <path d="m15 6-6 6 6 6"/>,
  plus: <><path d="M12 5v14"/><path d="M5 12h14"/></>,
  minus: <path d="M5 12h14"/>,
  close: <><path d="M18 6 6 18"/><path d="m6 6 12 12"/></>,
  check: <path d="M20 6 9 17l-5-5"/>,
  copy: <><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></>,
  terminal: <><path d="m4 8 4 4-4 4"/><path d="M10 16h10"/></>,
  code: <><path d="m8 6-6 6 6 6"/><path d="m16 6 6 6-6 6"/></>,
  book: <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z M4 19.5V5.5"/>,
  grid: <><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></>,
  list: <><path d="M8 6h13"/><path d="M8 12h13"/><path d="M8 18h13"/><circle cx="4" cy="6" r="0.5"/><circle cx="4" cy="12" r="0.5"/><circle cx="4" cy="18" r="0.5"/></>,
  bolt: <path d="M13 2 3 14h7l-1 8 10-12h-7z"/>,
  spark: <path d="M12 2v6M12 16v6M2 12h6M16 12h6M5 5l4 4M15 15l4 4M5 19l4-4M15 9l4-4"/>,
  cpu: <><rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/></>,
  layers: <><path d="m12 2 10 6-10 6L2 8z"/><path d="m2 14 10 6 10-6"/></>,
  cloud: <path d="M17 18a4 4 0 0 0 1-7.9A6 6 0 0 0 6 11a4 4 0 0 0 0 8"/>,
  lock: <><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></>,
  key: <><circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M16 7l3 3M14 9l3 3"/></>,
  bell: <><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10 21a2 2 0 0 0 4 0"/></>,
  activity: <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>,
  chart: <><path d="M3 3v18h18"/><path d="m7 14 3-3 4 4 5-7"/></>,
  branch: <><circle cx="6" cy="6" r="2"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="8" r="2"/><path d="M6 8v8M18 10c0 4-12 2-12 8"/></>,
  db: <><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/></>,
  queue: <><rect x="3" y="6" width="6" height="12" rx="1"/><rect x="11" y="6" width="6" height="12" rx="1"/><path d="M19 8v8"/></>,
  workflow: <><rect x="3" y="3" width="6" height="6" rx="1"/><rect x="15" y="3" width="6" height="6" rx="1"/><rect x="9" y="15" width="6" height="6" rx="1"/><path d="M6 9v3a3 3 0 0 0 3 3M18 9v3a3 3 0 0 1-3 3"/></>,
  plug: <><path d="M9 2v6M15 2v6M7 8h10v4a5 5 0 0 1-10 0z"/><path d="M12 17v5"/></>,
  eye: <><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12"/><circle cx="12" cy="12" r="3"/></>,
  settings: <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 0 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 0 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 0 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 0 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 0 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></>,
  user: <><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></>,
  users: <><circle cx="9" cy="8" r="3.5"/><path d="M2 21a7 7 0 0 1 14 0M16 4a3.5 3.5 0 0 1 0 7M22 21a7 7 0 0 0-5-6.7"/></>,
  github: <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.5a3 3 0 0 0-.8-2.2c2.8-.3 5.8-1.4 5.8-6.3 0-1.3-.5-2.5-1.3-3.4.4-1 .3-2.2-.1-3.2 0 0-1-.3-3.4 1.3a11.6 11.6 0 0 0-6 0C7.7 1.6 6.7 1.9 6.7 1.9c-.5 1-.6 2.2-.1 3.2C5.7 6 5.2 7.2 5.2 8.5c0 4.9 3 6 5.8 6.3-.5.5-.7 1.1-.8 1.7-.7.3-2.5.9-3.5-1 0 0-.6-1-1.7-1.1 0 0-1 0-.1.6 0 0 .8.4 1.3 1.8 0 0 .7 2.1 4 1.5V22"/>,
  google: <path d="M21 12c0 5-3.6 9-9 9s-9-4-9-9 4-9 9-9c2.4 0 4.5.9 6.1 2.4l-2.5 2.5A5.4 5.4 0 0 0 12 6.5a5.5 5.5 0 1 0 5.3 7H12V11h9c.1.3.1.7.1 1"/>,
  discord: <path d="M19 6c-1.5-1-3.4-1.5-3.4-1.5l-.4.4c2 .6 3 1.5 3 1.5-3-1.6-7-1.6-10 0 0 0 1-1 3-1.5l-.3-.4S6 5 4.5 6C3 8 2 12 2 16c1.8 2 4.5 2 4.5 2l.7-1c-1.2-.4-2.2-1.2-2.2-1.2.3.2.4.3.7.5 2.4 1.4 5.8 1.8 8.8.5.5-.2 1-.4 1.5-.7l-.2-.2c-.7.4-1.5.7-2.3.8l.6.9s2.6 0 4.4-2c0-4-1-8-2.5-10z M9 14a1.5 1.5 0 0 1 0-3 1.5 1.5 0 0 1 0 3 M15 14a1.5 1.5 0 0 1 0-3 1.5 1.5 0 0 1 0 3"/>,
  folder: <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>,
  file: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/></>,
  play: <path d="M5 3v18l16-9z"/>,
  pause: <><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></>,
  download: <><path d="M12 3v12"/><path d="m6 11 6 6 6-6"/><path d="M5 21h14"/></>,
  external: <><path d="M15 3h6v6"/><path d="m10 14 11-11"/><path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5"/></>,
  arrowR: <><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></>,
  arrowDown: <><path d="M12 5v14"/><path d="m5 12 7 7 7-7"/></>,
  arrowUpR: <><path d="M7 17 17 7"/><path d="M7 7h10v10"/></>,
  star: <path d="M12 2 9 9H2l5.5 4-2 7L12 16l6.5 4-2-7L22 9h-7z"/>,
  sparkles: <><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8"/></>,
  filter: <path d="M3 5h18l-7 9v6l-4-2v-4z"/>,
  sort: <><path d="M3 6h13M3 12h9M3 18h5"/><path d="m17 10 4 4 4-4" transform="translate(-4 0)"/></>,
  moon: <path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/>,
  sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></>,
  menu: <><path d="M3 6h18M3 12h18M3 18h18"/></>,
  cmd: <path d="M9 9V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3z"/>,
  ai: <><circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M5 19l3-3M16 8l3-3"/></>,
  refresh: <><path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M3 21v-5h5"/></>,
  server: <><rect x="3" y="4" width="18" height="7" rx="1"/><rect x="3" y="13" width="18" height="7" rx="1"/><circle cx="7" cy="7.5" r="0.5"/><circle cx="7" cy="16.5" r="0.5"/></>,
  shield: <path d="M12 2 4 5v6c0 5 3.5 9 8 11 4.5-2 8-6 8-11V5z"/>,
  flask: <><path d="M9 3h6M10 3v6L4 19a2 2 0 0 0 2 3h12a2 2 0 0 0 2-3l-6-10V3"/></>,
  package: <><path d="m21 8-9-5-9 5 9 5 9-5z"/><path d="m3 8 9 5 9-5"/><path d="m3 8 0 8 9 5 9-5V8"/><path d="M12 13v8"/></>,
};

export default function Icon({ name, size = 14, color = "currentColor", strokeWidth = 1.6 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name] ?? null}
    </svg>
  );
}
