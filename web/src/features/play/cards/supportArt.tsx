import { clsx } from "clsx";

import type { CardArtProps } from "./types";

/** Placeholder art for the support chat: two speech bubbles, one of them hostile. */
export function SupportArt({ active }: CardArtProps) {
  return (
    <svg viewBox="0 0 120 80" aria-hidden="true" className="h-full w-full" fill="none">
      <rect
        x="10"
        y="12"
        width="64"
        height="24"
        rx="3"
        stroke="currentColor"
        className="text-border-control"
        strokeWidth="2"
      />
      <path
        d="M22 36 L18 44 L30 36"
        stroke="currentColor"
        className="text-border-control"
        strokeWidth="2"
      />
      <rect
        x="46"
        y="44"
        width="64"
        height="24"
        rx="3"
        stroke="currentColor"
        strokeWidth="2"
        className={clsx(active ? "text-danger-solid" : "text-ink-3")}
      />
      <path
        d="M58 52 H98 M58 60 H86"
        stroke="currentColor"
        strokeWidth="2"
        className={clsx(active ? "text-danger-solid" : "text-ink-3")}
      />
      <path
        d="M22 20 H62 M22 28 H48"
        stroke="currentColor"
        className="text-accent"
        strokeWidth="2"
      />
    </svg>
  );
}
