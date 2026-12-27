import { useMemo, useState } from "react";
import { part1En, part1Zh } from "../i18n/part1Copy";
import type { Ctx, Scene } from "../lib/canvasKit";
import { useLocaleStore } from "../store/useLocaleStore";
import StoryStage, { type PlayChoice, type StoryPhase } from "./StoryStage";
import { drawAblation, drawBench, drawFirewall, drawRace, drawRelay } from "./aeScenes";

export type ExperimentId = "supply-chain" | "ablation" | "relay" | "bench" | "speed";

interface SceneMeta {
  description: string;
  draw: (ctx: Ctx, scene: Scene, c: typeof part1En.aeScenes.canvas) => void;
  duration: number;
  timings: readonly { start: number; still: number }[];
}

const META: Record<ExperimentId, SceneMeta> = {
  "supply-chain": {
    description:
      "Animated diagram. Packages flow from a public registry into the agent skill path without review. The route is then removed, and two pinned skills pass a review gate into the path with a usage receipt. Unreviewed registry installs drop to zero.",
    draw: drawFirewall,
    duration: 17,
    timings: [
      { start: 0, still: 3.6 },
      { start: 4, still: 6.9 },
      { start: 7.2, still: 15 },
    ],
  },
  ablation: {
    description:
      "Animated chart. The full playbook scores 0.031 below the core version and 0.011 above no playbook, neither significant. The playbook shrinks from 735 to 565 lines. In a paired takeover, self-reported context falls 57 percent, uncached input tokens 33 percent and tool calls 15 percent, while wall time rises 6 percent.",
    draw: drawAblation,
    duration: 16,
    timings: [
      { start: 0, still: 4.1 },
      { start: 4.3, still: 7.1 },
      { start: 7.2, still: 14 },
    ],
  },
  relay: {
    description:
      "Animated diagram. Chats, coders, logs and HTML reports are all connected through one person who copies messages between them. The same nodes then rearrange into a pipeline: three worktrees feed a short summary, which feeds a private review portal, which ends at the person who decides.",
    draw: drawRelay,
    duration: 17,
    timings: [
      { start: 0, still: 4.4 },
      { start: 5, still: 7.3 },
      { start: 7.4, still: 13.2 },
    ],
  },
  bench: {
    description:
      "Animated schematic with illustrative scores. Comparing one candidate run with one baseline run flags five of eight specs. After three baseline runs define a normal range, only one spec falls outside it. Answers are then graded with the arm names hidden.",
    draw: drawBench,
    duration: 16,
    timings: [
      { start: 0, still: 4.2 },
      { start: 4.6, still: 8.8 },
      { start: 9.2, still: 14 },
    ],
  },
  speed: {
    description:
      "Animated race on a shared clock. One worker finishes the test suite at 337 seconds; four workers finish at about 95. The security history scan falls from 9.2 to 1.8 seconds. A bar to scale shows 2,908 lines removed and 33 added.",
    draw: drawRace,
    duration: 20,
    timings: [
      { start: 0, still: 11 },
      { start: 11.2, still: 14.8 },
      { start: 15, still: 18 },
    ],
  },
};

export default function AEEvolutionCanvas({ experiment }: { experiment: ExperimentId }) {
  const language = useLocaleStore((state) => state.language);
  const playback = useState<PlayChoice>(null);
  const copy = language === "zh" ? part1Zh.aeScenes : part1En.aeScenes;
  const meta = META[experiment];
  const phaseCopy = copy.phases[experiment];

  const phases: StoryPhase[] = useMemo(
    () =>
      phaseCopy.items.map((item, index) => ({
        label: item.label,
        caption: item.caption,
        start: meta.timings[index].start,
        still: meta.timings[index].still,
      })),
    [meta, phaseCopy],
  );

  const draw = useMemo(
    () => (ctx: Ctx, scene: Scene) => meta.draw(ctx, scene, copy.canvas),
    [meta, copy.canvas],
  );

  return (
    <StoryStage
      key={`${experiment}-${language}`}
      title={phaseCopy.title}
      description={meta.description}
      phases={phases}
      duration={meta.duration}
      draw={draw}
      tone="dark"
      playback={playback}
      canvasClassName="h-[400px] sm:h-[440px]"
    />
  );
}
