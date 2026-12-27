import { useMemo } from "react";
import { ArrowDown } from "lucide-react";
import { part2En, part2Zh } from "../i18n/part2Copy";
import { useLocaleStore } from "../store/useLocaleStore";
import AppLink from "./AppLink";
import StoryStage, { type StoryPhase } from "./StoryStage";
import {
  EQUITY_CURVE,
  type EquityPoint,
  INDEX_BREAKOUTS,
  SESSION_COUNT,
} from "../data/m2EquityCurve";
import {
  type Ctx,
  type Scene,
  SANS,
  SERIF,
  box,
  dot,
  fade,
  hash,
  lerp,
  line,
  paragraph,
  ramp,
  span,
  text,
} from "../lib/canvasKit";

const TEAL = "#93e9d5"; // 0050.TW
const AMBER = "#f5c484"; // P60
const RED = "#f08d7e";
const CREAM = "#f7ede0";
const DIM = "#9db1b7";
const RULE = "rgba(157, 177, 183, 0.2)";
const NIGHT = "#0c151f";

const P60 = 2;
const INDEX = 3;
type Series = typeof P60 | typeof INDEX;

const LAST_SESSION = SESSION_COUNT - 1;
const Y_MIN = -20;
const Y_MAX = 360;
/** Last session on which P60 was ahead of the index fund. */
const LAST_LEAD = EQUITY_CURVE.reduce((last, point) => (point[P60] > point[INDEX] ? point : last));
const BREAKOUT_POINTS = EQUITY_CURVE.filter((point) => INDEX_BREAKOUTS.includes(point[0]));

/** Drawdown from the running peak at each point, in percent. */
function drawdowns(series: Series) {
  let peak = -Infinity;
  return EQUITY_CURVE.map((point) => {
    const value = 100 + point[series];
    peak = Math.max(peak, value);
    return (value / peak - 1) * 100;
  });
}
const P60_DRAWDOWN = drawdowns(P60);
const TROUGH = P60_DRAWDOWN.indexOf(Math.min(...P60_DRAWDOWN));

const SCOREBOARD = [
  { name: "Total return", index: 248.8, p60: 113.6, labels: ["+248.8%", "+113.6%"] },
  { name: "Yearly return (CAGR)", index: 32.9, p60: 18.9, labels: ["+32.9%", "+18.9%"] },
  { name: "Sharpe ratio", index: 1.28, p60: 0.78, labels: ["1.28", "0.78"] },
  { name: "Max drawdown", index: 27.5, p60: 42.6, labels: ["−27.5%", "−42.6%"] },
];

type M2BullCopy = typeof part2En.m2Bull;

const PHASE_TIMINGS = [
  { start: 0, still: 7.2 },
  { start: 8, still: 22 },
  { start: 23, still: 32 },
] as const;

interface Area {
  x: number;
  y: number;
  w: number;
  h: number;
}

const sessionX = (area: Area, session: number) => area.x + (session / LAST_SESSION) * area.w;
const returnY = (area: Area, value: number) =>
  area.y + area.h - ((value - Y_MIN) / (Y_MAX - Y_MIN)) * area.h;

function drawAxes(ctx: Ctx, area: Area) {
  for (const value of [0, 100, 200, 300]) {
    const y = returnY(area, value);
    line(ctx, area.x, y, area.x + area.w, y, RULE);
    text(ctx, value === 0 ? "0%" : `+${value}%`, area.x, y - 5, { color: DIM, size: 10 });
  }
  EQUITY_CURVE.forEach((point, i) => {
    const year = point[1].slice(0, 4);
    if (i === 0 || EQUITY_CURVE[i - 1][1].startsWith(year)) return;
    const x = sessionX(area, point[0]);
    line(ctx, x, area.y + area.h, x, area.y + area.h + 5, DIM);
    text(ctx, year, x, area.y + area.h + 17, { color: DIM, size: 10, align: "center" });
  });
}

/** Draws a series up to `session` and returns the value at its tip. */
function drawSeries(
  ctx: Ctx,
  area: Area,
  series: Series,
  session: number,
  color: string,
  width: number,
) {
  let tip = EQUITY_CURVE[0][series];
  let tipSession = 0;
  ctx.beginPath();
  ctx.moveTo(sessionX(area, 0), returnY(area, tip));
  for (let i = 1; i < EQUITY_CURVE.length; i++) {
    const a = EQUITY_CURVE[i - 1];
    const b = EQUITY_CURVE[i];
    if (a[0] >= session) break;
    tipSession = Math.min(b[0], session);
    tip = lerp(a[series], b[series], (tipSession - a[0]) / (b[0] - a[0]));
    ctx.lineTo(sessionX(area, tipSession), returnY(area, tip));
  }
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineJoin = "round";
  ctx.stroke();
  dot(ctx, sessionX(area, tipSession), returnY(area, tip), width + 1.4, color);
  return tip;
}

const signed = (value: number) => `${value < 0 ? "−" : "+"}${Math.abs(value).toFixed(1)}%`;

/** Date and values under the pointer. */
function drawReadout(ctx: Ctx, area: Area, { pointer }: Scene, series: Series[]) {
  if (!pointer || pointer.x < area.x || pointer.x > area.x + area.w) return;
  if (pointer.y < area.y || pointer.y > area.y + area.h) return;
  const session = ((pointer.x - area.x) / area.w) * LAST_SESSION;
  const point = EQUITY_CURVE.reduce<EquityPoint>(
    (best, item) => (Math.abs(item[0] - session) < Math.abs(best[0] - session) ? item : best),
    EQUITY_CURVE[0],
  );
  const x = sessionX(area, point[0]);
  line(ctx, x, area.y, x, area.y + area.h, "rgba(247, 237, 224, 0.5)", 1, [3, 3]);
  const boxW = 128;
  const boxX = x + boxW + 12 > area.x + area.w ? x - boxW - 10 : x + 10;
  const boxY = Math.min(pointer.y, area.y + area.h - 30 - series.length * 16);
  box(ctx, boxX, boxY, boxW, 24 + series.length * 16, { fill: NIGHT, stroke: DIM });
  text(ctx, point[1], boxX + 9, boxY + 16, { color: DIM, size: 10.5 });
  series.forEach((s, i) => {
    const color = s === INDEX ? TEAL : AMBER;
    dot(ctx, x, returnY(area, point[s]), 3.5, color);
    text(ctx, s === INDEX ? "0050" : "P60", boxX + 9, boxY + 32 + i * 16, { color, size: 11 });
    text(ctx, signed(point[s]), boxX + boxW - 9, boxY + 32 + i * 16, {
      color,
      size: 11,
      align: "right",
    });
  });
}

/* Act 1 -------------------------------------------------------------------- */

function drawBullMarket(ctx: Ctx, scene: Scene, copy: M2BullCopy) {
  const c = copy.canvas;
  const { w, h, t } = scene;
  const compact = w < 640;
  const pad = compact ? 14 : 28;
  const area: Area = { x: pad, y: 34, w: w - pad * 2 - 8, h: h - 70 };
  // Eased start only, so the climb accelerates into the final value.
  const session = span(t, 0.3, 5.8) ** 1.25 * LAST_SESSION;

  drawAxes(ctx, area);
  const tip = drawSeries(ctx, area, INDEX, session, TEAL, 2.6);

  for (const point of BREAKOUT_POINTS) {
    if (point[0] > session) break;
    const x = sessionX(area, point[0]);
    const y = returnY(area, point[INDEX]) - 14;
    ctx.beginPath();
    ctx.moveTo(x, y - 5);
    ctx.lineTo(x - 5, y + 4);
    ctx.lineTo(x + 5, y + 4);
    ctx.closePath();
    ctx.fillStyle = AMBER;
    ctx.fill();
  }

  const headX = pad + (compact ? 42 : 62);
  text(ctx, signed(tip), headX, compact ? 78 : 84, {
    color: CREAM,
    size: compact ? 44 : 68,
    font: SERIF,
  });
  text(ctx, c.dividends, headX, compact ? 102 : 120, { color: TEAL, size: 12 });
  fade(ctx, ramp(t, 1.4, 2), () =>
    text(ctx, compact ? c.newHighShort : c.newHighLong, headX, compact ? 120 : 140, {
      color: AMBER,
      size: 11,
    }),
  );
  fade(ctx, ramp(t, 5.8, 6.5), () =>
    text(ctx, c.cagrSharpe, headX, compact ? 138 : 160, { color: CREAM, size: 12 }),
  );
  drawReadout(ctx, area, scene, [INDEX]);
}

/* Act 2 -------------------------------------------------------------------- */

const SYMBOLS = 1984;
const NULL_SYMBOLS = 1967;
const SURVIVORS = new Set(
  Array.from({ length: SYMBOLS }, (_, i) => i)
    .sort((a, b) => hash(a + 7) - hash(b + 7))
    .slice(0, SYMBOLS - NULL_SYMBOLS),
);

const SYMBOL_JITTER = Float32Array.from({ length: SYMBOLS }, (_, i) => hash(i) * 0.25);

function drawDataHole(ctx: Ctx, area: Area, u: number) {
  const cols = Math.ceil(Math.sqrt((SYMBOLS * area.w) / area.h));
  const rows = Math.ceil(SYMBOLS / cols);
  const cell = Math.min(area.w / cols, area.h / rows);
  const size = cell * 0.62;
  // One pass per colour, so the fill style changes only twice.
  for (const missing of [true, false]) {
    ctx.fillStyle = missing ? "rgba(240, 141, 126, 0.26)" : TEAL;
    for (let i = 0; i < SYMBOLS; i++) {
      const col = i % cols;
      const gone = !SURVIVORS.has(i) && u * 1.25 > col / cols + SYMBOL_JITTER[i];
      if (gone !== missing) continue;
      ctx.fillRect(area.x + col * cell, area.y + Math.floor(i / cols) * cell, size, size);
    }
  }
}

// 20 attempts standing in for 5,394; nine of them (45%) close back under the pivot.
const ATTEMPTS = Array.from({ length: 20 }, (_, i) => ({
  failed: (i * 9) % 20 < 9,
  reach: 0.12 + hash(i + 5) * 0.2,
  close: 0.06 + hash(i + 25) * 0.14,
}));

function drawDroppedAttempts(ctx: Ctx, area: Area, u: number, c: M2BullCopy["canvas"]) {
  const pivotY = area.y + area.h * 0.45;
  const step = area.w / ATTEMPTS.length;
  const dropped = ramp(u, 0.45, 0.75);
  line(ctx, area.x, pivotY, area.x + area.w, pivotY, AMBER, 1.2, [4, 3]);
  text(ctx, c.breakoutLevel, area.x, area.y + 10, { color: AMBER, size: 10 });
  ATTEMPTS.forEach((attempt, i) => {
    const grow = ramp(u, i * 0.012, 0.2 + i * 0.012);
    if (grow === 0) return;
    const x = area.x + (i + 0.5) * step;
    const open = pivotY + area.h * 0.36;
    const close = pivotY + (attempt.failed ? 1 : -1) * attempt.close * area.h;
    const high = Math.min(close, pivotY) - attempt.reach * area.h * (attempt.failed ? 0.8 : 0.4);
    const bodyW = Math.max(3, step * 0.5);
    const color = attempt.failed ? RED : TEAL;
    const ghost = attempt.failed ? dropped : 0;
    line(ctx, x, open + 6, x, lerp(open, high, grow), color, 1, ghost > 0.5 ? [2, 2] : undefined);
    fade(ctx, 1 - ghost, () =>
      box(ctx, x - bodyW / 2, lerp(open, close, grow), bodyW, (open - close) * grow, { fill: color }),
    );
    fade(ctx, ghost, () => {
      box(ctx, x - bodyW / 2, close, bodyW, open - close, { fill: "#132130", stroke: RED, dash: [2, 2] });
    });
  });
}

function drawUnderwater(ctx: Ctx, area: Area, u: number, c: M2BullCopy["canvas"]) {
  const floor = 50;
  const yOf = (value: number) => area.y + (-value / floor) * area.h;
  const session = u * LAST_SESSION;
  line(ctx, area.x, area.y, area.x + area.w, area.y, DIM);
  ctx.beginPath();
  ctx.moveTo(area.x, area.y);
  let x = area.x;
  for (let i = 0; i < EQUITY_CURVE.length && EQUITY_CURVE[i][0] <= session; i++) {
    x = sessionX(area, EQUITY_CURVE[i][0]);
    ctx.lineTo(x, yOf(P60_DRAWDOWN[i]));
  }
  ctx.lineTo(x, area.y);
  ctx.closePath();
  ctx.fillStyle = "rgba(240, 141, 126, 0.45)";
  ctx.fill();
  fade(ctx, ramp(u, 0.75, 1), () => {
    line(ctx, area.x, yOf(-27.5), area.x + area.w, yOf(-27.5), TEAL, 1.2, [4, 3]);
    text(ctx, c.worst0050, area.x, yOf(-27.5) - 6, { color: TEAL, size: 10 });
  });
  if (EQUITY_CURVE[TROUGH][0] <= session) {
    const troughX = sessionX(area, EQUITY_CURVE[TROUGH][0]);
    const troughY = yOf(P60_DRAWDOWN[TROUGH]);
    dot(ctx, troughX, troughY, 4, RED);
    text(ctx, EQUITY_CURVE[TROUGH][1], troughX - 8, troughY + 4, {
      color: CREAM,
      size: 10,
      align: "right",
    });
  }
}

const R2T_STEPS = [
  { from: 0, to: 9.4, color: "rgba(147, 233, 213, 0.35)", stroke: TEAL, label: "+9.40R", note: "97 skipped" },
  { from: 9.4, to: 7.01, color: RED, stroke: RED, label: "−2.39R", note: "41 traded" },
  { from: 0, to: 7.01, color: "rgba(157, 177, 183, 0.2)", stroke: DIM, label: "+7.01R", note: "headline" },
];

function drawWaterfall(ctx: Ctx, area: Area, u: number, c: M2BullCopy["canvas"]) {
  const base = area.y + area.h - 18;
  const scale = (area.h - 40) / 9.4;
  const step = area.w / R2T_STEPS.length;
  const notes = [c.skipped, c.traded, c.headline];
  line(ctx, area.x, base, area.x + area.w, base, DIM);
  R2T_STEPS.forEach((bar, i) => {
    const grow = ramp(u, i * 0.3, 0.3 + i * 0.3);
    if (grow === 0) return;
    const end = lerp(bar.from, bar.to, grow);
    const top = base - Math.max(bar.from, end) * scale;
    const x = area.x + i * step + step * 0.12;
    const width = step * 0.76;
    box(ctx, x, top, width, Math.abs(end - bar.from) * scale, { fill: bar.color, stroke: bar.stroke });
    const center = { size: area.w < 170 ? 9.5 : 11, align: "center" as const };
    fade(ctx, grow, () => {
      text(ctx, bar.label, x + width / 2, top - 7, { ...center, color: CREAM });
      text(ctx, notes[i], x + width / 2, base + 14, { ...center, color: DIM, font: SANS });
    });
  });
}

const PROBLEMS: Array<{
  stat: string;
  draw: (ctx: Ctx, area: Area, u: number, c: M2BullCopy["canvas"]) => void;
}> = [
  { stat: "1,967 / 1,984", draw: (ctx, area, u) => drawDataHole(ctx, area, u) },
  { stat: "45.0%", draw: drawDroppedAttempts },
  { stat: "−42.6%", draw: drawUnderwater },
  { stat: "+7.01R", draw: drawWaterfall },
];

function drawProblems(ctx: Ctx, { w, h, t }: Scene, copy: M2BullCopy) {
  const c = copy.canvas;
  const compact = w < 640;
  const pad = compact ? 12 : 24;
  const gap = compact ? 10 : 26;
  const cols = compact ? 2 : 4;
  const colW = (w - pad * 2 - gap * (cols - 1)) / cols;
  const rowH = compact ? (h - pad * 2 - 14) / 2 : h - pad * 2;

  PROBLEMS.forEach((problem, i) => {
    const start = 8.3 + i * 3.1;
    const land = ramp(t, start, start + 0.6);
    const localized = c.problems[i];
    fade(ctx, land, () => {
      const x = pad + (i % cols) * (colW + gap);
      const y = pad + Math.floor(i / cols) * (rowH + 14) + (1 - land) * 22;
      const statSize = compact ? 23 : 34;
      line(ctx, x, y, x + colW * land, y, RED, 2);
      text(ctx, problem.stat, x, y + statSize + 6, { color: CREAM, size: statSize, font: SERIF });
      const titleY = paragraph(ctx, localized.title, x, y + statSize + (compact ? 24 : 30), colW, compact ? 14 : 17, {
        color: RED,
        size: compact ? 11 : 13,
        font: SANS,
        weight: 600,
      });
      const bodyLine = compact ? 14 : 18;
      const bodyH = bodyLine * (compact || colW < 215 ? 5 : 3);
      const visualY = titleY + 16;
      const visualH = y + rowH - bodyH - visualY - 6;
      problem.draw(ctx, { x, y: visualY, w: colW, h: visualH }, span(t, start + 0.5, start + 2.7), c);
      paragraph(ctx, localized.body, x, y + rowH - bodyH + bodyLine, colW, bodyLine, {
        color: "#c3d0d4",
        size: compact ? 10.5 : 13,
        font: SANS,
        weight: 400,
      });
    });
  });
}

/* Act 3 -------------------------------------------------------------------- */

function drawResult(ctx: Ctx, scene: Scene, copy: M2BullCopy) {
  const c = copy.canvas;
  const { w, h, t } = scene;
  const compact = w < 640;
  const pad = compact ? 14 : 28;
  const area: Area = compact
    ? { x: pad, y: 26, w: w - pad * 2 - 8, h: h * 0.44 }
    : { x: pad, y: 34, w: w * 0.6 - pad, h: h - 70 };
  const session = span(t, 23.4, 27.6) * LAST_SESSION;

  drawAxes(ctx, area);
  const p60 = drawSeries(ctx, area, P60, session, AMBER, 2.4);
  const index = drawSeries(ctx, area, INDEX, session, TEAL, 2.4);

  const legendX = area.x + (compact ? 42 : 62);
  text(ctx, `0050.TW  ${signed(index)}`, legendX, area.y + 14, { color: TEAL, size: compact ? 12 : 15 });
  text(ctx, `P60      ${signed(p60)}`, legendX, area.y + (compact ? 31 : 36), {
    color: AMBER,
    size: compact ? 12 : 15,
  });

  if (session >= LAST_LEAD[0]) {
    const x = sessionX(area, LAST_LEAD[0]);
    const y = returnY(area, LAST_LEAD[P60]);
    fade(ctx, ramp(t, 25.2, 25.8), () => {
      line(ctx, x, y - 8, x, y - 46, DIM);
      text(ctx, c.p60LastLed, x - 6, y - 42, { color: CREAM, size: 11, align: "right" });
      text(ctx, LAST_LEAD[1], x - 6, y - 28, { color: DIM, size: 10, align: "right" });
    });
  }

  // Scoreboard: each pair shares one scale.
  const boardX = compact ? pad : w * 0.6 + 34;
  const boardW = w - pad - boardX;
  const boardY = compact ? area.y + area.h + 40 : 34;
  const cellW = compact ? (boardW - 16) / 2 : boardW;
  const cellH = compact ? (h - boardY - 40) / 2 : (h - boardY - 52) / 4;
  SCOREBOARD.forEach((row, i) => {
    const x = compact ? boardX + (i % 2) * (cellW + 16) : boardX;
    const y = boardY + (compact ? Math.floor(i / 2) : i) * cellH;
    const u = ramp(t, 27.2 + i * 0.45, 28.2 + i * 0.45);
    const scale = (cellW - 58) / Math.max(row.index, row.p60);
    const drawdown = row.name === "Max drawdown";
    fade(ctx, u, () => {
      text(ctx, copy.scoreboard[i], x, y + 10, { color: CREAM, size: compact ? 11 : 13, font: SANS });
      if (drawdown && !compact) {
        text(ctx, c.shorterBetter, x + cellW, y + 10, {
          color: DIM,
          size: 11,
          font: SANS,
          align: "right",
        });
      }
      [row.index, row.p60].forEach((value, k) => {
        const barY = y + 18 + k * 17;
        const color = k === 0 ? TEAL : AMBER;
        box(ctx, x, barY, value * scale * u, 12, { fill: color });
        text(ctx, row.labels[k], x + value * scale * u + 6, barY + 10, { color, size: 11 });
      });
    });
  });
  fade(ctx, ramp(t, 29.6, 30.4), () =>
    text(ctx, c.finishedBehind, boardX, h - 18, {
      color: CREAM,
      size: compact ? 16 : 20,
      font: SERIF,
    }),
  );
  drawReadout(ctx, area, scene, [INDEX, P60]);
}

function drawStory(ctx: Ctx, scene: Scene, copy: M2BullCopy) {
  const { t } = scene;
  fade(ctx, 1 - ramp(t, 7.5, 8.2), () => drawBullMarket(ctx, scene, copy));
  fade(ctx, ramp(t, 8, 8.4) * (1 - ramp(t, 22.4, 23)), () => drawProblems(ctx, scene, copy));
  fade(ctx, ramp(t, 23, 23.5), () => drawResult(ctx, scene, copy));
}

export default function M2BullTrapVisual() {
  const language = useLocaleStore((state) => state.language);
  const copy = language === "zh" ? part2Zh.m2Bull : part2En.m2Bull;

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
    () => (ctx: Ctx, scene: Scene) => drawStory(ctx, scene, copy),
    [copy],
  );

  return (
    <section id="m2-bull-trap" aria-labelledby="m2-bull-trap-title" className="scroll-mt-24">
      <div className="max-w-[46rem]">
        <p className="eyebrow text-rust">{copy.eyebrow}</p>
        <h2
          id="m2-bull-trap-title"
          className="serif-display mt-3 text-3xl text-ink sm:text-[2.35rem]"
        >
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
          description="Animated chart in three acts. First, 0050.TW climbs to a total return of 248.8 percent. Second, four backtest problems appear: 1,967 of 1,984 symbols empty on 2025-08-01, 2,428 of 5,394 breakout attempts missing, a 42.6 percent drawdown, and an R2T gain of 7.01R made of 97 skipped trades worth 9.40R while the 41 trades that stayed did 2.39R worse. Third, both curves run together: P60 ends at 113.6 percent, behind 0050.TW at 248.8 percent, with a lower Sharpe ratio and a deeper drawdown."
          phases={phases}
          duration={35}
          draw={draw}
          tone="dark"
          canvasClassName="h-[540px] sm:h-[460px]"
        />
      </div>

      <AppLink
        href="/cases/qbridge-m2#m2-strategy-tester"
        className="mt-5 inline-flex min-h-10 items-center gap-2 border-b border-ink pb-1 text-sm font-medium text-ink transition-colors hover:border-rust hover:text-rust"
      >
        {copy.cta}
        <ArrowDown size={15} aria-hidden="true" className="text-rust" />
      </AppLink>
    </section>
  );
}
