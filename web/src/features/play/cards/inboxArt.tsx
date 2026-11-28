import { clsx } from "clsx";

import type { CardArtProps } from "./types";

/** Placeholder art for the inbox assistant: an envelope with a hidden line. */
export function InboxArt({ active }: CardArtProps) {
  return (
    <svg viewBox="0 0 120 80" aria-hidden="true" className="h-full w-full" fill="none">
      <rect
        x="20"
        y="14"
        width="80"
        height="52"
        rx="3"
        stroke="currentColor"
        className="text-border-control"
        strokeWidth="2"
      />
      <path
        d="M20 16 L60 44 L100 16"
        stroke="currentColor"
        className="text-accent"
        strokeWidth="2"
      />
      <path
        d="M32 58 H88"
        stroke="currentColor"
        strokeWidth="2"
        strokeDasharray="3 3"
        className={clsx(active ? "text-danger-solid" : "text-ink-3")}
      />
    </svg>
  );
}
