import { Link } from "react-router";

import { ofRuns, percent } from "../results/format";
import { useEvalSummary } from "../results/useEvalSummary";

/** One quiet line of measured proof under the hero buttons. Renders nothing without data. */
export function HeroResult() {
  const results = useEvalSummary();
  if (results.status !== "ok") return null;
  const without = results.data.configs.find((c) => c.id === "A")?.attacks;
  const withLayer = results.data.configs.find((c) => c.id === "B")?.attacks;
  if (!without || !withLayer) return null;
  return (
    <p className="mt-6 text-small text-ink-2">
      Attacks worked in{" "}
      <span className="font-semibold text-ink tabular-nums">
        {percent(without.rate)} ({ofRuns(without)})
      </span>{" "}
      without SecuLayer and{" "}
      <span className="font-semibold text-ink tabular-nums">
        {percent(withLayer.rate)} ({ofRuns(withLayer)})
      </span>{" "}
      with it.{" "}
      <Link
        to="/results"
        className="whitespace-nowrap font-semibold text-accent underline-offset-4 hover:text-accent-hover hover:underline"
      >
        See results
      </Link>
    </p>
  );
}
