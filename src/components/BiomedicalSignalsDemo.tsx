import { type CSSProperties, useEffect, useMemo, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { part2En, part2Zh } from "../i18n/part2Copy";
import { useLocaleStore } from "../store/useLocaleStore";
import BiomedicalStoryVisual from "./BiomedicalStoryVisual";
import { type Ctx, dot, line, text } from "../lib/canvasKit";
import { useCanvasLoop } from "../lib/useCanvasLoop";

const INK = "#1b1c1a";
const MUTED = "#625e58";
const LINE = "#d8cfc4";
/** Raw traces and leftover noise. */
const NOISE = "#8f8579";

const COLORS = { eeg: "#2f6b52", hrv: "#a23f33", res: "#26566f", gsr: "#8a5a12", ppg: "#2f6b52" };

/* Synthetic signals --------------------------------------------------------- */

/** A cosine, or a bump repeating every `every` seconds. */
type Part =
  | { hz: number; amp: number; phase?: number }
  | { every: number; at: number; width: number; amp: number };

/** Smoothing width, and the width of the slow trend to subtract (0 = keep it), in seconds. */
type Filter = readonly [smooth: number, trend: number];

interface Signal {
  name: string;
  color: string;
  /** Seconds visible at once. */
  seconds: number;
  /** The feature a filter has to preserve. */
  keeps: string;
  /** Moments at the top and at the foot of that feature. */
  peak: number;
  rest: number;
  /** Seconds between two such features. */
  every: number;
  /** Values at the bottom and top of the raw lane. */
  range: [number, number];
  /** The same for the filtered lane, once most of the noise is gone. */
  view: [number, number];
  clean: Part[];
  noise: Part[];
  noiseLabel: string;
  /** Settings in the order of STRENGTHS. */
  filters: [Filter, Filter, Filter, Filter];
}

const STRENGTHS = ["Raw", "Gentle", "Balanced", "Aggressive"] as const;
const BALANCED = 2;

const THESIS_SIGNALS: Signal[] = [
  {
    name: "ECG",
    color: COLORS.hrv,
    seconds: 4,
    keeps: "R-peak height",
    peak: 0.4,
    rest: 0.8,
    every: 0.86,
    range: [-0.8, 1.7],
    view: [-0.4, 1.25],
    clean: [
      { every: 0.86, at: 0.24, width: 0.025, amp: 0.12 },
      { every: 0.86, at: 0.372, width: 0.01, amp: -0.12 },
      { every: 0.86, at: 0.4, width: 0.016, amp: 1.1 },
      { every: 0.86, at: 0.43, width: 0.012, amp: -0.22 },
      { every: 0.86, at: 0.62, width: 0.045, amp: 0.26 },
    ],
    noise: [
      { hz: 0.22, amp: 0.38 },
      { hz: 37, amp: 0.1 },
      { hz: 43.7, amp: 0.09, phase: 1 },
      { hz: 29, amp: 0.06, phase: 2 },
    ],
    noiseLabel: "baseline drift and muscle noise",
    filters: [[0, 0], [0.0025, 0.6], [0.007, 0.3], [0.045, 0.3]],
  },
  {
    name: "EEG",
    color: COLORS.eeg,
    seconds: 3.4,
    keeps: "Alpha wave height",
    peak: 0,
    rest: 0.05,
    every: 0.1,
    range: [-1.4, 3],
    view: [-1, 1],
    clean: [
      { hz: 10, amp: 0.34 },
      { hz: 9.4, amp: 0.2 },
      { hz: 10.9, amp: 0.16 },
      { hz: 6, amp: 0.1 },
    ],
    noise: [
      { every: 3.1, at: 1.6, width: 0.085, amp: 2.1 },
      { hz: 0.17, amp: 0.35 },
      { hz: 38, amp: 0.16 },
      { hz: 45.3, amp: 0.14, phase: 1 },
    ],
    noiseLabel: "eye blinks and muscle noise",
    filters: [[0, 0], [0.003, 0.2], [0.006, 0.045], [0.028, 0.045]],
  },
  {
    name: "RES",
    color: COLORS.res,
    seconds: 24,
    keeps: "Breath height",
    peak: 0,
    rest: 2.1,
    every: 4.2,
    range: [-1.6, 2.2],
    view: [-1.1, 1.15],
    clean: [
      { hz: 0.238, amp: 0.8 },
      { hz: 0.476, amp: 0.1 },
    ],
    noise: [
      { hz: 0.05, amp: 0.5 },
      { hz: 1.16, amp: 0.12 },
      { hz: 6.3, amp: 0.1 },
      { every: 9, at: 5.2, width: 0.14, amp: 1.1 },
    ],
    noiseLabel: "movement, drift and heartbeat ripple",
    filters: [[0, 0], [0.12, 5], [0.3, 2.4], [1.1, 2.4]],
  },
  {
    name: "GSR",
    color: COLORS.gsr,
    seconds: 40,
    keeps: "Small skin response",
    peak: 7,
    rest: 4.5,
    every: 20,
    range: [-0.8, 1.9],
    view: [-0.6, 1.4],
    clean: [
      { every: 40, at: 18, width: 1.4, amp: 0.9 },
      { every: 40, at: 19.6, width: 2, amp: 0.5 },
      { every: 20, at: 7, width: 0.8, amp: 0.35 },
    ],
    noise: [
      { hz: 0.012, amp: 0.5 },
      { hz: 1.3, amp: 0.1 },
      { hz: 2.1, amp: 0.09 },
      { every: 13, at: 11, width: 0.06, amp: 0.9 },
    ],
    noiseLabel: "sensor bumps, jitter and drift",
    filters: [[0, 0], [0.12, 30], [0.3, 8], [2, 8]],
  },
];

const PPG_SIGNAL: Signal = {
  name: "Wrist PPG",
  color: COLORS.ppg,
  seconds: 6.5,
  keeps: "Pulse height",
  peak: 0.25,
  rest: 0.8,
  every: 0.85,
  range: [-2, 3.2],
  view: [-0.6, 1.2],
  clean: [
    { every: 0.85, at: 0.25, width: 0.075, amp: 1 },
    { every: 0.85, at: 0.47, width: 0.08, amp: 0.35 },
  ],
  noise: [
    { hz: 0.33, amp: 1.1 },
    { hz: 8.7, amp: 0.25 },
    { hz: 11.3, amp: 0.14 },
    { every: 5.3, at: 3, width: 0.5, amp: 1.3 },
  ],
  noiseLabel: "hand motion, larger than the pulse",
  filters: [[0, 0], [0.008, 1.2], [0.034, 0.24], [0.14, 0.24]],
};

/** Sum of the parts after Gaussian smoothing, which has a closed form for both kinds. */
function sample(parts: readonly Part[], t: number, smooth = 0) {
  let sum = 0;
  for (const part of parts) {
    if ("hz" in part) {
      const w = 2 * Math.PI * part.hz;
      sum += part.amp * Math.cos(w * t + (part.phase ?? 0)) * Math.exp(-((w * smooth) ** 2) / 2);
      continue;
    }
    const width = Math.hypot(part.width, smooth);
    const nearest = Math.round((t - part.at) / part.every);
    const reach = Math.ceil((width * 4) / part.every);
    for (let k = nearest - reach; k <= nearest + reach; k++) {
      const d = t - part.at - k * part.every;
      sum += ((part.amp * part.width) / width) * Math.exp(-(d * d) / (2 * width * width));
    }
  }
  return sum;
}

const filtered = (parts: readonly Part[], t: number, [smooth, trend]: Filter) =>
  sample(parts, t, smooth) - (trend ? sample(parts, t, trend) : 0);

/**
 * Percent of the noise left and of the feature kept, for each strength. The
 * filter is linear, so noise and signal can be measured separately.
 */
function measure({ clean, noise, filters, peak, rest }: Signal) {
  const levels = filters.map((filter) => {
    let energy = 0;
    for (let i = 0; i < 2000; i++) energy += filtered(noise, i * 0.0237, filter) ** 2;
    return {
      noise: Math.sqrt(energy),
      height: filtered(clean, peak, filter) - filtered(clean, rest, filter),
    };
  });
  return levels.map(({ noise: left, height }) => ({
    noiseLeft: Math.round((left / levels[0].noise) * 100),
    kept: Math.round((height / levels[0].height) * 100),
  }));
}

/* Filter bench ---------------------------------------------------------------- */

type BioLabCopy = typeof part2En.bioLab;

interface FilterBenchProps {
  signal: Signal;
  displayName?: string;
  keepsLabel: string;
  noiseLabel: string;
  copy: BioLabCopy;
  zh: boolean;
  /** Size of the true signal; the noise keeps its size. */
  scale?: number;
  strength: number;
  onStrength: (strength: number) => void;
}

function FilterBench({
  signal,
  displayName,
  keepsLabel,
  noiseLabel,
  copy,
  zh,
  scale = 1,
  strength,
  onStrength,
}: FilterBenchProps) {
  const reducedMotion = Boolean(useReducedMotion());
  const [playChoice, setPlayChoice] = useState<boolean | null>(null);
  const playing = playChoice ?? !reducedMotion;
  const canvasRef = useRef<HTMLCanvasElement>(null);
  /** Position in the recording, in screen widths, so every channel scrolls at one speed. */
  const scrollRef = useRef(0);
  const quality = useMemo(() => measure(signal), [signal]);
  const labelName = displayName ?? signal.name;

  const repaint = useCanvasLoop(canvasRef, playing, (ctx, w, h, dt) => {
    scrollRef.current += dt / 14;
    const { clean, noise, color, seconds, range, view, peak, every } = signal;
    const filter = signal.filters[strength];
    const from = scrollRef.current * seconds;
    const pad = 14;
    const plotW = w - pad * 2;
    const timeAt = (px: number) => from + (px / plotW) * seconds;
    const rawH = h * 0.46;
    const unit = (rawH - 26) / (range[1] - range[0]);
    const rawMid = 24 + range[1] * unit;

    const curve = (value: (t: number) => number, mid: number, size: number, stroke: string, width: number) => {
      ctx.beginPath();
      for (let px = 0; px <= plotW; px++) ctx.lineTo(pad + px, mid - value(timeAt(px)) * size);
      ctx.strokeStyle = stroke;
      ctx.lineWidth = width;
      ctx.lineJoin = "round";
      ctx.stroke();
    };
    const lane = (y: number, laneH: number, paint: (ctx: Ctx) => void) => {
      ctx.save();
      ctx.beginPath();
      ctx.rect(pad, y, plotW, laneH);
      ctx.clip();
      paint(ctx);
      ctx.restore();
    };

    lane(20, rawH - 20, () =>
      curve((t) => scale * sample(clean, t) + sample(noise, t), rawMid, unit, NOISE, 1.2),
    );
    text(ctx, `${copy.rawPrefix} ${labelName}: ${noiseLabel}`, pad, 17, { color: MUTED, size: 11 });
    line(ctx, pad, rawH + 4, w - pad, rawH + 4, LINE);

    // The filtered lane zooms in once the noise is small enough to fit.
    const outH = h - rawH - 32;
    const [low, high] = strength < BALANCED ? range : view;
    const outUnit = outH / (high - low);
    const outMid = rawH + 28 + high * outUnit;
    lane(rawH + 24, outH + 6, () => {
      curve((t) => scale * sample(clean, t), outMid, outUnit, "rgba(27, 28, 26, 0.3)", 1);
      curve(
        (t) => scale * filtered(clean, t, filter) + filtered(noise, t, filter),
        outMid,
        outUnit,
        color,
        2.1,
      );
      if (every * 12 < seconds) return;
      for (let k = Math.ceil((from - peak) / every); peak + k * every < from + seconds; k++) {
        const t = peak + k * every;
        const value = scale * filtered(clean, t, filter) + filtered(noise, t, filter);
        dot(ctx, pad + ((t - from) / seconds) * plotW, outMid - value * outUnit, 3.4, INK);
      }
    });
    text(
      ctx,
      strength === 0 ? copy.noFilter : `${copy.strengths[strength]} ${copy.filterSuffix}`,
      pad,
      rawH + 20,
      { color, size: 11 },
    );
    text(ctx, w < 480 ? copy.thinShort : copy.thinLong, w - pad, rawH + 20, {
      color: MUTED,
      size: 11,
      align: "right",
    });
  });

  useEffect(repaint, [repaint, signal, scale, strength, zh]);

  return (
    <div>
      <figure className="border border-line bg-[#fffefb]">
        <canvas
          ref={canvasRef}
          role="img"
          aria-label={`Synthetic ${labelName} waveform.`}
          className="block h-[320px] w-full"
        />
        <figcaption className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line px-3.5 py-3">
          <button
            type="button"
            onClick={() => setPlayChoice(!playing)}
            className="inline-flex min-h-9 w-24 flex-none items-center justify-center gap-1.5 border border-line bg-paper font-mono text-[11px] text-ink transition-colors hover:border-ink"
          >
            <span aria-hidden="true" className="inline-flex items-center">
              {playing ? <Pause size={12} /> : <Play size={12} />}
            </span>
            <span>{playing ? (zh ? "暫停" : "Pause") : zh ? "繼續" : "Resume"}</span>
          </button>
          <span className="text-xs text-muted">{copy.syntheticCaption}</span>
        </figcaption>
      </figure>

      <div role="group" aria-label={zh ? "濾波強度" : "Filter strength"} className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {copy.strengths.map((name, index) => {
          const current = index === strength;
          const { noiseLeft, kept } = quality[index];
          return (
            <button
              key={STRENGTHS[index]}
              type="button"
              aria-pressed={current}
              onClick={() => onStrength(index)}
              className={`border p-3 text-left transition-colors ${
                current ? "border-ink bg-paper-deep" : "border-line bg-paper hover:border-ink"
              }`}
            >
              <span className="block text-sm font-medium text-ink">{name}</span>
              <Meter label={copy.noiseLeft} value={noiseLeft} color={NOISE} />
              <Meter label={keepsLabel} value={kept} color={signal.color} />
            </button>
          );
        })}
      </div>
      <p className="mt-3 text-sm leading-relaxed text-muted" aria-live="polite">
        {copy.verdicts[strength]}
      </p>
    </div>
  );
}

function Meter({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <span className="mt-2 block text-[11px] leading-snug text-muted">
      <span className="flex justify-between gap-2">
        <span>{label}</span>
        <span className="font-mono text-ink tabular-nums">{`${value}%`}</span>
      </span>
      <span aria-hidden="true" className="mt-1 block h-1 bg-line/60">
        <span className="block h-full" style={{ width: `${Math.min(100, value)}%`, backgroundColor: color }} />
      </span>
    </span>
  );
}

const CHOICE = "min-h-9 border px-3 py-1.5 text-xs font-medium transition-colors";
const choiceSkin = (current: boolean) =>
  current ? "border-ink bg-ink text-paper" : "border-line bg-paper text-muted hover:border-ink hover:text-ink";

/* Track A: SHAP explorer ------------------------------------------------------- */

const FEATURES = [
  { id: "hrv", channel: "HRV", name: "lf_rel", color: COLORS.hrv, weight: 0.13 },
  { id: "eeg", channel: "EEG", name: "Oz_alpha", color: COLORS.eeg, weight: 0.11 },
  { id: "res", channel: "RES", name: "RRV_MedianBB", color: COLORS.res, weight: 0.06 },
  { id: "gsr", channel: "GSR", name: "mini_scr", color: COLORS.gsr, weight: -0.08 },
] as const;

type FeatureId = (typeof FEATURES)[number]["id"];
/** Each feature from -1 (well below average) to 1 (well above average). */
type Reading = Record<FeatureId, number>;

const BASE = 0.5;
const PAIR_WEIGHT = 0.1;
const HRV_BIT = 1 << FEATURES.findIndex(({ id }) => id === "hrv");
const RES_BIT = 1 << FEATURES.findIndex(({ id }) => id === "res");

/** Toy model score when only the features in `team` are known; the rest sit at their average, 0. */
function teamScore(reading: Reading, team: number) {
  const pair = team & HRV_BIT && team & RES_BIT ? PAIR_WEIGHT * reading.hrv * reading.res : 0;
  return FEATURES.reduce(
    (score, { id, weight }, i) => (team & (1 << i) ? score + weight * reading[id] : score),
    BASE + pair,
  );
}

/** Exact Shapley value: the feature's marginal effect averaged over all 24 joining orders. */
function shapley(reading: Reading, feature: number) {
  // Weight of a team of 0..3 features that joined before this one: |S|!(3-|S|)!/4!
  const weights = [6, 2, 2, 6];
  const bit = 1 << feature;
  let total = 0;
  for (let team = 0; team < 1 << FEATURES.length; team++) {
    if (team & bit) continue;
    const members = FEATURES.filter((_, i) => team & (1 << i)).length;
    total += (weights[members] / 24) * (teamScore(reading, team | bit) - teamScore(reading, team));
  }
  return total;
}

const PRESETS: { name: string; reading: Reading }[] = [
  { name: "Slow, steady breathing", reading: { hrv: 0.8, eeg: 0.4, res: 1, gsr: 0.4 } },
  { name: "Quick breathing, active skin", reading: { hrv: 0.4, eeg: -0.6, res: -0.8, gsr: 1 } },
  { name: "Average on everything", reading: { hrv: 0, eeg: 0, res: 0, gsr: 0 } },
];

/** Steps of 0.2 keep every effect exact at three decimals, so the bars add up on screen. */
const READING_STEP = 0.2;

function signed(value: number) {
  const digits = Math.abs(value).toFixed(3);
  return digits === "0.000" ? digits : `${value < 0 ? "−" : "+"}${digits}`;
}

function ShapExplorer({ copy }: { copy: BioLabCopy }) {
  const [reading, setReading] = useState<Reading>(PRESETS[0].reading);
  const [splitPair, setSplitPair] = useState(false);

  const alone = { hrv: teamScore(reading, HRV_BIT) - BASE, res: teamScore(reading, RES_BIT) - BASE };
  const together = teamScore(reading, HRV_BIT | RES_BIT) - BASE;
  const extra = together - alone.hrv - alone.res;
  const prediction = teamScore(reading, (1 << FEATURES.length) - 1);

  // Shapley shares the pair effect equally; splitting it out leaves each feature's own part.
  const pushes = FEATURES.map(({ id, channel, name, color }, i) => {
    const inPair = id === "hrv" || id === "res";
    return {
      key: id as string,
      label: channel as string,
      detail: name as string,
      background: color as string,
      inPair,
      value: shapley(reading, i) - (splitPair && inPair ? extra / 2 : 0),
    };
  });
  pushes.push({
    key: "pair",
    label: "RES × HRV",
    detail: splitPair ? copy.pairDetailSplit : copy.pairDetailShared,
    background: `linear-gradient(${COLORS.res} 50%, ${COLORS.hrv} 50%)`,
    inPair: true,
    value: splitPair ? extra : 0,
  });

  return (
    <div className="mt-6 grid items-start gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-10">
      <div>
        <div className="flex flex-wrap gap-2" role="group" aria-label={copy.shapHeading}>
          {PRESETS.map((preset, index) => {
            const current = FEATURES.every(({ id }) => preset.reading[id] === reading[id]);
            return (
              <button
                key={preset.name}
                type="button"
                aria-pressed={current}
                onClick={() => setReading(preset.reading)}
                className={`${CHOICE} ${choiceSkin(current)}`}
              >
                {copy.presets[index]}
              </button>
            );
          })}
        </div>
        <div className="mt-5 space-y-3">
          {FEATURES.map(({ id, channel, name, color }) => {
            const value = reading[id];
            const style: CSSProperties & Record<`--${string}`, string | number> = {
              "--slider-track-color": "#e6dfd5",
              "--slider-fill-color": color,
              "--slider-thumb-color": color,
              "--control-value": value,
              "--attr-min": -1,
              "--attr-max": 1,
            };
            const level = value === 0 ? copy.levels.avg : value > 0 ? copy.levels.above : copy.levels.below;
            return (
              <label key={id} className="block">
                <span className="flex items-baseline justify-between gap-3 text-xs">
                  <span className="text-ink">
                    <span className="font-semibold">{channel}</span>{" "}
                    <span className="font-mono text-[11px] text-muted">{name}</span>
                  </span>
                  <span className="text-muted">{level}</span>
                </span>
                <input
                  type="range"
                  min={-1}
                  max={1}
                  step={READING_STEP}
                  value={value}
                  aria-valuetext={`${value}, ${level}`}
                  onChange={(event) => setReading({ ...reading, [id]: Number(event.currentTarget.value) })}
                  className="r2t-slider"
                  style={style}
                />
              </label>
            );
          })}
        </div>
        <p className="mt-4 text-xs leading-relaxed text-muted">
          {copy.shapExplain}
        </p>
      </div>

      <div className="min-w-0">
        <Waterfall pushes={pushes} prediction={prediction} splitPair={splitPair} copy={copy} />

        <div className="mt-5 grid gap-5 border border-line bg-paper p-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
          <div>
            <h4 className="text-sm font-semibold text-ink">{copy.pairTitle}</h4>
            <p className="mt-1.5 text-xs leading-relaxed text-muted">
              {copy.pairDesc}
            </p>
            <button
              type="button"
              aria-pressed={splitPair}
              onClick={() => setSplitPair(!splitPair)}
              className={`mt-3 ${CHOICE} ${choiceSkin(splitPair)}`}
            >
              {copy.pairButton}
            </button>
          </div>
          <div>
            <CouplingSketch hrv={reading.hrv} res={reading.res} />
            <dl className="mt-3 space-y-1 text-xs text-muted">
              {[
                { name: copy.hrvAlone, value: alone.hrv },
                { name: copy.resAlone, value: alone.res },
                { name: copy.extraBoth, value: extra },
              ].map((item) => (
                <div key={item.name} className="flex justify-between gap-3">
                  <dt>{item.name}</dt>
                  <dd className="font-mono text-ink tabular-nums">{signed(item.value)}</dd>
                </div>
              ))}
              <div className="flex justify-between gap-3 border-t border-line pt-1 font-medium text-ink">
                <dt>{copy.bothTogether}</dt>
                <dd className="font-mono tabular-nums">{signed(together)}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}

interface Push {
  key: string;
  label: string;
  detail: string;
  background: string;
  inPair: boolean;
  value: number;
}

const ROW = "grid grid-cols-[6.6rem_minmax(0,1fr)_3.2rem] items-center gap-2 px-3 sm:grid-cols-[8.5rem_minmax(0,1fr)_3.5rem]";

function Waterfall({
  pushes,
  prediction,
  splitPair,
  copy,
}: {
  pushes: Push[];
  prediction: number;
  splitPair: boolean;
  copy: BioLabCopy;
}) {
  const rows = pushes.map((push, i) => {
    const from = pushes.slice(0, i).reduce((sum, { value }) => sum + value, BASE);
    return { ...push, from, to: from + push.value };
  });
  const total = (label: string, score: number) => (
    <li className={`${ROW} h-10 text-sm font-medium text-ink`}>
      <span>{label}</span>
      <span aria-hidden="true" className="relative h-full">
        <span
          className="absolute inset-y-1.5 w-0.5 bg-ink motion-safe:transition-[left] motion-safe:duration-200"
          style={{ left: `${score * 100}%` }}
        />
      </span>
      <span className="text-right font-mono text-[13px] tabular-nums">{score.toFixed(3)}</span>
    </li>
  );

  return (
    <figure className="border border-line bg-[#fffefb]">
      <figcaption className="flex flex-wrap justify-between gap-x-4 border-b border-line px-3 py-2.5 text-xs text-muted">
        <span>{copy.waterfallTitle}</span>
        <span>{copy.waterfallNote}</span>
      </figcaption>
      <ol aria-label={copy.waterfallTitle} className="py-1.5">
        {total(copy.baseValue, BASE)}
        {rows.map((row) => {
          const up = row.value >= 0;
          const tip = "max(0px, calc(100% - 7px))";
          return (
            <li
              key={row.key}
              className={`${ROW} h-11 border-t border-line/60 ${splitPair && row.inPair ? "bg-paper-deep" : ""}`}
            >
              <span className="min-w-0 leading-tight">
                <span className="block text-[13px] font-semibold text-ink">{row.label}</span>
                <span className="block truncate font-mono text-[10.5px] text-muted">{row.detail}</span>
              </span>
              <span aria-hidden="true" className="relative h-full">
                <span className="absolute inset-y-0 border-l border-dashed border-[#c9bfb2]" style={{ left: `${BASE * 100}%` }} />
                <span
                  className="absolute inset-y-2.5 motion-safe:transition-[left,width] motion-safe:duration-200"
                  style={{
                    left: `${Math.min(row.from, row.to) * 100}%`,
                    width: `${Math.abs(row.value) * 100}%`,
                    background: row.background,
                    clipPath: `polygon(0 0, ${tip} 0, 100% 50%, ${tip} 100%, 0 100%)`,
                    transform: up ? undefined : "scaleX(-1)",
                  }}
                />
              </span>
              <span className="text-right font-mono text-[13px] text-ink tabular-nums">{signed(row.value)}</span>
            </li>
          );
        })}
        <li aria-hidden="true" className="border-t border-line" />
        {total(copy.prediction, prediction)}
      </ol>
    </figure>
  );
}

/** Breathing curve over heartbeats; the sliders set the breath length and the sway in beat spacing. */
function CouplingSketch({ hrv, res }: { hrv: number; res: number }) {
  const width = 300;
  const seconds = 16;
  const breath = 4 + 1.6 * res;
  const sway = 0.34 + 0.26 * hrv;
  const angle = (x: number) => ((x / width) * seconds * 2 * Math.PI) / breath;
  const beatCount = (x: number) => {
    const a = angle(x);
    return Math.floor(((a + sway * Math.sin(a)) * breath) / (2 * Math.PI) / 0.8);
  };
  const xs = Array.from({ length: width + 1 }, (_, x) => x);
  const curve = xs.map((x) => `${x},${(24 - 18 * Math.sin(angle(x))).toFixed(1)}`).join(" ");
  const beats = xs.filter((x) => x > 0 && beatCount(x) !== beatCount(x - 1));

  return (
    <svg
      viewBox={`0 0 ${width} 84`}
      role="img"
      aria-label="Sketch of a breathing curve above heartbeats. Beats sit closer together while breathing in."
      className="block w-full"
    >
      <polyline points={curve} fill="none" stroke={COLORS.res} strokeWidth={2} />
      <line x1={0} x2={width} y1={80} y2={80} stroke={LINE} />
      <path d={beats.map((x) => `M${x} 80V58`).join("")} stroke={COLORS.hrv} strokeWidth={2} />
    </svg>
  );
}

/* Track B: wearable PPG ---------------------------------------------------------- */

const FORCES = [
  { name: "Rest", scale: 1 },
  { name: "Light grip", scale: 0.65 },
  { name: "Firm grip", scale: 0.36 },
];
const TREES = 9;

/** Pulse height as the model sees it: the largest swing within one beat of the filtered trace. */
function pulseSwing(scale: number, filter: Filter, beat: number) {
  const { clean, noise, every } = PPG_SIGNAL;
  let low = Infinity;
  let high = -Infinity;
  for (let i = 0; i <= 40; i++) {
    const t = (beat + i / 40) * every;
    const value = scale * filtered(clean, t, filter) + filtered(noise, t, filter);
    low = Math.min(low, value);
    high = Math.max(high, value);
  }
  return high - low;
}

/** Cut-offs halfway between the average swings of neighbouring levels, learned on balanced traces. */
const CUTOFFS = (() => {
  const means = FORCES.map(({ scale }) => {
    let sum = 0;
    for (let beat = 0; beat < TREES; beat++) sum += pulseSwing(scale, PPG_SIGNAL.filters[BALANCED], beat);
    return sum / TREES;
  });
  return [(means[0] + means[1]) / 2, (means[1] + means[2]) / 2];
})();

function ForceVotes({ force, strength, copy }: { force: number; strength: number; copy: BioLabCopy }) {
  const votes = Array.from({ length: TREES }, (_, tree) => {
    const swing = pulseSwing(FORCES[force].scale, PPG_SIGNAL.filters[strength], tree);
    // Trees differ a little in where they cut.
    const shift = 1 + ((tree % 3) - 1) * 0.03;
    return swing > CUTOFFS[0] * shift ? 0 : swing > CUTOFFS[1] * shift ? 1 : 2;
  });
  const counts = FORCES.map((_, level) => votes.filter((vote) => vote === level).length);
  const winner = counts.indexOf(Math.max(...counts));
  const correct = winner === force;

  return (
    <div className="border border-line bg-paper p-4 sm:p-5">
      <h4 className="text-sm font-semibold text-ink">{copy.forestTitle}</h4>
      <p className="mt-1.5 text-xs leading-relaxed text-muted">
        {copy.forestDesc}
      </p>
      <dl className="mt-4 space-y-3">
        {FORCES.map(({ name }, level) => (
          <div key={name} className="grid grid-cols-[5rem_minmax(0,1fr)_2rem] items-center gap-3 text-xs">
            <dt className={level === force ? "font-semibold text-ink" : "text-muted"}>
              {copy.forces[level]}
            </dt>
            <dd aria-hidden="true" className="flex gap-1">
              {votes.map((_, i) => (
                <span
                  key={i}
                  className={`h-3.5 flex-1 ${
                    i >= counts[level] ? "bg-line/50" : level === force ? "bg-pass" : "bg-fail"
                  }`}
                />
              ))}
            </dd>
            <dd className="text-right font-mono text-ink tabular-nums">{counts[level]}</dd>
          </div>
        ))}
      </dl>
      <p className={`mt-4 text-sm font-medium ${correct ? "text-pass" : "text-fail"}`} aria-live="polite">
        {copy.forestResult
          .replace("{actual}", copy.forces[force])
          .replace("{predicted}", copy.forces[winner])}
      </p>
    </div>
  );
}

/* Lab ------------------------------------------------------------------------------ */

function ThesisTrack({ copy, zh }: { copy: BioLabCopy; zh: boolean }) {
  const [channel, setChannel] = useState(0);
  const [strength, setStrength] = useState(BALANCED);

  return (
    <>
      <h3 className="mt-9 font-serif text-2xl text-ink">{copy.filterHeading}</h3>
      <p className="mt-2 max-w-[46rem] text-sm leading-relaxed text-muted">
        {copy.filterIntro}
      </p>
      <div className="mt-4 mb-3 flex flex-wrap gap-2" role="group" aria-label={zh ? "訊號通道" : "Channel"}>
        {THESIS_SIGNALS.map(({ name }, index) => (
          <button
            key={name}
            type="button"
            aria-pressed={index === channel}
            onClick={() => setChannel(index)}
            className={`${CHOICE} ${choiceSkin(index === channel)}`}
          >
            {name}
          </button>
        ))}
      </div>
      <FilterBench
        signal={THESIS_SIGNALS[channel]}
        keepsLabel={copy.signals[channel].keeps}
        noiseLabel={copy.signals[channel].noiseLabel}
        copy={copy}
        zh={zh}
        strength={strength}
        onStrength={setStrength}
      />

      <h3 className="mt-14 font-serif text-2xl text-ink">{copy.shapHeading}</h3>
      <p className="mt-2 max-w-[46rem] text-sm leading-relaxed text-muted">
        {copy.shapIntro}
      </p>
      <ShapExplorer copy={copy} />
    </>
  );
}

function PpgTrack({ copy, zh }: { copy: BioLabCopy; zh: boolean }) {
  const [force, setForce] = useState(2);
  const [strength, setStrength] = useState(0);

  return (
    <>
      <h3 className="mt-9 font-serif text-2xl text-ink">{copy.ppgHeading}</h3>
      <p className="mt-2 max-w-[46rem] text-sm leading-relaxed text-muted">
        {copy.ppgIntro}
      </p>
      <div className="mt-4 mb-3 flex flex-wrap gap-2" role="group" aria-label={zh ? "握力等級" : "Grip force"}>
        {FORCES.map(({ name }, index) => (
          <button
            key={name}
            type="button"
            aria-pressed={index === force}
            onClick={() => setForce(index)}
            className={`${CHOICE} ${choiceSkin(index === force)}`}
          >
            {copy.forces[index]}
          </button>
        ))}
      </div>
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
        <FilterBench
          signal={PPG_SIGNAL}
          displayName={copy.ppgSignal.name}
          keepsLabel={copy.ppgSignal.keeps}
          noiseLabel={copy.ppgSignal.noiseLabel}
          copy={copy}
          zh={zh}
          scale={FORCES[force].scale}
          strength={strength}
          onStrength={setStrength}
        />
        <div>
          <ForceVotes force={force} strength={strength} copy={copy} />
          <dl className="mt-5 space-y-3 text-sm leading-relaxed">
            {copy.ppgNotes.map(({ term, detail }) => (
              <div key={term}>
                <dt className="font-semibold text-ink">{term}</dt>
                <dd className="text-muted">{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </>
  );
}

export default function BiomedicalSignalsDemo() {
  const language = useLocaleStore((state) => state.language);
  const zh = language === "zh";
  const copy = zh ? part2Zh.bioLab : part2En.bioLab;
  const [track, setTrack] = useState(0);

  return (
    <>
      <BiomedicalStoryVisual />

      <section
        id="bio-lab"
        aria-labelledby="bio-lab-title"
        className="scroll-mt-24 border-t border-line bg-paper-deep/20"
      >
        <div className="mx-auto w-full max-w-[1120px] px-5 py-12 sm:px-8 sm:py-14">
          <div className="max-w-[46rem]">
            <p className="eyebrow text-rust">{copy.eyebrow}</p>
            <h2 id="bio-lab-title" className="serif-display mt-3 text-3xl text-ink sm:text-[2.35rem]">
              {copy.title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted sm:text-[0.95rem]">
              {copy.intro}
            </p>
          </div>

          <div className="mt-8 grid border-b border-line sm:grid-cols-2" role="group" aria-label={zh ? "選擇研究專案" : "Choose a project"}>
            {copy.tracks.map(({ tag, title }, index) => {
              const current = index === track;
              return (
                <button
                  key={tag}
                  type="button"
                  aria-pressed={current}
                  onClick={() => setTrack(index)}
                  className={`border-l-2 px-3 py-3 text-left transition-colors sm:border-t-2 sm:border-l-0 sm:pb-4 ${
                    current
                      ? "border-rust bg-paper-deep/60 text-ink"
                      : "border-line text-muted hover:border-ink hover:text-ink"
                  }`}
                >
                  <span className="block font-mono text-[11px] text-rust">{tag}</span>
                  <span className="mt-1 block text-sm leading-snug font-medium">{title}</span>
                </button>
              );
            })}
          </div>

          {track === 0 ? <ThesisTrack copy={copy} zh={zh} /> : <PpgTrack copy={copy} zh={zh} />}
        </div>
      </section>
    </>
  );
}
