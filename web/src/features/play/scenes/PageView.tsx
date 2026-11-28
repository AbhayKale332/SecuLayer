import { ScenarioAbout } from "../../lab/setup/ScenarioAbout";
import { PlayEditor } from "../PlayEditor";
import { PresetPicker } from "../PresetPicker";
import { RunBothButton, RunPanel } from "../RunPanel";
import { ScenarioFrame } from "../ScenarioFrame";
import { usePlayground } from "../usePlayground";

/**
 * The page summarizer scenario view: a placeholder with the generic editor. Its own unit replaces
 * this file (and adds scenes/page/ beside it) with a custom full-screen view.
 */
export function PageView() {
  const play = usePlayground("page");
  return (
    <ScenarioFrame
      title={play.scenario?.title ?? "Page summarizer"}
      eyebrow="Scenario · page summarizer"
      summary={play.scenario?.summary}
      status={play.status}
      onRetry={play.retry}
      escapeExits={!play.edited && !play.busy}
      presets={<PresetPicker playground={play} />}
      actions={<RunBothButton playground={play} />}
      runPanel={<RunPanel playground={play} />}
    >
      {({ reveal }) => (
        <div className="space-y-8">
          <PlayEditor playground={play} reveal={reveal} />
          {play.scenario && <ScenarioAbout scenario={play.scenario} />}
        </div>
      )}
    </ScenarioFrame>
  );
}
