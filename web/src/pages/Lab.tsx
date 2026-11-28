import { RotateCw, SearchX, TriangleAlert } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Navigate, useParams, useSearchParams } from "react-router";

import { ApiError, useApi } from "../api/client";
import type { CaseDetail, ScenarioDetail } from "../api/types";
import { Button, ButtonLink } from "../components/Button";
import { Code } from "../components/Code";
import { EmptyState, ErrorState } from "../components/EmptyState";
import { Container } from "../components/Page";
import { ShortcutHelp, usePresenterShortcuts } from "../features/lab/PresenterShortcuts";
import { RunArea, type RunStatus } from "../features/lab/run/RunArea";
import type { Side } from "../features/lab/run/RunColumn";
import { AboutCase } from "../features/lab/setup/AboutCase";
import { CaseList, listedCases } from "../features/lab/setup/CaseList";
import { ScenarioSwitcher } from "../features/lab/setup/ScenarioSwitcher";
import { ScenarioHeader } from "../features/lab/setup/ScenarioHeader";
import { SetupPanel } from "../features/lab/setup/SetupPanel";

function isScenarioDetail(data: unknown): data is ScenarioDetail {
  return typeof data === "object" && data !== null && Array.isArray((data as ScenarioDetail).cases);
}

/** Loading and error states share one frame, so the heading stays the same element. */
function LabFrame({ scenarioId, children }: { scenarioId: string; children: ReactNode }) {
  return (
    <Container className="py-8">
      <ScenarioSwitcher currentId={scenarioId} />
      <h1 className="text-h1 text-ink">Attack Lab</h1>
      <div className="mt-6">{children}</div>
    </Container>
  );
}

function defaultCaseId(detail: ScenarioDetail): string {
  const { attacks, normal } = listedCases(detail.cases);
  return attacks[0]?.id ?? normal[0]?.id ?? "";
}

/** /lab/:scenarioId?case=…: the core demo. */
function ScenarioLab({ scenarioId }: { scenarioId: string }) {
  const scenario = useApi<ScenarioDetail>(`/api/scenarios/${encodeURIComponent(scenarioId)}`);
  const [params, setParams] = useSearchParams();
  const detail = scenario.status === "ok" && isScenarioDetail(scenario.data) ? scenario.data : null;

  const requested = params.get("case");
  const selected: CaseDetail | undefined = detail
    ? (detail.cases.find((c) => c.id === requested) ??
      detail.cases.find((c) => c.id === defaultCaseId(detail)))
    : undefined;

  const select = useCallback(
    (id: string) =>
      setParams(
        (previous) => {
          const next = new URLSearchParams(previous);
          next.set("case", id);
          return next;
        },
        { replace: true },
      ),
    [setParams],
  );

  useEffect(() => {
    document.title = `${detail?.title ?? "Attack Lab"} · SecuLayer`;
  }, [detail?.title]);

  const runRef = useRef<((side: Side | "both") => void) | null>(null);
  const [runStatus, setRunStatus] = useState<RunStatus | null>(null);
  const selectedId = selected?.id;
  const shortcuts = useMemo(() => {
    const listed = detail ? listedCases(detail.cases) : { attacks: [], normal: [] };
    const order = [...listed.attacks, ...listed.normal].map((c) => c.id);
    const step = (by: number) => {
      const at = order.indexOf(selectedId ?? "");
      const next = order[Math.min(Math.max(at + by, 0), order.length - 1)];
      if (next && next !== selectedId) select(next);
    };
    return {
      previous: () => step(-1),
      next: () => step(1),
      run: (side: Side | "both") => runRef.current?.(side),
      prompt: () => {
        const target = document.getElementById("prompt-anatomy");
        target?.scrollIntoView({ block: "start" });
        target?.focus({ preventScroll: true });
      },
    };
  }, [detail, selectedId, select]);
  const { helpOpen, closeHelp } = usePresenterShortcuts(shortcuts);

  if (scenario.status === "loading") {
    return (
      <LabFrame scenarioId={scenarioId}>
        <p className="text-body text-ink-3" aria-live="polite">
          Loading the scenario…
        </p>
      </LabFrame>
    );
  }

  if (scenario.status === "error" || !detail) {
    const missing =
      scenario.status === "error" &&
      scenario.error instanceof ApiError &&
      scenario.error.status === 404;
    return (
      <LabFrame scenarioId={scenarioId}>
        {missing ? (
          <EmptyState
            icon={SearchX}
            title="There's no scenario with that name."
            help={
              <>
                <Code>{scenarioId}</Code> isn't one of the four toy apps.
              </>
            }
            action={
              <ButtonLink to="/lab/inbox" variant="secondary">
                Open the demo
              </ButtonLink>
            }
          />
        ) : (
          <ErrorState
            icon={TriangleAlert}
            title="Couldn't load this scenario."
            help="The server answered, but not with the scenario's data."
            action={
              <Button
                variant="secondary"
                icon={RotateCw}
                onClick={scenario.status === "error" ? scenario.retry : undefined}
              >
                Try again
              </Button>
            }
          />
        )}
      </LabFrame>
    );
  }

  return (
    <Container className="py-6">
      <ScenarioHeader scenario={detail} />
      <div className="mt-6 grid items-start gap-8 border-t border-border pt-6 lg:grid-cols-[15rem_minmax(0,1fr)] xl:grid-cols-[17rem_minmax(0,1fr)]">
        <aside className="lg:sticky lg:top-4" aria-label="Attacks and normal use">
          {selected && <CaseList cases={detail.cases} selectedId={selected.id} onSelect={select} />}
          <p className="mt-6 text-caption text-ink-3">
            Presenting? Press <kbd className="font-mono">?</kbd> for shortcuts.
          </p>
        </aside>
        {selected ? (
          <div className="min-w-0 space-y-10">
            <SetupPanel
              key={`setup:${selected.id}`}
              scenario={detail}
              caseDetail={selected}
              runBoth={{
                ran: runStatus?.ran ?? false,
                busy: runStatus?.busy ?? false,
                run: () => runStatus?.runBoth(),
              }}
            />
            <RunArea
              key={`run:${selected.id}`}
              scenario={detail}
              caseDetail={selected}
              runRef={runRef}
              onStatus={setRunStatus}
            />
            <AboutCase caseDetail={selected} />
          </div>
        ) : (
          <EmptyState icon={SearchX} title="This scenario has no cases yet." />
        )}
      </div>
      <ShortcutHelp open={helpOpen} onClose={closeHelp} />
    </Container>
  );
}

export function LabPage() {
  const { scenarioId } = useParams();
  return scenarioId ? (
    <ScenarioLab key={scenarioId} scenarioId={scenarioId} />
  ) : (
    <Navigate to="/lab/inbox" replace />
  );
}
