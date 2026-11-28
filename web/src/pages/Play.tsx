import { useEffect } from "react";

import { Container } from "../components/Page";
import { ScenarioCards } from "../features/play/ScenarioCards";

/** /play: pick one of the four scenarios. (A placeholder grid; the animated picker is its own unit.) */
export function PlayPage() {
  useEffect(() => {
    document.title = "Pick a scenario · SecuLayer";
  }, []);

  return (
    <Container className="py-12">
      <p className="font-display text-caption tracking-widest text-accent uppercase">
        Choose your target
      </p>
      <h1 className="mt-2 text-h1 text-ink">Pick a scenario</h1>
      <p className="mt-3 max-w-prose text-lead text-ink-2">
        Four toy AI apps, each built the way many real apps are. Pick one, hijack it, then turn
        SecuLayer on.
      </p>
      <div className="mt-10">
        <ScenarioCards />
      </div>
    </Container>
  );
}
