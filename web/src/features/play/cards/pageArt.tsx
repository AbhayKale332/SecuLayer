import { clsx } from "clsx";

import type { CardArtProps } from "./types";

/** Placeholder art for the page summarizer: a browser window with buried text. */
export function PageArt({ active }: CardArtProps) {
  return (
    <svg viewBox="0 0 120 80" aria-hidden="true" className="h-full w-full" fill="none">
      <rect
        x="14"
        y="10"
        width="92"
        height="60"
        rx="3"
        stroke="currentColor"
        className="text-border-control"
        strokeWidth="2"
      />
      <path d="M14 22 H106" stroke="currentColor" className="text-border-control" strokeWidth="2" />
      <circle cx="22" cy="16" r="2" fill="currentColor" className="text-outside-solid" />
      <path
        d="M26 34 H94 M26 42 H80"
        stroke="currentColor"
        className="text-accent"
        strokeWidth="2"
      />
      <path
        d="M26 56 H70"
        stroke="currentColor"
        strokeWidth="2"
        className={clsx(active ? "text-danger-solid" : "text-surface-raised")}
      />
    </svg>
  );
}
