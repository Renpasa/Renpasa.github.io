import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import {
  type Ctx,
  type Point,
  MONO,
  clamp01,
  dot,
  hash,
  lerp,
  line,
  link,
  span,
} from "../lib/canvasKit";
import { useCanvasLoop } from "../lib/useCanvasLoop";
import { useLocaleStore } from "../store/useLocaleStore";

/*
 * One noisy stream enters from the left and settles into four scores that share a
 * clock: market bars, cited transcript tokens, gated agent lanes and body signals.
 * The focus lens finishes the job wherever it rests: full ink, colour, annotations.
 */

const INK = "27, 28, 26";
const RAW = "98, 94, 88";
const RUST = "150, 69, 45";
const PASS = "47, 107, 82";
const PAPER = "#fbf9f6";
const rgba = (rgb: string, alpha: number) => `rgba(${rgb}, ${alpha})`;

/** Pixels per second that every band scrolls to the left. */
const DRIFT = 13;
/** Opening time: puts a breakout next to the resting focus in the first (and static) frame. */
const START = 20;

/** Corner around the pause button that the focus does not follow the pointer into. */
const PAUSE_ZONE = { x: 190, y: 120 };

const smooth = (u: number) => u * u * (3 - 2 * u);
const mod = (a: number, n: number) => ((a % n) + n) % n;
const bump = (x: number, center: number, width: number) =>
  Math.exp(-(((x - center) / width) ** 2));

const NOISE = Float32Array.from({ length: 1024 }, (_, i) => hash(i) * 2 - 1);

function valueNoise(u: number) {
  const i = Math.floor(u);
  return lerp(NOISE[i & 1023], NOISE[(i + 1) & 1023], smooth(u - i));
}

interface Band {
  top: number;
  height: number;
}

interface Field {
  ctx: Ctx;
  w: number;
  t: number;
  /** Distance the shared clock has scrolled; world x = screen x + scroll. */
  scroll: number;
  compact: boolean;
  /** Right edge of the hero copy; loose words stay quiet left of it. */
  copyRight: number;
  focus: Point;
  /** 1 at the focus, falling smoothly to 0. */
  lens: (x: number, y: number) => number;
  /** How far the material at a point has settled from noise into structure. */
  form: (x: number, y: number) => number;
  /** Horizontal stroke colour that strengthens as the stream settles. */
  settle: (rgb: string, from: number, to: number) => CanvasGradient;
  /** Horizontal stroke colour that is only visible around the focus. */
  reveal: (rgb: string, alpha: number) => CanvasGradient;
}

function createField(ctx: Ctx, w: number, h: number, t: number, focus: Point): Field {
  const compact = w < 900;
  // The stream settles around the right edge of the hero copy.
  const copyRight = compact ? w * 0.9 : Math.max(32, w / 2 - 528) + 672;
  const from = compact ? w * 0.1 : copyRight - 150;
  const to = compact ? w * 0.75 : copyRight + 170;
  const rx = Math.min(300, Math.max(130, w * 0.2));
  const ry = Math.max(150, h * 0.36);

  const lens = (x: number, y: number) => {
    const d = ((x - focus.x) / rx) ** 2 + ((y - focus.y) / ry) ** 2;
    return d > 5 ? 0 : smooth(clamp01(1.45 * Math.exp(-d) - 0.01));
  };

  return {
    ctx,
    w,
    t,
    scroll: t * DRIFT,
    compact,
    copyRight,
    focus,
    lens,
    form: (x, y) => {
      const edge = x + 46 * Math.sin(y / 85 + t * 0.3);
      return 1 - (1 - smooth(span(edge, from, to))) * (1 - lens(x, y));
    },
    settle: (rgb, a, b) => {
      const gradient = ctx.createLinearGradient(from, 0, to, 0);
      gradient.addColorStop(0, rgba(RAW, a));
      gradient.addColorStop(1, rgba(rgb, b));
      return gradient;
    },
    reveal: (rgb, alpha) => {
      const reach = rx * 1.4;
      const gradient = ctx.createLinearGradient(focus.x - reach, 0, focus.x + reach, 0);
      gradient.addColorStop(0, rgba(rgb, 0));
      gradient.addColorStop(0.32, rgba(rgb, alpha));
      gradient.addColorStop(0.68, rgba(rgb, alpha));
      gradient.addColorStop(1, rgba(rgb, 0));
      return gradient;
    },
  };
}

/** Strokes y(x) on a grid that travels with the scroll, so peaks never shimmer. */
function trace({ ctx, w, scroll }: Field, step: number, y: (x: number) => number) {
  ctx.beginPath();
  for (let x = -mod(scroll, step); x <= w + step; x += step) ctx.lineTo(x, y(x));
  ctx.stroke();
}

function label(ctx: Ctx, value: string, x: number, y: number, color: string, size = 10) {
  ctx.font = `500 ${size}px ${MONO}`;
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = color;
  ctx.fillText(value, x, y);
}

const CHAR_WIDTH_CACHE = new Map<number, number>();
function monoCharWidth(ctx: Ctx, size: number) {
  let w = CHAR_WIDTH_CACHE.get(size);
  if (w === undefined) {
    ctx.font = `500 ${size}px ${MONO}`;
    w = ctx.measureText("0").width;
    CHAR_WIDTH_CACHE.set(size, w);
  }
  return w;
}

/* ---------- Market: loose prints -> bars, one failed attempt, one breakout ---------- */

const CYCLE = 36;
const PIVOT = 0.6;
const PIVOT_FROM = 9;
const ATTEMPT = 18;
const BREAKOUT = 27;
/** Close level at chosen bars of the repeating cycle. */
const PATH: [number, number][] = [
  [0, 0.86], [4, 0.66], [8, 0.36], [11, 0.54], [14, 0.32], [17, 0.52], [18, 0.54],
  [21, 0.26], [24, 0.42], [26, 0.55], [27, 0.73], [30, 0.82], [33, 0.96], [36, 0.86],
];

function closeAt(bar: number) {
  const k = mod(bar, CYCLE);
  const next = PATH.findIndex(([at]) => at > k);
  const [a, from] = PATH[next - 1];
  const [b, to] = PATH[next];
  const value = lerp(from, to, (k - a) / (b - a)) + (hash(bar + 40) - 0.5) * 0.11;
  if (k === BREAKOUT) return 0.75;
  return k >= PIVOT_FROM && k < BREAKOUT ? Math.min(value, PIVOT - 0.03) : value;
}

function drawMarket(field: Field, band: Band) {
  const { ctx, w, t, scroll, compact, lens, form } = field;
  const pitch = compact ? 11 : 14;
  const bodyW = pitch * 0.58;
  const bottom = band.top + band.height;
  const mid = band.top + band.height / 2;
  const yOf = (level: number) => bottom - level * band.height;
  const xOf = (bar: number) => bar * pitch - scroll;
  const first = Math.floor(scroll / pitch) - 3;
  const last = Math.ceil((scroll + w) / pitch) + 3;

  // Pivot levels, drawn only as far as the bars around them have settled.
  for (let c = Math.floor(first / CYCLE); c * CYCLE <= last; c++) {
    const start = c * CYCLE;
    const y = yOf(PIVOT);
    const x1 = xOf(start + PIVOT_FROM);
    const x2 = xOf(start + CYCLE - 2);
    ctx.beginPath();
    ctx.moveTo(x1, y);
    ctx.lineTo(x2, y);
    ctx.lineWidth = 1;
    ctx.strokeStyle = field.settle(RUST, 0, 0.5);
    ctx.setLineDash([5, 4]);
    ctx.stroke();
    ctx.setLineDash([]);

    const attemptX = xOf(start + ATTEMPT);
    const breakX = xOf(start + BREAKOUT);
    const seenPivot = lens(x1, y);
    const seenAttempt = lens(attemptX, y);
    const seenBreak = lens(breakX, y);
    const pivotA = 0.2 * form(x1, y) + 0.7 * seenPivot;
    if (pivotA > 0.03) label(ctx, "pivot", x1, y - 6, rgba(RUST, pivotA));
    if (seenAttempt > 0.03) label(ctx, "failed", attemptX - 18, yOf(0.8), rgba(RUST, 0.9 * seenAttempt));
    if (seenBreak > 0.03) label(ctx, "breakout", breakX - 58, yOf(0.84), rgba(PASS, 0.95 * seenBreak));
  }

  for (let i = first; i <= last; i++) {
    const x = xOf(i);
    const k = mod(i, CYCLE);
    const open = closeAt(i - 1);
    const close = closeAt(i);
    const attempt = k === ATTEMPT;
    const breakout = k === BREAKOUT;
    const inBase = k >= PIVOT_FROM && k < BREAKOUT && !attempt;
    const top = Math.max(open, close) + 0.015 + hash(i + 71) * 0.07;
    const high = attempt ? 0.74 : inBase ? Math.min(top, PIVOT - 0.005) : top;
    const low = Math.min(open, close) - 0.015 - hash(i + 93) * 0.07;
    const g = form(x, yOf(close));
    const seen = lens(x, yOf(close));

    // Raw prints, scattered in time and price, that collapse onto the bar's range.
    ctx.fillStyle = rgba(RAW, lerp(0.7, 0, g));
    if (g < 0.99) {
      for (let n = 0; n < 7; n++) {
        const seed = i * 7 + n;
        const looseX = x + (hash(seed) - 0.5) * pitch * 5 + Math.sin(t * 0.7 + seed) * 4;
        const looseY =
          mid + (hash(seed + 5000) - 0.5) * band.height * 1.25 + Math.cos(t * 0.6 + seed) * 6;
        const size = 1.2 + hash(seed + 9000) * 1.5;
        ctx.fillRect(
          lerp(looseX, x, g) - size / 2,
          lerp(looseY, yOf(lerp(low, high, n / 6)), g) - size / 2,
          size,
          size,
        );
      }
    }

    const slip = (1 - g) * (hash(i + 17) - 0.5) * band.height * 0.5;
    const tone = attempt ? RUST : breakout ? PASS : INK;
    const alpha = lerp(0.14, attempt || breakout ? 0.75 : 0.42, g) + seen * 0.4 * g;
    const color = rgba(tone, Math.min(1, alpha));
    line(ctx, x, yOf(high) + slip, x, yOf(low) + slip, color, 1);
    const bodyTop = yOf(Math.max(open, close)) + slip;
    const bodyH = Math.max(1.5, Math.abs(open - close) * band.height) * lerp(0.3, 1, g);
    // Rising bars stay open, falling bars are filled.
    ctx.fillStyle = close >= open && !breakout ? PAPER : color;
    ctx.fillRect(x - bodyW / 2, bodyTop, bodyW, bodyH);
    ctx.strokeStyle = color;
    ctx.strokeRect(x - bodyW / 2, bodyTop, bodyW, bodyH);
  }
}

/** Equity curve with its high-water mark; the gap between them is drawdown. */
function drawEquity(field: Field, band: Band) {
  const { ctx, w, t, scroll, compact, form, lens, focus } = field;
  const x0 = compact ? 0 : w * 0.36;
  const yAt = (x: number) => {
    const world = x + scroll;
    const g = form(x, band.top + band.height * 0.5);
    const climb = ((x - x0) / (w - x0)) * 0.72 + 0.12;
    const swing = valueNoise(world / 74) * 0.13 + valueNoise(world / 23 + 60) * 0.045;
    const rough = valueNoise(x / 6 + t * 1.1) * 0.35 * (1 - g);
    return band.top + band.height * (1 - climb - swing - rough);
  };

  const step = 4;
  const start = x0 - mod(scroll, step);
  const curve: Point[] = [];
  for (let x = start; x <= w + step; x += step) curve.push({ x, y: yAt(x) });

  let peak = Infinity;
  ctx.beginPath();
  for (const { x, y } of curve) {
    peak = Math.min(peak, y);
    ctx.lineTo(x, peak);
  }
  for (let i = curve.length - 1; i >= 0; i--) ctx.lineTo(curve[i].x, curve[i].y);
  ctx.closePath();
  ctx.fillStyle = field.settle(PASS, 0, 0.13);
  ctx.fill();

  ctx.beginPath();
  for (const { x, y } of curve) ctx.lineTo(x, y);
  ctx.lineWidth = 1.3;
  ctx.strokeStyle = field.settle(PASS, 0.1, 0.6);
  ctx.stroke();
  ctx.globalAlpha *= lens(focus.x, yAt(focus.x));
  ctx.lineWidth = 2;
  ctx.strokeStyle = field.reveal(PASS, 0.95);
  ctx.stroke();
}

/* ---------- Media: tumbling speech -> aligned, cited tokens ---------- */

const ROWS = [
  "transcript 2330 pivot cited EPS digest TSMC regime verify yield",
  "2881 snapshot HRV yield SHAP cited 2330 diff EEG transcript cache",
].map((row) => row.split(" "));
/** Tokens that settle into an outlined entity chip. */
const ENTITIES = new Set(["2330", "2881", "TSMC"]);
const FILLERS = ["um", "so", "uh", "like", "...", "well", "and", "?"];

function drawTokens(field: Field, band: Band) {
  const { ctx, w, t, scroll, compact, copyRight, lens, form } = field;
  const quiet = (x: number) => lerp(0.14, 1, span(x, copyRight - 40, copyRight + 80));
  const size = compact ? 11 : 13;
  const gap = size * 2.3;
  const mid = band.top + band.height / 2;
  const charW = monoCharWidth(ctx, size);
  ctx.font = `500 ${size}px ${MONO}`;
  ctx.textBaseline = "middle";
  ctx.textAlign = "center";

  // Filler speech is discarded as the transcript is cleaned.
  const fillers = Math.round(w / 26);
  for (let i = 0; i < fillers; i++) {
    const x = mod(hash(i + 610) * (w + 80) - scroll * (0.7 + hash(i) * 0.8), w + 80) - 40;
    const y = mid + (hash(i + 640) - 0.5) * band.height * 1.7 + Math.sin(t * 0.5 + i) * 5;
    const alpha = 0.55 * (1 - form(x, y)) * quiet(x);
    if (alpha < 0.02) continue;
    ctx.fillStyle = rgba(RAW, alpha);
    ctx.fillText(FILLERS[i % FILLERS.length], x, y);
  }

  ROWS.forEach((words, r) => {
    const total = words.reduce((sum, word) => sum + word.length * charW + gap, 0);
    const rowY = mid + (r - 0.5) * size * 2.5;
    let cursor = r * 90 - mod(scroll, total) - total;
    for (let n = 0; cursor < w + 80; n++) {
      const word = words[n % words.length];
      const width = word.length * charW;
      const x = cursor + width / 2;
      cursor += width + gap;
      if (x < -80) continue;

      // Seeded by position in the row, so a token keeps its tumble as the row wraps.
      const seed = (n % words.length) + r * 40;
      const g = form(x, rowY);
      const seen = lens(x, rowY);
      const loose = 1 - g;
      const y =
        rowY + loose * ((hash(seed + 200) - 0.5) * band.height * 1.5 + Math.sin(t * 0.6 + seed) * 6);
      const entity = ENTITIES.has(word);
      const cited = word === "cited";
      const tone = entity ? RUST : cited ? PASS : INK;

      ctx.save();
      ctx.translate(x + loose * (hash(seed + 230) - 0.5) * 60, y);
      ctx.rotate(loose * ((hash(seed + 260) - 0.5) * 1.1 + Math.sin(t * 0.4 + seed) * 0.08));
      const zoom = lerp(0.8 + hash(seed + 290) * 0.8, 1, g);
      ctx.scale(zoom, zoom);
      ctx.fillStyle = rgba(g > 0.6 ? tone : RAW, (lerp(0.5, 0.62, g) + seen * 0.38) * quiet(x));
      ctx.fillText(word, 0, 0.5);

      const settled = span(g, 0.7, 1);
      if (settled > 0) {
        const frame = rgba(tone, settled * lerp(0.35, 0.85, seen) * quiet(x));
        const half = width / 2 + 5;
        if (entity) {
          ctx.strokeStyle = frame;
          ctx.lineWidth = 1;
          ctx.strokeRect(-half, -size * 0.85, half * 2, size * 1.7);
        } else {
          line(ctx, -width / 2, size * 0.8, width / 2, size * 0.8, frame, 1, cited ? undefined : [1, 3]);
          if (cited) dot(ctx, width / 2 + 5, -size * 0.45, 2, frame);
        }
      }
      ctx.restore();
    }
  });
}

/* ---------- Agents: tangled paths -> parallel lanes through gates ---------- */

const GATES = ["route", "diff", "verify", "gate", "snapshot", "cache"];

function drawLanes(field: Field, band: Band) {
  const { ctx, w, t, scroll, compact, focus, lens, form } = field;
  const lanes = compact ? 3 : 4;
  const gatePitch = compact ? 150 : 196;
  const laneGap = band.height / lanes;
  const mid = band.top + band.height / 2;
  const straight = (k: number) => band.top + laneGap * (k + 0.5);
  const laneY = (k: number, x: number) => {
    const world = x + scroll;
    const tangled =
      mid +
      valueNoise(world / 74 + k * 37.3 + t * 0.06) * band.height * 0.95 +
      valueNoise(world / 25 + k * 11.7) * band.height * 0.16;
    return lerp(tangled, straight(k), form(x, straight(k)));
  };

  for (let k = 0; k < lanes; k++) {
    ctx.lineWidth = 1;
    ctx.strokeStyle = field.settle(INK, 0.5, 0.34);
    trace(field, 10, (x) => laneY(k, x));
    const laneNear = lens(focus.x, straight(k));
    if (laneNear > 0.02) {
      ctx.save();
      ctx.globalAlpha *= laneNear;
      ctx.strokeStyle = field.reveal(INK, 0.5);
      trace(field, 10, (x) => laneY(k, x));
      ctx.restore();
    }
  }

  for (let j = Math.floor(scroll / gatePitch) - 1; j * gatePitch - scroll < w + 20; j++) {
    const x = j * gatePitch - scroll;
    const g = span(form(x, mid), 0.55, 1);
    const seen = lens(x, mid);
    if (g <= 0) continue;
    const blocked = hash(j + 7) < 0.75 ? Math.floor(hash(j + 31) * lanes) : -1;
    const top = band.top - 2;
    const foot = band.top + band.height + 2;
    line(ctx, x, top, x, foot, rgba(INK, g * lerp(0.35, 0.8, seen)));
    label(ctx, GATES[mod(j, GATES.length)], x + 5, top + 2, rgba(RAW, g * lerp(0.4, 1, seen)));

    for (let k = 0; k < lanes; k++) {
      const y = laneY(k, x);
      if (k === blocked) {
        // A failed check stops here and is routed onto a neighbouring lane.
        const color = rgba(RUST, g * lerp(0.6, 1, seen));
        ctx.fillStyle = PAPER;
        ctx.fillRect(x - 5, y - 5, 10, 10);
        line(ctx, x - 3.5, y - 3.5, x + 3.5, y + 3.5, color, 1.6);
        line(ctx, x - 3.5, y + 3.5, x + 3.5, y - 3.5, color, 1.6);
        const to = k === 0 ? 1 : k - 1;
        link(ctx, { x: x + 6, y }, { x: x + 58, y: laneY(to, x + 58) }, color, 1.3);
        continue;
      }
      ctx.fillStyle = rgba(PASS, g * lerp(0.5, 1, seen));
      ctx.fillRect(x - 3.5, y - 3.5, 7, 7);
      // Benchmark span: how long this lane worked before the next gate.
      const length = (0.2 + hash(j * 5 + k) * 0.55) * (gatePitch - 74);
      ctx.fillStyle = rgba(k % 2 ? INK : PASS, g * lerp(0.16, 0.42, seen));
      ctx.fillRect(x + 62, y - 3, length, 6);
    }
  }

  // Work items moving down the lanes.
  const spacing = 170;
  for (let k = 0; k < lanes; k++) {
    for (let x = mod(t * 38 + k * 67, spacing) - spacing; x < w; x += spacing) {
      const y = laneY(k, x);
      const g = form(x, y);
      dot(ctx, x, y, lerp(1.6, 2.6, g), rgba(g > 0.6 ? INK : RAW, lerp(0.45, 0.85, g)));
    }
  }
}

/* ---------- Body: drifting recordings -> clean beats ---------- */

const BEAT = 116;
/** Beat positions vary a little, which is what the interval bars measure. */
const beatAt = (j: number) => (j + 0.5 + (hash(j + 50) - 0.5) * 0.34) * BEAT;

function heart(world: number) {
  const j = Math.floor(world / BEAT);
  let value = 0;
  for (let n = j - 1; n <= j + 1; n++) {
    const x = world - beatAt(n);
    if (Math.abs(x) > 70) continue;
    value +=
      bump(x, 0, 3.2) -
      bump(x, 7, 3) * 0.28 -
      bump(x, -7, 2.6) * 0.12 +
      bump(x, -22, 6) * 0.12 +
      bump(x, 33, 9) * 0.24;
  }
  return value;
}

function pulse(world: number) {
  const j = Math.floor(world / BEAT);
  let value = 0;
  for (let n = j - 2; n <= j + 1; n++) {
    const x = world - beatAt(n) - 34;
    value += bump(x, 0, x < 0 ? 11 : 19) * 0.95 + bump(x, 38, 15) * 0.4;
  }
  return value;
}

const cortex = (world: number) =>
  (Math.sin(world / 4.6) * 0.6 + Math.sin(world / 7.9 + 1) * 0.4) *
  (0.3 + 0.7 * Math.abs(valueNoise(world / 58)));

function drawBody(field: Field, band: Band) {
  const { ctx, w, t, scroll, focus, lens, form } = field;
  const unit = band.height;
  const signals = [
    { at: 0.13, size: 0.11, value: cortex, tone: INK },
    { at: 0.6, size: 0.3, value: heart, tone: RUST },
    { at: 0.93, size: 0.2, value: pulse, tone: PASS },
  ];

  signals.forEach(({ at, size, value, tone }, k) => {
    const base = band.top + unit * at;
    const y = (x: number) => {
      const world = x + scroll;
      const g = form(x, base);
      const wander = valueNoise(world / 95 + k * 51 + t * 0.05) * unit * 0.3;
      const hiss =
        valueNoise(x / 5 + t * 1.6 + k * 131) * unit * 0.13 +
        valueNoise(x / 13 - t + k * 17) * unit * 0.12;
      return base - value(world) * unit * size * lerp(0.6, 1, g) + (wander + hiss) * (1 - g);
    };
    ctx.lineWidth = k === 0 ? 1 : 1.3;
    ctx.strokeStyle = field.settle(tone, 0.52, 0.55);
    trace(field, 5, y);

    const near = lens(focus.x, base);
    if (near > 0.02) {
      ctx.save();
      ctx.globalAlpha *= near;
      ctx.lineWidth = k === 0 ? 1.3 : 2;
      ctx.strokeStyle = field.reveal(tone, 0.95);
      trace(field, 5, y);
      ctx.restore();
    }
  });

  // Beat-to-beat intervals above the heart trace.
  const base = band.top + unit * 0.6;
  const barY = base - unit * 0.355;
  for (let j = Math.floor(scroll / BEAT) - 1; j * BEAT - scroll < w; j++) {
    const x = beatAt(j) - scroll;
    const next = beatAt(j + 1) - scroll;
    const alpha = span(form(x, base), 0.75, 1) * lerp(0.35, 0.9, lens(x, base));
    if (alpha < 0.02) continue;
    const color = rgba(RUST, alpha);
    // Every third interval carries the names of the three recordings.
    const named = mod(j, 3) === 0;
    const center = (x + next) / 2;
    if (named) {
      label(ctx, "HRV", center - 9, barY + 3.5, color);
      line(ctx, x + 3, barY, center - 14, barY, color);
      line(ctx, center + 14, barY, next - 3, barY, color);
      label(ctx, "EEG", center - 9, band.top - 2, rgba(INK, alpha * 0.8));
      label(ctx, "PPG", x - 10, band.top + unit * 0.85, rgba(PASS, alpha));
    } else {
      line(ctx, x + 3, barY, next - 3, barY, color);
    }
    line(ctx, x, barY - 3, x, barY + 3, color);
    dot(ctx, x, base - heart(x + scroll) * unit * 0.3, 2.6, color);
  }
}

/* ---------- Composition ---------- */

/** Slow path for the focus when nobody is pointing; stays right of the copy. Unit coordinates. */
function idleFocus(t: number): Point {
  const s = t - START;
  return { x: 0.77 + 0.1 * Math.sin(s * 0.19), y: 0.42 + 0.27 * Math.sin(s * 0.27 - 0.5) };
}

function drawScene(ctx: Ctx, w: number, h: number, t: number, focus: Point) {
  const field = createField(ctx, w, h, t, focus);
  // On narrow screens the copy covers the middle: the bold bands move to the clear
  // space above and below it, and the ones behind the text stay faint.
  const layers: [(field: Field, band: Band) => void, number, number, number][] =
    field.compact
      ? [
          [drawMarket, 0.015, 0.15, 0.7],
          [drawEquity, 0.25, 0.14, 0.4],
          [drawTokens, 0.42, 0.12, 0.4],
          [drawLanes, 0.6, 0.12, 0.4],
          [drawBody, 0.83, 0.16, 0.65],
        ]
      : [
          [drawMarket, 0.045, 0.28, 1],
          [drawEquity, 0.305, 0.125, 1],
          [drawTokens, 0.46, 0.11, 1],
          [drawLanes, 0.605, 0.13, 1],
          [drawBody, 0.775, 0.2, 1],
        ];
  ctx.lineJoin = "round";

  // One reading line through every band: the same moment in four kinds of data.
  line(ctx, focus.x, 0, focus.x, h, rgba(RAW, field.compact ? 0.15 : 0.3), 1, [2, 5]);
  for (const [draw, top, height, strength] of layers) {
    ctx.save();
    ctx.globalAlpha = strength;
    draw(field, { top: top * h, height: height * h });
    ctx.restore();
  }
}

export default function HeroSignalCanvas() {
  const zh = useLocaleStore((state) => state.language) === "zh";
  const reducedMotion = Boolean(useReducedMotion());
  const [playChoice, setPlayChoice] = useState<boolean | null>(null);
  const playing = playChoice ?? !reducedMotion;

  const canvasRef = useRef<HTMLCanvasElement>(null);
  // Pointer and focus are stored in unit coordinates, so they survive a resize.
  const pointerRef = useRef<Point | null>(null);
  const focusRef = useRef<Point | null>(null);
  const timeRef = useRef(START);

  useCanvasLoop(
    canvasRef,
    playing,
    (ctx, w, h, dt) => {
      timeRef.current += dt;
      const target = pointerRef.current ?? idleFocus(timeRef.current);
      const focus = focusRef.current ?? target;
      const pull = 1 - Math.exp(-dt * (pointerRef.current ? 5 : 1.4));
      const next = { x: lerp(focus.x, target.x, pull), y: lerp(focus.y, target.y, pull) };
      focusRef.current = next;
      drawScene(ctx, w, h, timeRef.current, { x: next.x * w, y: next.y * h });
    },
    { minFrameMs: 33, maxDpr: 1.5, pauseOnScroll: true },
  );

  // The hero copy sits above the canvas, so pointer events are read on the section.
  useEffect(() => {
    const canvas = canvasRef.current;
    const section = canvas?.parentElement;
    if (!canvas || !section) return;
    const move = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      // Reaching for the pause button holds the focus where it is instead of
      // dragging it into the corner.
      if (
        (event.target as Element | null)?.closest("button") ||
        (x > rect.width - PAUSE_ZONE.x && y > rect.height - PAUSE_ZONE.y)
      ) {
        pointerRef.current = focusRef.current;
        return;
      }
      pointerRef.current = { x: x / rect.width, y: y / rect.height };
    };
    const leave = () => {
      pointerRef.current = null;
    };
    section.addEventListener("pointermove", move);
    section.addEventListener("pointerdown", move);
    section.addEventListener("pointerleave", leave);
    return () => {
      section.removeEventListener("pointermove", move);
      section.removeEventListener("pointerdown", move);
      section.removeEventListener("pointerleave", leave);
    };
  }, []);

  const label = playing ? (zh ? "暫停" : "Pause") : zh ? "繼續" : "Resume";

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 z-0 h-full w-full [contain:strict]"
      />
      <button
        type="button"
        onClick={() => setPlayChoice(!playing)}
        className="absolute right-4 bottom-4 z-20 inline-flex min-h-9 items-center gap-1.5 border border-line bg-paper/90 px-3 font-mono text-[11px] text-muted transition-colors hover:border-ink hover:text-ink sm:right-6"
      >
        <span aria-hidden="true" className="inline-flex items-center">
          {playing ? <Pause size={12} /> : <Play size={12} />}
        </span>
        <span>{label}</span>
        <span className="sr-only">{zh ? "背景動畫" : "background animation"}</span>
      </button>
    </>
  );
}
