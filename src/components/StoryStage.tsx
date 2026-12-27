import {
  type CSSProperties,
  type Dispatch,
  type PointerEvent as ReactPointerEvent,
  type SetStateAction,
  useRef,
  useState,
} from "react";
import { Pause, Play } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import type { Ctx, Point, Scene } from "../lib/canvasKit";
import { useCanvasLoop } from "../lib/useCanvasLoop";
import { useLocaleStore } from "../store/useLocaleStore";

export interface StoryPhase {
  label: string;
  caption: string;
  /** Second at which the phase begins. */
  start: number;
  /** Second at which the phase is fully drawn; shown when selected while paused. */
  still: number;
}

/** The visitor's explicit Pause/Resume choice; null until they make one. */
export type PlayChoice = boolean | null;

interface StoryStageProps {
  title: string;
  /** Text alternative for the canvas. */
  description: string;
  phases: readonly StoryPhase[];
  duration: number;
  draw: (ctx: Ctx, scene: Scene) => void;
  tone: "light" | "dark";
  canvasClassName: string;
  /** Pass a parent's state to keep the choice when one stage replaces another. */
  playback?: [PlayChoice, Dispatch<SetStateAction<PlayChoice>>];
}

const TONES = {
  light: {
    frame: "border-line bg-[#fffefb] text-ink",
    rule: "border-line",
    muted: "text-muted",
    title: "text-rust",
    button: "border-line bg-paper text-ink hover:border-ink",
    active: "border-rust",
    idle: "border-line hover:border-ink",
    index: "text-rust",
    slider: { "--slider-track-color": "#e6dfd5" },
  },
  dark: {
    frame: "border-night-line bg-[#101b27] text-[#f7ede0] [--color-accent:#f5c484]",
    rule: "border-white/12",
    muted: "text-[#a9bbc0]",
    title: "text-[#93e9d5]",
    button: "border-white/25 bg-white/5 text-[#f7ede0] hover:border-[#93e9d5]",
    active: "border-[#f5c484]",
    idle: "border-white/15 hover:border-white/50",
    index: "text-[#f5c484]",
    slider: {
      "--slider-track-color": "#2b3d4a",
      "--slider-fill-color": "#93e9d5",
      "--slider-thumb-color": "#93e9d5",
    },
  },
} as const;

function phaseAt(phases: readonly StoryPhase[], t: number) {
  let index = 0;
  for (let i = 1; i < phases.length; i++) if (t >= phases[i].start) index = i;
  return index;
}

/**
 * Plays a story drawn as a pure function of time. A stage that opens paused
 * (reduced motion, or an earlier Pause) shows its finished last phase, and the
 * visitor can still press Resume.
 */
export default function StoryStage({
  title,
  description,
  phases,
  duration,
  draw,
  tone,
  canvasClassName,
  playback,
}: StoryStageProps) {
  const zh = useLocaleStore((state) => state.language) === "zh";
  const reducedMotion = Boolean(useReducedMotion());
  const ownPlayback = useState<PlayChoice>(null);
  const [playChoice, setPlayChoice] = playback ?? ownPlayback;
  const playing = playChoice ?? !reducedMotion;

  const [openingTime] = useState(() => (playing ? 0 : phases[phases.length - 1].still));
  const [phase, setPhase] = useState(() => phaseAt(phases, openingTime));
  const timeRef = useRef(openingTime);
  const pointerRef = useRef<Point | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sliderRef = useRef<HTMLInputElement>(null);

  const repaint = useCanvasLoop(canvasRef, playing, (ctx, w, h, dt) => {
    const t = (timeRef.current + dt) % duration;
    timeRef.current = t;
    draw(ctx, { w, h, t, pointer: pointerRef.current });

    const slider = sliderRef.current;
    if (slider) {
      slider.value = String(t);
      slider.style.setProperty("--control-value", String(t));
    }
    setPhase(phaseAt(phases, t));
  });

  const seek = (t: number) => {
    timeRef.current = t;
    setPhase(phaseAt(phases, t));
    repaint();
  };

  const togglePlay = () => {
    // The opening still is the finished story, so playing from it starts over.
    if (!playing && timeRef.current === openingTime) seek(0);
    setPlayChoice(!playing);
  };

  const trackPointer = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    pointerRef.current = {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    };
    repaint();
  };

  const skin = TONES[tone];
  const sliderStyle: CSSProperties & Record<`--${string}`, string | number> = {
    ...skin.slider,
    "--attr-min": 0,
    "--attr-max": duration,
  };

  return (
    <figure className={`flex min-w-0 flex-col overflow-hidden border ${skin.frame}`}>
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={description}
        className={`block w-full ${canvasClassName}`}
        onPointerMove={trackPointer}
        onPointerDown={trackPointer}
        onPointerLeave={() => {
          pointerRef.current = null;
          repaint();
        }}
      />

      <figcaption className={`border-t px-4 pt-3 pb-4 sm:px-5 ${skin.rule}`}>
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={togglePlay}
            className={`inline-flex min-h-9 w-24 flex-none items-center justify-center gap-1.5 border font-mono text-[11px] transition-colors ${skin.button}`}
          >
            <span aria-hidden="true" className="inline-flex items-center">
              {playing ? <Pause size={12} /> : <Play size={12} />}
            </span>
            <span>{playing ? (zh ? "暫停" : "Pause") : zh ? "繼續" : "Resume"}</span>
          </button>
          <input
            ref={sliderRef}
            type="range"
            min={0}
            max={duration}
            step={0.05}
            defaultValue={openingTime}
            aria-label={zh ? `${title}：時間軸` : `${title}: timeline`}
            aria-valuetext={
              zh
                ? `第 ${phase + 1} 步，共 ${phases.length} 步：${phases[phase].label}`
                : `Step ${phase + 1} of ${phases.length}, ${phases[phase].label}`
            }
            onChange={(event) => {
              setPlayChoice(false);
              seek(Number(event.currentTarget.value));
            }}
            className="r2t-slider min-w-0"
            style={sliderStyle}
          />
        </div>

        <ol
          className={`mt-3 grid gap-3 ${
            phases.length === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-3"
          }`}
          aria-label={title}
        >
          {phases.map((item, index) => {
            const current = index === phase;
            return (
              <li key={item.label}>
                <button
                  type="button"
                  aria-current={current ? "step" : undefined}
                  onClick={() => seek(playing ? item.start : item.still)}
                  className={`flex h-full w-full flex-col items-start border-t-2 pt-2.5 text-left transition-colors ${
                    current ? skin.active : skin.idle
                  }`}
                >
                  <span className="flex gap-2 text-[0.82rem] leading-snug font-medium">
                    <span className={`font-mono text-[11px] leading-[1.6] ${skin.index}`}>
                      {index + 1}
                    </span>
                    {item.label}
                  </span>
                  <span className={`mt-1 block text-xs leading-relaxed ${skin.muted}`}>
                    {item.caption}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </figcaption>
    </figure>
  );
}
