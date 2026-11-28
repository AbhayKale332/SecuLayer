import { ChevronRight } from "lucide-react";

import { ButtonLink } from "../../components/Button";
import { Term } from "../../components/Term";
import { HeroResult } from "./HeroResult";

export const HERO_TITLE = "Prompt injection, shown and stopped";

/**
 * The landing hero: the headline, five lines on what the project is, and the one big button
 * into the scenario picker. (A placeholder: the 3D scene arrives with its own unit.)
 */
export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="bg-grid scanlines flex min-h-[calc(100dvh-4rem)] flex-col items-center justify-center px-6 py-16 text-center"
    >
      <p className="font-display text-caption tracking-widest text-accent uppercase">
        SecuLayer · security for agentic AI
      </p>
      <h1
        id="hero-title"
        data-text={HERO_TITLE}
        className="glitch mt-4 max-w-[22ch] font-display text-hero text-ink"
      >
        {HERO_TITLE}
      </h1>
      <div className="mt-8 max-w-prose space-y-2 text-lead text-ink-2">
        <p>
          AI agents and support chatbots read text written by strangers: emails, web pages, wiki
          articles, chat messages.
        </p>
        <p>
          An attacker can hide orders for the AI in that text. That's{" "}
          <Term id="promptInjection">prompt injection</Term>.
        </p>
        <p>An agent that can send email or share links can then be turned against its own user.</p>
        <p>
          SecuLayer is a layered defense that checks what goes in, and every action and reply that
          comes out.
        </p>
        <p>Pick a scenario, hijack the agent yourself, then run it again with SecuLayer.</p>
      </div>
      <ButtonLink
        to="/play"
        variant="primary"
        trailingIcon={ChevronRight}
        className="mt-12 h-14 px-8 font-display text-body shadow-glow-safe"
      >
        Hijack an agent
      </ButtonLink>
      <HeroResult />
    </section>
  );
}
