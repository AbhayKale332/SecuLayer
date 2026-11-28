import { clsx } from "clsx";
import { Link } from "react-router";

import { useApi } from "../../../api/client";
import type { ScenarioSummary } from "../../../api/types";

/** The four apps as links, so you can change app without leaving the Lab. */
export function ScenarioSwitcher({ currentId }: { currentId: string }) {
  const scenarios = useApi<ScenarioSummary[]>("/api/scenarios");
  if (scenarios.status !== "ok" || !Array.isArray(scenarios.data)) return null;
  return (
    <nav aria-label="Apps" className="flex flex-wrap items-stretch gap-x-6 gap-y-1">
      {scenarios.data.map((s) => {
        const current = s.id === currentId;
        return (
          <Link
            key={s.id}
            to={`/lab/${s.id}`}
            {...(current ? { "aria-current": "page" as const } : {})}
            className={clsx(
              "relative inline-flex items-center py-1 text-small font-semibold whitespace-nowrap",
              "transition-colors duration-(--duration-hover) ease-standard",
              "after:absolute after:inset-x-0 after:-bottom-px after:h-0.5",
              current
                ? "text-accent after:bg-accent"
                : "text-ink-2 after:bg-transparent hover:text-ink",
            )}
          >
            {s.title}
          </Link>
        );
      })}
    </nav>
  );
}
