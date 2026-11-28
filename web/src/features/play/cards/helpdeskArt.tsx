import { clsx } from "clsx";

import type { CardArtProps } from "./types";

/** Placeholder art for HelpDesk: a stack of wiki articles, one of them edited. */
export function HelpDeskArt({ active }: CardArtProps) {
  return (
    <svg viewBox="0 0 120 80" aria-hidden="true" className="h-full w-full" fill="none">
      <rect
        x="18"
        y="10"
        width="56"
        height="64"
        rx="3"
        stroke="currentColor"
        className="text-border-control"
        strokeWidth="2"
      />
      <rect
        x="46"
        y="6"
        width="56"
        height="64"
        rx="3"
        stroke="currentColor"
        strokeWidth="2"
        className={clsx(active ? "text-danger-solid" : "text-ink-3")}
      />
      <path
        d="M56 22 H92 M56 30 H84"
        stroke="currentColor"
        className="text-accent"
        strokeWidth="2"
      />
      <path
        d="M56 46 H92 M56 54 H78"
        stroke="currentColor"
        strokeWidth="2"
        className={clsx(active ? "text-danger-solid" : "text-outside-solid")}
      />
    </svg>
  );
}
