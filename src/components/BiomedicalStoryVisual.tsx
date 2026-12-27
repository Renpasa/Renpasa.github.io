import { useMemo } from "react";
import { part2En, part2Zh } from "../i18n/part2Copy";
import { useLocaleStore } from "../store/useLocaleStore";
import StoryStage, { type StoryPhase } from "./StoryStage";
import {
  type Ctx,
  type Scene,
  SANS,
  SERIF,
  box,
  clamp01,
  dot,
  fade,
  hash,
  lerp,
  line,
  link,
  paragraph,
  ramp,
  span,
  text,
} from "../lib/canvasKit";

const CREAM = "#f7ede0";
const DIM = "#9db1b7";
const RULE = "rgba(157, 177, 183, 0.2)";
const GOOD = "#93e9d5";
const BAD = "#f08d7e";
/** Background of the dark stage. */
const STAGE = "#101b27";

type BioStoryCopy = typeof part2En.bioStory;

const PHASE_TIMINGS = [
  { start: 0, still: 5.2 },
  { start: 6, still: 13.4 },
  { start: 14, still: 21.4 },
  { start: 22, still: 30 },
] as const;

/* Synthetic signals --------------------------------------------------------- */

/** A cosine, or a bump repeating every `every` seconds. */
type Part =
  | { hz: number; amp: number; phase?: number }
  | { every: number; at: number; width: number; amp: number };

/** Smoothing width, and the width of the slow trend to subtract (0 = keep it). */
type Filter = readonly [smooth: number, trend: number];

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

const CLOCK = 10;
const SAMPLES = 1500;
const BREATH_HZ = 0.238;

interface Signal {
  name: string;
  short: string;
  source: string;
  features: [string, string];
  color: string;
  /** Pixels per unit, as a share of the lane height. */
  gain: number;
  clean: Part[];
  noise: Part[];
  filter: Filter;
  artifacts: { at: number; label: string }[];
}

const SIGNALS: Signal[] = [
  {
    name: "EEG",
    short: "EEG",
    source: "Brain rhythms",
    features: ["Oz_alpha", "theta/beta"],
    color: "#93e9d5",
    gain: 0.21,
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
    filter: [0.006, 0.045],
    artifacts: [
      { at: 1.6, label: "blink" },
      { at: 4.7, label: "blink" },
      { at: 7.8, label: "blink" },
    ],
  },
  {
    name: "ECG → HRV",
    short: "HRV",
    source: "Heartbeat timing",
    features: ["lf_rel", "LF/HF, NNI"],
    color: "#f2a08f",
    gain: 0.34,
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
    filter: [0.007, 0.3],
    artifacts: [
      { at: 4.55, label: "baseline drift" },
      { at: 8.6, label: "muscle noise" },
    ],
  },
  {
    name: "RES → RRV",
    short: "RES",
    source: "Breath timing",
    features: ["RRV_MedianBB", "RRV_LFn, ApEn"],
    color: "#8fbdf0",
    gain: 0.26,
    clean: [
      { hz: BREATH_HZ, amp: 0.8 },
      { hz: BREATH_HZ * 2, amp: 0.1 },
    ],
    noise: [
      { hz: 0.05, amp: 0.4 },
      { hz: 1.16, amp: 0.12 },
      { hz: 6.3, amp: 0.1 },
      { every: 40, at: 5.9, width: 0.12, amp: 1.2 },
    ],
    filter: [0.3, 2.4],
    artifacts: [{ at: 5.9, label: "movement" }],
  },
  {
    name: "GSR",
    short: "GSR",
    source: "Skin conductance",
    features: ["mini_scr", "avg_filter"],
    color: "#f5c484",
    gain: 0.34,
    clean: [
      { every: 40, at: 3.1, width: 0.6, amp: 0.8 },
      { every: 40, at: 4.2, width: 1.1, amp: 0.45 },
      { every: 40, at: 8, width: 0.5, amp: 0.35 },
    ],
    noise: [
      { hz: 0.03, amp: 0.4 },
      { hz: 3.1, amp: 0.08 },
      { hz: 5.3, amp: 0.07 },
      { every: 40, at: 6.4, width: 0.05, amp: 1.1 },
    ],
    filter: [0.2, 7],
    artifacts: [{ at: 6.4, label: "sensor bump" }],
  },
];

const [EEG, HRV, RES, GSR] = SIGNALS;

const trace = (length: number, at: (index: number) => number) => Float32Array.from({ length }, (_, i) => at(i));

/** The heart speeds up on each breath in, so ECG time runs slightly unevenly. */
const beatClock = (t: number) => t + 0.07 * Math.sin(2 * Math.PI * BREATH_HZ * t);

const LANES = SIGNALS.map((signal) => {
  const clock = signal === HRV ? beatClock : (t: number) => t;
  const at = (i: number) => (i / (SAMPLES - 1)) * CLOCK;
  return {
    signal,
    raw: trace(SAMPLES, (i) => sample(signal.clean, clock(at(i))) + sample(signal.noise, at(i))),
    clean: trace(
      SAMPLES,
      (i) =>
        filtered(signal.clean, clock(at(i)), signal.filter) +
        filtered(signal.noise, at(i), signal.filter),
    ),
  };
});

/* The same second of EEG and ECG through three filter settings. */
const TRIALS = [
  { signal: HRV, keeps: "R-peak", from: 1.72, seconds: 1, low: -0.75, high: 1.65, peak: 0.4, rest: 0.8 },
  { signal: EEG, keeps: "Alpha wave", from: 1.12, seconds: 1, low: -1.2, high: 2.7, peak: 0, rest: 0.05 },
];

const SETTINGS = [
  { name: "Too gentle", verdict: "Noise is still in there", filters: [[0.0025, 0.6], [0.003, 0.2]], color: BAD },
  { name: "Balanced", verdict: "Noise down, shape intact", filters: [HRV.filter, EEG.filter], color: GOOD },
  { name: "Too strong", verdict: "Smooth, but the peaks went too", filters: [[0.045, 0.3], [0.028, 0.045]], color: BAD },
] satisfies { name: string; verdict: string; filters: [Filter, Filter]; color: string }[];

const TRIAL_SAMPLES = 420;
const PANELS = SETTINGS.map((setting) => ({
  ...setting,
  rows: TRIALS.map((trial, row) => {
    const { clean, noise } = trial.signal;
    const filter = setting.filters[row];
    const at = (i: number) => trial.from + (i / (TRIAL_SAMPLES - 1)) * trial.seconds;
    const height = (f: Filter) => filtered(clean, trial.peak, f) - filtered(clean, trial.rest, f);
    return {
      truth: trace(TRIAL_SAMPLES, (i) => sample(clean, at(i))),
      output: trace(TRIAL_SAMPLES, (i) => filtered(clean, at(i), filter) + filtered(noise, at(i), filter)),
      kept: Math.round((height(filter) / height([0, 0])) * 100),
    };
  }),
}));

/** Draws samples `from`..`to` (0..1) of `data` across a strip `w` wide. */
function plot(
  ctx: Ctx,
  data: Float32Array,
  x: number,
  w: number,
  mid: number,
  scale: number,
  from: number,
  to: number,
  color: string,
  width: number,
) {
  const last = data.length - 1;
  const first = Math.floor(from * last);
  const end = Math.floor(to * last);
  if (end <= first) return;
  ctx.beginPath();
  for (let i = first; i <= end; i++) ctx.lineTo(x + (i / last) * w, mid - data[i] * scale);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineJoin = "round";
  ctx.stroke();
}

function heading(ctx: Ctx, value: string, x: number, y: number) {
  text(ctx, value, x, y, { color: GOOD, size: 12 });
}

/* Steps 1 and 2: recording, then one pass of the filter ----------------------- */

const SWEEP_FROM = 6;
const SWEEP_TO = 8.6;

function drawRecording(ctx: Ctx, { w, h, t, pointer }: Scene, c: BioStoryCopy["canvas"], isZh: boolean) {
  const compact = w < 640;
  const pad = compact ? 14 : 24;
  const top = 44;
  const laneH = (h - top - 12) / LANES.length;
  const traceX = compact ? pad : pad + 172;
  const traceW = w - pad - traceX;
  const head = span(t, 0.3, 4);
  const hovering = t >= SWEEP_FROM && pointer !== null && pointer.x > traceX;
  const sweep = hovering
    ? clamp01((pointer.x - traceX) / traceW)
    : ramp(t, SWEEP_FROM + 0.2, SWEEP_TO);

  heading(ctx, t < SWEEP_FROM ? (isZh ? "原始紀錄" : "Raw recording") : isZh ? "濾波掃過" : "Filter pass", pad, 26);
  fade(ctx, ramp(t, SWEEP_FROM, SWEEP_FROM + 0.4), () =>
    text(ctx, compact ? c.cleanLeftShort : c.cleanLeftLong, traceX + (compact ? 92 : 0), 26, {
      color: CREAM,
      size: 11,
    }),
  );

  const artifactMap: Record<string, string> = {
    blink: c.artifacts.blink,
    "baseline drift": c.artifacts.baselineDrift,
    "muscle noise": c.artifacts.muscleNoise,
    movement: c.artifacts.movement,
    "sensor bump": c.artifacts.sensorBump,
  };

  LANES.forEach(({ signal, raw, clean }, i) => {
    const y = top + i * laneH;
    const mid = y + laneH * 0.65;
    const scale = laneH * signal.gain * (compact ? 0.86 : 1);
    line(ctx, pad, y, w - pad, y, RULE);
    fade(ctx, ramp(t, i * 0.18, 0.5 + i * 0.18), () => {
      text(ctx, signal.name, pad, y + (compact ? 17 : 34), {
        color: signal.color,
        size: compact ? 13 : 17,
        font: SANS,
        weight: 600,
      });
      text(ctx, c.sources[i], compact ? pad + 82 : pad, y + (compact ? 17 : 53), {
        color: DIM,
        size: compact ? 11 : 12.5,
        font: SANS,
      });
    });
    // A lane yields its features once it is clean.
    fade(ctx, ramp(sweep, 0.72, 0.95), () => {
      if (compact) {
        text(ctx, signal.features[0], w - pad, y + 17, { color: CREAM, size: 10.5, align: "right" });
      } else {
        text(ctx, signal.features.join(", "), pad, y + 74, { color: CREAM, size: 10.5 });
      }
    });

    ctx.save();
    ctx.beginPath();
    ctx.rect(traceX, y + 2, traceW, laneH - 4);
    ctx.clip();
    plot(ctx, raw, traceX, traceW, mid, scale, 0, Math.min(head, sweep), "rgba(157, 177, 183, 0.24)", 1);
    plot(ctx, raw, traceX, traceW, mid, scale, sweep, head, "#c9bdb0", 1.1);
    plot(ctx, clean, traceX, traceW, mid, scale, 0, sweep, signal.color, compact ? 1.5 : 1.9);
    ctx.restore();

    if (head > 0 && head < 1) {
      dot(ctx, traceX + head * traceW, mid - raw[Math.floor(head * (SAMPLES - 1))] * scale, 3.2, CREAM);
    }
    for (const { at, label } of signal.artifacts) {
      const displayLabel = artifactMap[label] ?? label;
      const u = at / CLOCK;
      const x = traceX + u * traceW;
      const labelY = compact ? y + laneH - 7 : y + 16;
      fade(ctx, ramp(head, u, u + 0.06) * (1 - ramp(sweep, u - 0.05, u + 0.02)), () => {
        const half = displayLabel.length * (compact ? (isZh ? 5.2 : 3.1) : isZh ? 6.2 : 3.6) + 5;
        box(ctx, x - half, labelY - 11, half * 2, 15, { fill: STAGE });
        text(ctx, displayLabel, x, labelY, { color: BAD, size: compact ? 10 : 11.5, align: "center" });
      });
    }
  });

  if (sweep > 0 && sweep < 1) {
    const x = traceX + sweep * traceW;
    const glow = ctx.createLinearGradient(x - 46, 0, x, 0);
    glow.addColorStop(0, "rgba(147, 233, 213, 0)");
    glow.addColorStop(1, "rgba(147, 233, 213, 0.2)");
    ctx.fillStyle = glow;
    ctx.fillRect(Math.max(traceX, x - 46), top, Math.min(46, x - traceX), h - top - 12);
    line(ctx, x, top, x, h - 12, GOOD, 1.6);
  }
}

/* Step 2: three filter settings, side by side --------------------------------- */

// The two bad settings land first, so the kept one reads as the answer.
const PANEL_STARTS = [9.3, 11.3, 10.2];

function drawFilterChoice(ctx: Ctx, { w, h, t }: Scene, c: BioStoryCopy["canvas"], isZh: boolean) {
  const compact = w < 640;
  const pad = compact ? 12 : 24;
  const gap = compact ? 8 : 20;
  const colW = (w - pad * 2 - gap * 2) / 3;
  const top = 46;
  const footer = compact ? 52 : 38;
  const rowH = (h - top - 34 - footer - 10) / TRIALS.length;

  heading(
    ctx,
    compact
      ? isZh ? "同一段訊號，三種濾波" : "One signal, three filters"
      : isZh ? "同一秒訊號通過三種濾波強度" : "The same second of signal through three filters",
    pad,
    26,
  );
  if (!compact) {
    text(ctx, c.thinTrue, pad + (isZh ? 250 : 372), 26, { color: DIM, size: 11 });
  }

  PANELS.forEach((panel, i) => {
    const start = PANEL_STARTS[i];
    const x = pad + i * (colW + gap);
    const chosen = panel.color === GOOD;
    const verdict = ramp(t, start + 0.9, start + 1.3);
    const localizedPanel = c.panels[i];
    fade(ctx, ramp(t, start, start + 0.4), () => {
      box(ctx, x, top, colW, h - top - 10, {
        fill: chosen ? "rgba(147, 233, 213, 0.06)" : "rgba(255, 255, 255, 0.02)",
        stroke: chosen ? GOOD : "rgba(157, 177, 183, 0.32)",
        width: chosen ? 1.6 : 1,
      });
      text(ctx, localizedPanel.name, x + (compact ? 8 : 14), top + 23, {
        color: CREAM,
        size: compact ? 12 : 16,
        font: SANS,
        weight: 600,
      });

      panel.rows.forEach((row, r) => {
        const trial = TRIALS[r];
        const y = top + 34 + r * rowH;
        const plotTop = y + (compact ? 38 : 26);
        const plotH = rowH - (compact ? 46 : 34);
        const scale = plotH / (trial.high - trial.low);
        const mid = plotTop + trial.high * scale;
        line(ctx, x, y, x + colW, y, RULE);
        const label = { color: trial.signal.color, size: compact ? 10 : 11.5 };
        const lx = x + (compact ? 8 : 14);
        text(ctx, c.keeps[r], lx, y + 17, label);
        fade(ctx, verdict, () => {
          const kept = { color: row.kept < 50 ? BAD : CREAM, size: label.size };
          if (compact) text(ctx, c.keptShort.replace("{n}", String(row.kept)), lx, y + 31, kept);
          else text(ctx, c.keptLong.replace("{n}", String(row.kept)), x + colW - 14, y + 17, { ...kept, align: "right" });
        });
        const u = span(t, start + 0.2, start + 1.1);
        plot(ctx, row.truth, x + 6, colW - 12, mid, scale, 0, 1, "rgba(247, 237, 224, 0.42)", 1);
        plot(ctx, row.output, x + 6, colW - 12, mid, scale, 0, u, trial.signal.color, compact ? 1.6 : 2.2);
      });

      fade(ctx, verdict, () =>
        paragraph(ctx, localizedPanel.verdict, x + (compact ? 8 : 14), h - footer + (compact ? 6 : 12), colW - 14, 14, {
          color: panel.color,
          size: compact ? 11 : 14,
          font: SANS,
          weight: 600,
        }),
      );
    });
  });
}

/* Step 3: feature selection and leave-one-out ---------------------------------- */

const GATES = [
  { long: "T-test", short: "T-test" },
  { long: "Effect size", short: "Effect" },
  { long: "CatBoost", short: "CatB." },
];
const FEATURES = SIGNALS.flatMap((signal) =>
  signal.features.map((name) => ({ name: name.split(",")[0], color: signal.color })),
);
const CANDIDATES = 5;

/** Per feature row, one candidate passes all gates; `gate` is where the others stop. */
const TOKENS = FEATURES.flatMap((_, row) => {
  const winner = Math.floor(hash(row + 3) * CANDIDATES);
  const queue = [0, 0, 0];
  return Array.from({ length: CANDIDATES }, (_, column) => {
    const gate = column === winner ? GATES.length : Math.floor(hash(row * 5 + column + 40) * GATES.length);
    return { row, column, gate, slot: gate < GATES.length ? queue[gate]++ : 0 };
  });
});

const ROUNDS = 10;
const CLASSIFIERS = ["DT", "RF", "SVM", "KNN", "GB", "MLP"];
const roundStart = (round: number) => 17 + round * 0.28;

function drawValidation(ctx: Ctx, { w, h, t, pointer }: Scene, c: BioStoryCopy["canvas"], isZh: boolean) {
  const compact = w < 640;
  const pad = compact ? 14 : 24;
  const funnel = compact
    ? { x: pad, y: 64, w: w - pad * 2, h: 168 }
    : { x: pad, y: 88, w: w * 0.5 - pad - 20, h: h - 88 - 96 };
  const grid = compact
    ? { x: pad, y: 286, w: w - pad * 2, h: 166 }
    : { x: w * 0.5 + 24, y: 88, w: w * 0.5 - 24 - pad, h: h - 88 - 96 };

  // Features moving through the three checks.
  const token = compact ? 7 : 10;
  const step = token + (compact ? 3 : 5);
  const rowH = funnel.h / FEATURES.length;
  const startW = CANDIDATES * step;
  const nameX = funnel.x + funnel.w - (compact ? 88 : 112);
  const gateX = (gate: number) =>
    funnel.x + startW + ((nameX - (compact ? 22 : 38) - funnel.x - startW) * (gate + 1)) / GATES.length;

  heading(
    ctx,
    compact
      ? isZh ? "篩選特徵" : "Pick the features"
      : isZh ? "挑出值得保留的特徵" : "Pick features worth keeping",
    funnel.x,
    26,
  );
  if (!compact) text(ctx, c.candidates, funnel.x, funnel.y - 12, { color: DIM, size: 12 });
  const gateLabels = [
    { long: "T-test", short: "T-test" },
    { long: c.effectLong, short: c.effectShort },
    { long: "CatBoost", short: "CatB." },
  ];
  gateLabels.forEach((gate, g) => {
    const x = gateX(g);
    fade(ctx, ramp(t, 14.1 + g * 0.15, 14.5 + g * 0.15), () => {
      text(ctx, compact ? gate.short : gate.long, x, funnel.y - 12, {
        color: CREAM,
        size: compact ? 10 : 12,
        align: "center",
      });
      line(ctx, x, funnel.y - 4, x, funnel.y + funnel.h, DIM, 1.2, [4, 4]);
    });
  });
  for (const { row, column, gate, slot } of TOKENS) {
    const start = 14.4 + column * 0.06 + hash(row * 7 + column) * 0.3;
    const u = ramp(t, start, start + 0.65 * (gate + 1));
    const from = funnel.x + column * step;
    const kept = gate === GATES.length;
    const to = kept ? nameX - 10 - token : gateX(gate) - 5 - token - slot * (token + 2);
    const x = lerp(from, to, u);
    const y = funnel.y + (row + 0.5) * rowH - token / 2;
    const { color } = FEATURES[row];
    fade(ctx, 0.2 * u, () => box(ctx, from, y, token, token, { fill: color }));
    fade(ctx, ramp(t, 14, 14.4) * (kept ? 1 : 1 - 0.5 * ramp(u, 0.9, 1)), () =>
      box(ctx, x, y, token, token, kept || u < 1 ? { fill: color } : { stroke: color }),
    );
  }
  FEATURES.forEach((feature, row) =>
    fade(ctx, ramp(t, 16.6, 17.1), () =>
      text(ctx, feature.name, nameX, funnel.y + (row + 0.5) * rowH + 4, {
        color: feature.color,
        size: compact ? 11 : 13,
      }),
    ),
  );

  // Leave-one-out rounds: each row is one round, each column one recording.
  const modelW = compact ? 104 : 142;
  const cell = Math.min(grid.h / ROUNDS, (grid.w - modelW) / ROUNDS);
  const size = cell * ROUNDS;
  const finished = roundStart(ROUNDS - 1);
  const shown = ramp(t, 16.4, 17);
  const current = Math.min(ROUNDS - 1, Math.floor((t - roundStart(0)) / 0.28));
  const hovered =
    pointer && pointer.x > grid.x && pointer.x < grid.x + size
      ? Math.floor((pointer.y - grid.y) / cell)
      : -1;
  const active = hovered >= 0 && hovered <= current ? hovered : current;

  fade(ctx, shown, () => {
    heading(ctx, isZh ? "每回合留一法驗證（LOOCV）" : "Leave one out, every round", grid.x, compact ? 262 : 26);
    text(ctx, compact ? c.loocvShort : c.loocvLong, grid.x, grid.y - 10, {
      color: DIM,
      size: compact ? 10 : 11,
    });
  });
  for (let round = 0; round < ROUNDS; round++) {
    fade(ctx, ramp(t, roundStart(round), roundStart(round) + 0.25) * (round === active ? 1 : 0.62), () => {
      for (let column = 0; column < ROUNDS; column++) {
        const x = grid.x + column * cell;
        const y = grid.y + round * cell;
        box(ctx, x + 1.5, y + 1.5, cell - 3, cell - 3, {
          fill: column === round ? "#f5c484" : "rgba(143, 189, 240, 0.3)",
        });
      }
    });
  }
  if (active >= 0) {
    const y = grid.y + active * cell;
    box(ctx, grid.x - 1, y, size + 2, cell, { stroke: CREAM, width: 1.2 });
    const legendY = grid.y + size + (compact ? 17 : 22);
    const style = { size: compact ? 11 : 13, font: SANS };
    box(ctx, grid.x + 1, legendY - 9, 9, 9, { fill: "rgba(143, 189, 240, 0.45)" });
    text(ctx, c.roundTrain.replace("{n}", String(active + 1)), grid.x + 16, legendY, { ...style, color: CREAM });
    const testX = grid.x + (compact ? 112 : 132);
    box(ctx, testX, legendY - 9, 9, 9, { fill: "#f5c484" });
    text(ctx, c.testLeftOut, testX + 15, legendY, { ...style, color: CREAM });
  }

  // Six classifiers, each trying a small grid of settings on those rounds.
  const modelX = grid.x + size + (compact ? 18 : 34);
  const modelH = size / CLASSIFIERS.length;
  const mini = Math.min(6.5, modelH / 4.4);
  fade(ctx, shown, () => {
    text(ctx, c.gridSearch, modelX, grid.y - 10, { color: DIM, size: compact ? 10 : 11 });
  });
  CLASSIFIERS.forEach((name, i) => {
    const y = grid.y + (i + 0.5) * modelH;
    fade(ctx, ramp(t, 17 + i * 0.1, 17.4 + i * 0.1), () => {
      text(ctx, name, modelX, y + 5, { color: CREAM, size: compact ? 12 : 15, font: SANS, weight: 600 });
      const settled = t > finished + 0.4;
      const lit = Math.floor((settled ? hash(i + 60) : hash(Math.floor(t * 7) + i * 13)) * 9);
      for (let k = 0; k < 9; k++) {
        const x = modelX + (compact ? 40 : 54) + (k % 3) * (mini + 2);
        const cy = y - mini * 1.5 - 2 + Math.floor(k / 3) * (mini + 2);
        box(ctx, x, cy, mini, mini, { fill: k === lit ? GOOD : "rgba(157, 177, 183, 0.25)" });
      }
    });
  });

  fade(ctx, ramp(t, finished + 0.6, finished + 1.2), () =>
    paragraph(ctx, c.thesisBeat, pad, compact ? h - 40 : h - 20, w - pad * 2, 22, {
      color: CREAM,
      size: compact ? 16 : 20,
      font: SERIF,
    }),
  );
}

/* Step 4: one prediction, taken apart ------------------------------------------ */

const BASE = 0.4;
const PUSHES = [
  { signal: HRV, second: null, feature: "lf_rel", value: 0.14, note: "Heart rhythm pushed the score up the most." },
  { signal: EEG, second: null, feature: "Oz_alpha", value: 0.11, note: "Alpha waves at the back of the head pushed it up." },
  { signal: GSR, second: null, feature: "mini_scr", value: -0.07, note: "Small skin responses pushed it back down." },
  { signal: RES, second: null, feature: "RRV_MedianBB", value: 0.05, note: "Breath spacing alone added a little." },
  { signal: HRV, second: RES, feature: "working as a pair", value: 0.09, note: "Breathing and heart rhythm added this only together." },
];
const PREDICTION = PUSHES.reduce((sum, push) => sum + push.value, BASE);
const SCORE_MIN = 0.32;
const SCORE_MAX = 0.8;
const pushStart = (index: number) => 22.9 + index * 0.85;
const signed = (value: number) => `${value < 0 ? "−" : "+"}${Math.abs(value).toFixed(2)}`;

function arrow(ctx: Ctx, from: number, to: number, y: number, h: number, fill: string | CanvasGradient) {
  const tip = Math.sign(to - from) * Math.min(8, Math.abs(to - from));
  ctx.beginPath();
  ctx.moveTo(from, y);
  ctx.lineTo(to - tip, y);
  ctx.lineTo(to, y + h / 2);
  ctx.lineTo(to - tip, y + h);
  ctx.lineTo(from, y + h);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

/** Breathing above, heartbeats below: beats bunch up on each breath in. */
function drawCoupling(ctx: Ctx, x: number, y: number, w: number, h: number, t: number) {
  const breath = 0.23;
  const angle = (px: number) => 2 * Math.PI * breath * (t * 0.8 + (px / w) * 11);
  const breathY = y + h * 0.27;
  const amp = h * 0.17;
  const beatY = y + h * 0.92;
  // Shade each breath in.
  ctx.fillStyle = "rgba(143, 189, 240, 0.13)";
  for (let px = 0; px < w; px += 2) {
    if (Math.cos(angle(px)) > 0) ctx.fillRect(x + px, y, Math.min(2, w - px), h);
  }
  ctx.beginPath();
  for (let px = 0; px <= w; px += 2) ctx.lineTo(x + px, breathY - Math.sin(angle(px)) * amp);
  ctx.strokeStyle = RES.color;
  ctx.lineWidth = 2.4;
  ctx.stroke();

  const beats = (px: number) => {
    const a = angle(px);
    return Math.floor((a + 0.55 * Math.sin(a)) / (2 * Math.PI * breath) / 0.62);
  };
  line(ctx, x, beatY, x + w, beatY, "rgba(242, 160, 143, 0.5)");
  let count = beats(0);
  for (let px = 1; px <= w; px++) {
    const next = beats(px);
    if (next !== count) line(ctx, x + px, beatY, x + px, beatY - h * 0.27, HRV.color, 2.2);
    count = next;
  }
}

function drawExplanation(ctx: Ctx, { w, h, t, pointer }: Scene, c: BioStoryCopy["canvas"], isZh: boolean) {
  const compact = w < 640;
  const pad = compact ? 14 : 24;
  const top = 44;
  const rowH = compact ? 40 : (h - top - 62) / (PUSHES.length + 2);
  const boardW = compact ? w - pad * 2 : w * 0.6 - pad;
  const plotX = pad + (compact ? 104 : 150);
  const plotW = pad + boardW - plotX - (compact ? 40 : 52);
  const scoreX = (score: number) => plotX + ((score - SCORE_MIN) / (SCORE_MAX - SCORE_MIN)) * plotW;
  const barH = rowH * 0.5;

  heading(ctx, isZh ? "拆解單筆預測（SHAP）" : "One prediction, explained", pad, 26);

  const row = pointer && pointer.x < pad + boardW ? Math.floor((pointer.y - top) / rowH) - 1 : -1;
  const hovered = row >= 0 && row < PUSHES.length && t > pushStart(row) + 0.6 ? row : -1;

  const totalRow = (index: number, label: string, value: number, u: number) => {
    const y = top + index * rowH;
    fade(ctx, u, () => {
      text(ctx, label, pad, y + rowH / 2 + 5, { color: CREAM, size: compact ? 12 : 14, font: SANS, weight: 600 });
      line(ctx, scoreX(value), y + 4, scoreX(value), y + rowH - 4, CREAM, 2.4);
      text(ctx, value.toFixed(2), scoreX(value) + 9, y + rowH / 2 + 5, { color: CREAM, size: compact ? 13 : 17 });
    });
  };
  totalRow(0, isZh ? c.baseValue : compact ? "Average" : "Average score", BASE, ramp(t, 22.3, 22.8));

  let score = BASE;
  PUSHES.forEach((push, i) => {
    const from = score;
    score += push.value;
    const start = pushStart(i);
    const u = ramp(t, start, start + 0.6);
    const y = top + (i + 1) * rowH;
    const barY = y + (rowH - barH) / 2;
    fade(ctx, clamp01(u * 3), () => {
      if (i === hovered) box(ctx, pad - 8, y, boardW + 8, rowH, { fill: "rgba(247, 237, 224, 0.07)" });
      line(ctx, scoreX(from), y - (rowH - barH) / 2, scoreX(from), barY, DIM);
      let fill: string | CanvasGradient = push.signal.color;
      if (push.second) {
        fill = ctx.createLinearGradient(0, barY, 0, barY + barH);
        fill.addColorStop(0.5, push.second.color);
        fill.addColorStop(0.5, push.signal.color);
      }
      const name = push.second ? `${push.second.short} × ${push.signal.short}` : push.signal.short;
      const nameSize = compact ? 12 : 14;
      text(ctx, name, pad, y + rowH / 2 - 1, { color: push.signal.color, size: nameSize, font: SANS, weight: 600 });
      text(ctx, push.second ? c.workingPair : push.feature, pad, y + rowH / 2 + 14, { color: DIM, size: compact ? 10 : 11.5 });
      arrow(ctx, scoreX(from), scoreX(lerp(from, score, u)), barY, barH, fill);
      text(ctx, signed(push.value), scoreX(Math.max(from, score)) + 8, y + rowH / 2 + 5, {
        color: CREAM,
        size: compact ? 11.5 : 14,
      });
    });
  });
  const done = pushStart(PUSHES.length);
  totalRow(PUSHES.length + 1, isZh ? c.prediction : compact ? "Prediction" : "This prediction", PREDICTION, ramp(t, done, done + 0.5));

  // The pair, seen in the signals themselves.
  const pairStart = pushStart(PUSHES.length - 1);
  const panel = compact
    ? { x: pad, y: top + rowH * 7 + 36, w: w - pad * 2, h: 82 }
    : { x: w * 0.66, y: 118, w: w * 0.34 - pad, h: 170 };
  fade(ctx, ramp(t, pairStart, pairStart + 0.7), () => {
    if (!compact) {
      link(
        ctx,
        { x: scoreX(PREDICTION) + 58, y: top + rowH * (PUSHES.length + 0.5) },
        { x: panel.x - 8, y: panel.y + panel.h / 2 },
        "rgba(247, 237, 224, 0.45)",
        1.2,
      );
      text(ctx, c.whyPair, panel.x, 72, { color: CREAM, size: 15, font: SANS, weight: 600 });
    }
    text(ctx, c.breathing, panel.x, panel.y - 10, { color: RES.color, size: 11.5 });
    text(ctx, c.shadedBreathIn, panel.x + panel.w, panel.y - 10, { color: DIM, size: 10.5, align: "right" });
    drawCoupling(ctx, panel.x, panel.y, panel.w, panel.h, t);
    text(ctx, c.heartbeats, panel.x, panel.y + panel.h + 18, { color: HRV.color, size: 11.5 });
    paragraph(
      ctx,
      compact ? c.rsaShort : c.rsaLong,
      compact ? panel.x + (isZh ? 46 : 84) : panel.x,
      panel.y + panel.h + (compact ? 18 : 44),
      compact ? panel.w - (isZh ? 46 : 84) : panel.w,
      19,
      { color: "#c3d0d4", size: compact ? 11 : 13.5, font: SANS, weight: 400 },
    );
  });

  const closing = { color: CREAM, size: compact ? 14 : 20, font: SERIF };
  if (hovered >= 0) {
    text(ctx, c.pushNotes[hovered], pad, h - 18, closing);
  } else {
    fade(ctx, ramp(t, done + 0.5, done + 1.1), () =>
      text(
        ctx,
        `${BASE.toFixed(2)} ${PUSHES.map(({ value }) => signed(value).replace(/^./, "$& ")).join(" ")} = ${PREDICTION.toFixed(2)}`,
        pad,
        h - 18,
        closing,
      ),
    );
  }
}

function drawStory(ctx: Ctx, scene: Scene, c: BioStoryCopy["canvas"], isZh: boolean) {
  const { t } = scene;
  fade(ctx, 1 - ramp(t, 8.9, 9.3), () => drawRecording(ctx, scene, c, isZh));
  fade(ctx, ramp(t, 9.1, 9.5) * (1 - ramp(t, 13.6, 14)), () => drawFilterChoice(ctx, scene, c, isZh));
  fade(ctx, ramp(t, 14, 14.4) * (1 - ramp(t, 21.6, 22)), () => drawValidation(ctx, scene, c, isZh));
  fade(ctx, ramp(t, 22, 22.4), () => drawExplanation(ctx, scene, c, isZh));
  const compact = scene.w < 640;
  text(ctx, compact ? c.syntheticShort : c.syntheticLong, scene.w - (compact ? 14 : 24), 26, {
    color: DIM,
    size: 11,
    align: "right",
  });
}

export default function BiomedicalStoryVisual() {
  const language = useLocaleStore((state) => state.language);
  const isZh = language === "zh";
  const copy = isZh ? part2Zh.bioStory : part2En.bioStory;

  const phases: StoryPhase[] = useMemo(
    () =>
      copy.phases.map((item, index) => ({
        label: item.label,
        caption: item.caption,
        start: PHASE_TIMINGS[index].start,
        still: PHASE_TIMINGS[index].still,
      })),
    [copy],
  );

  const draw = useMemo(
    () => (ctx: Ctx, scene: Scene) => drawStory(ctx, scene, copy.canvas, isZh),
    [copy.canvas, isZh],
  );

  return (
    <section id="bio-story" aria-labelledby="bio-story-title" className="mt-12 scroll-mt-24 border-t border-line">
      <div className="mx-auto w-full max-w-[1120px] px-5 py-12 sm:px-8 sm:py-14">
        <div className="max-w-[46rem]">
          <p className="eyebrow text-rust">{copy.eyebrow}</p>
          <h2 id="bio-story-title" className="serif-display mt-3 text-3xl text-ink sm:text-[2.35rem]">
            {copy.title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted sm:text-[0.95rem]">
            {copy.intro}
          </p>
        </div>
        <div className="mt-7">
          <StoryStage
            key={language}
            title={copy.stageTitle}
            description="Animated story in four steps, drawn with synthetic signals. First, EEG, ECG, respiration and skin conductance are recorded together, with blinks, drift, muscle noise and movement marked. Second, a filter line sweeps across and cleans them, then three filter strengths are compared: too gentle leaves noise, too strong flattens the R-peak and alpha wave, balanced keeps both. Third, features pass a T-test, an effect size check and CatBoost, and six classifiers are tested in leave-one-out rounds. Fourth, SHAP splits one example prediction into signed pushes from HRV, EEG, GSR and respiration, plus a joint push from respiration and HRV, because heartbeats speed up on each breath in."
            phases={phases}
            duration={32}
            draw={draw}
            tone="dark"
            canvasClassName="h-[570px] sm:h-[480px]"
          />
        </div>
        <p className="mt-3 text-xs leading-relaxed text-muted">
          {copy.disclaimer}
        </p>
      </div>
    </section>
  );
}
