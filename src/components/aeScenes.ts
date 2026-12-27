import { part1En } from "../i18n/part1Copy";
import {
  type Ctx,
  type Point,
  type Scene,
  SANS,
  SERIF,
  box,
  dot,
  fade,
  hash,
  lerp,
  line,
  link,
  linkPoint,
  ramp,
  span,
  text,
} from "../lib/canvasKit";

const TEAL = "#93e9d5";
const AMBER = "#f5c484";
const RED = "#f08d7e";
const CREAM = "#f7ede0";
const DIM = "#9db1b7";
const NIGHT = "#101b27";
const PANEL = "#172735";
const RULE = "rgba(157, 177, 183, 0.28)";
const TRACK = "rgba(157, 177, 183, 0.07)";

const small = { color: DIM, size: 11 };
const count = (v: number) => Math.round(v).toLocaleString("en-US");

function check(ctx: Ctx, x: number, y: number) {
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + 3, y + 3.5);
  ctx.lineTo(x + 9, y - 4);
  ctx.strokeStyle = TEAL;
  ctx.lineWidth = 1.8;
  ctx.stroke();
}

function ring(ctx: Ctx, x: number, y: number, r: number, color: string) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.4;
  ctx.stroke();
}

/* 01 · Supply chain ------------------------------------------------------- */

const REGISTRY_DOTS = 91; // one dot per 100 disclosed packages
const LOADER_DOTS = 42; // 4,164 of them carried WSL C: loaders
const LOADER_SET = new Set(
  Array.from({ length: REGISTRY_DOTS }, (_, i) => i)
    .sort((a, b) => hash(a + 40) - hash(b + 40))
    .slice(0, LOADER_DOTS),
);
const INSTALLS = 12;
const PINNED_SKILLS = [
  { name: "modern-web-guidance", short: "web-guidance", pin: "@1.0.3", from: 8 },
  { name: "Stitch design skills", short: "Stitch", pin: "pinned", from: 10.2 },
];

type CanvasCopy = typeof part1En.aeScenes.canvas;

/** An open install route, the cut, then the reviewed route. */
export function drawFirewall(
  ctx: Ctx,
  { w, h, t }: Scene,
  c: CanvasCopy = part1En.aeScenes.canvas,
) {
  const compact = w < 460;
  const pad = compact ? 14 : 22;
  const gateX = w * 0.55;
  const boxX = w * (compact ? 0.66 : 0.69);
  const boxY = h * 0.08;
  const boxW = w - pad - boxX;
  const routeY = h * 0.29;
  const pinnedY = h * 0.75;
  const cut = ramp(t, 4, 4.8);

  // Disclosed malicious packages, to scale.
  const cols = 13;
  const cell = Math.min(14, (gateX * 0.6) / cols);
  const fieldY = routeY - cell * 3;
  text(ctx, c.publicRegistry, pad, fieldY - 16, small);
  for (let i = 0; i < REGISTRY_DOTS; i++) {
    const appear = span(t, 0.1 + i * 0.012, 0.4 + i * 0.012);
    const loader = LOADER_SET.has(i);
    fade(ctx, appear * (loader ? 1 : 0.6), () =>
      dot(
        ctx,
        pad + 3 + (i % cols) * cell,
        fieldY + Math.floor(i / cols) * cell,
        cell * 0.28,
        loader ? AMBER : DIM,
      ),
    );
  }
  const noteY = fieldY + cell * 7 + 12;
  text(ctx, c.malicious, pad, noteY, { color: CREAM, size: 12 });
  text(ctx, c.loaders, pad, noteY + 17, { color: AMBER, size: 11 });
  text(ctx, c.oneDot, pad, noteY + 33, { color: DIM, size: 10 });

  // Install route.
  const routeStart = pad + cell * cols + 6;
  line(ctx, routeStart, routeY, gateX, routeY, RULE, 1.5);
  fade(ctx, 1 - cut * 0.75, () =>
    line(ctx, gateX, routeY, boxX, routeY, RULE, 1.5, cut > 0.5 ? [3, 5] : undefined),
  );
  if (!compact) {
    text(ctx, "npx skills add", routeStart + 4, routeY - 26, small);
    text(ctx, "-g -y", routeStart + 4, routeY - 12, small);
  }

  box(ctx, boxX, boxY, boxW, h * 0.86, { fill: PANEL, stroke: RULE });
  text(ctx, compact ? c.skillPathShort : c.skillPath, boxX + 10, boxY + 20, small);

  // Installs that nobody reviewed.
  const toGate = (gateX - routeStart) / (boxX - routeStart);
  for (let i = 0; i < INSTALLS; i++) {
    const depart = 0.6 + i * 0.34;
    const u = span(t, depart, depart + 1.5);
    if (u === 0) continue;
    if (depart + 1.5 * 0.8 * toGate < 4) {
      const slotX = boxX + 16 + (i % 6) * ((boxW - 32) / 5);
      const slotY = routeY + Math.floor(i / 6) * 16;
      const along = Math.min(1, u / 0.8);
      const settle = span(u, 0.8, 1);
      const x = lerp(lerp(routeStart, boxX, along), slotX, settle);
      const y = lerp(routeY, slotY, settle);
      fade(ctx, 1 - ramp(t, 5, 5.6), () => box(ctx, x - 4, y - 4, 8, 8, { fill: DIM }));
    } else {
      const queue = gateX - 10 - (INSTALLS - 1 - i) * 11;
      const x = Math.min(queue, lerp(routeStart, boxX, u));
      fade(ctx, 1 - ramp(t, 6, 7), () => box(ctx, x - 4, routeY - 4, 8, 8, { stroke: RED }));
    }
  }
  fade(ctx, ramp(t, 1.8, 2.4) * (1 - ramp(t, 5, 5.6)), () =>
    text(ctx, c.unreviewed, boxX + 10, routeY + 42, {
      color: CREAM,
    }),
  );

  // The cut.
  if (cut > 0) {
    const reach = h * 0.11 * cut;
    line(ctx, gateX, routeY - reach, gateX, routeY + reach, RED, 3);
    fade(ctx, cut, () => {
      const style = { color: RED, align: "center" as const };
      text(ctx, c.route, gateX, routeY + h * 0.11 + 16, style);
      text(ctx, c.removed, gateX, routeY + h * 0.11 + 30, style);
    });
  }
  fade(ctx, ramp(t, 5.6, 6.4), () => {
    const labelX = boxX + (compact ? 32 : 42);
    text(ctx, "0", boxX + 10, routeY + 14, {
      color: TEAL,
      size: compact ? 36 : 46,
      font: SERIF,
    });
    const style = { color: CREAM, size: compact ? 10 : 12 };
    text(ctx, c.unreviewed, labelX, routeY - 4, style);
    text(ctx, c.installs, labelX, routeY + 11, style);
  });

  // Reviewed route.
  fade(ctx, ramp(t, 7.2, 8), () => {
    text(ctx, c.pinnedLib, pad, pinnedY - 44, small);
    line(ctx, pad, pinnedY, boxX, pinnedY, "rgba(147, 233, 213, 0.45)", 1.5);
    box(ctx, gateX - 5, pinnedY - 30, 10, 60, { fill: NIGHT, stroke: TEAL });
    text(ctx, c.reviewPin, gateX + (compact ? 12 : 0), pinnedY + 48, {
      color: TEAL,
      align: compact ? "right" : "center",
    });
  });
  const tileW = boxW - 16;
  PINNED_SKILLS.forEach((skill, i) => {
    const enter = ramp(t, skill.from, skill.from + 0.8);
    const leave = ramp(t, skill.from + 1.6, skill.from + 2.5);
    const x = lerp(lerp(-tileW, gateX - tileW - 10, enter), boxX + 8, leave);
    const y = lerp(pinnedY - 19, pinnedY - 76 + i * 44, leave);
    fade(ctx, enter, () => {
      box(ctx, x, y, tileW, 38, { fill: "#1d3a42", stroke: TEAL });
      text(ctx, tileW < 130 ? skill.short : skill.name, x + 8, y + 16, {
        color: CREAM,
        size: 10,
      });
      text(ctx, skill.pin, x + 8, y + 30, { color: TEAL, size: 10 });
      if (t > skill.from + 1.4) check(ctx, x + tileW - 17, y + 28);
    });
    const scan = span(t, skill.from + 0.8, skill.from + 1.6);
    if (scan > 0 && scan < 1) {
      line(ctx, x + tileW * scan, y - 5, x + tileW * scan, y + 43, AMBER, 2);
    }
  });

  fade(ctx, ramp(t, 12.6, 13.2), () => {
    const y = pinnedY + 28;
    text(ctx, compact ? c.receipt : c.receiptLong, boxX + 10, y, { ...small, size: 10 });
    const receipts = compact ? ["READ", "USED"] : ["SKILLS READ", "SKILLS USED"];
    receipts.forEach((receipt, i) => {
      check(ctx, boxX + 10, y + 14 + i * 16);
      text(ctx, receipt, boxX + 25, y + 18 + i * 16, { color: CREAM, size: 10.5 });
    });
  });
}

/* 02 · Playbook ablation --------------------------------------------------- */

const STROKES_BEFORE = 147; // five lines per stroke: 735 lines
const STROKES_AFTER = 113; // 565 lines
const CUT_FROM = 78;
const CUT_SIZE = STROKES_BEFORE - STROKES_AFTER;
const EFFECTS = [
  { name: "full − core", effect: -0.031, p: "p = 0.33" },
  { name: "full − none", effect: 0.011, p: "p = 0.73" },
];
const TAKEOVER = [
  { name: "Self-reported context, chars", before: 232000, after: 100000, unit: "", delta: "−57%", approx: "~" },
  { name: "Uncached input tokens", before: 117451, after: 78964, unit: "", delta: "−33%" },
  { name: "Tool calls", before: 52, after: 44, unit: "", delta: "−15%" },
  { name: "Wall time", before: 587, after: 621, unit: " s", delta: "+6%" },
];

/** Ablation result, the playbook losing 170 lines, then the paired takeover. */
export function drawAblation(
  ctx: Ctx,
  { w, h, t }: Scene,
  c: CanvasCopy = part1En.aeScenes.canvas,
) {
  const compact = w < 460;
  const pad = compact ? 14 : 22;
  const docW = w * 0.24;
  const top = 50;
  const pitch = (h - top - 22) / STROKES_BEFORE;

  text(ctx, "PLAYBOOK", pad, 22, small);
  text(ctx, `${count(lerp(735, 565, ramp(t, 4.8, 6.6)))} ${c.linesUnit}`, pad, 38, {
    color: CREAM,
    size: 12,
  });
  const closeUp = ramp(t, 6, 7) * CUT_SIZE * pitch;
  for (let i = 0; i < STROKES_BEFORE; i++) {
    const heading = i % 9 === 0;
    const isCut = i >= CUT_FROM && i < CUT_FROM + CUT_SIZE;
    const delay = (i - CUT_FROM) * 0.02;
    const slide = isCut ? ramp(t, 4.8 + delay, 5.8 + delay) : 0;
    const x = pad + slide * 40;
    const y = top + i * pitch - (i >= CUT_FROM + CUT_SIZE ? closeUp : 0);
    const width = docW * (heading ? 0.45 : 0.6 + hash(i) * 0.4);
    const color = isCut && t > 4.3 ? RED : heading ? CREAM : DIM;
    fade(ctx, (1 - slide) * (heading ? 0.95 : 0.6), () =>
      line(ctx, x, y, x + width, y, color, Math.max(1, pitch * 0.45)),
    );
  }

  // Effect sizes around zero, on an axis from −0.10 to +0.10.
  const left = pad + docW + (compact ? 18 : 34);
  const right = w - pad;
  const plotW = right - left;
  const zero = left + plotW * 0.55;
  const reach = plotW * 0.27;
  const axisY = 116;
  text(ctx, c.ablationTitle, left, 22, small);
  line(ctx, zero, 38, zero, axisY, DIM, 1, [3, 4]);
  line(ctx, zero - reach, axisY, zero + reach, axisY, RULE);
  text(ctx, "−0.10", zero - reach, axisY + 14, { ...small, size: 10, align: "center" });
  text(ctx, "0", zero, axisY + 14, { ...small, size: 10, align: "center" });
  text(ctx, "+0.10", zero + reach, axisY + 14, { ...small, size: 10, align: "center" });
  const effectLabels = [c.fullCore, c.fullNone];
  EFFECTS.forEach((row, i) => {
    const y = 56 + i * 34;
    const u = ramp(t, 0.6 + i * 1.2, 1.8 + i * 1.2);
    fade(ctx, span(t, 0.4 + i * 1.2, 0.8 + i * 1.2), () => {
      const x = zero + (row.effect / 0.1) * reach * u;
      line(ctx, zero, y, x, y, AMBER, 2);
      dot(ctx, x, y, 5, AMBER);
      text(ctx, effectLabels[i], left, y + 4, { color: CREAM, size: compact ? 10 : 11 });
      text(ctx, `${row.effect > 0 ? "+" : "−"}${Math.abs(row.effect * u).toFixed(3)}`, right, y, {
        color: AMBER,
        size: 12,
        align: "right",
      });
      text(ctx, row.p, right, y + 14, { ...small, size: 10, align: "right" });
    });
  });
  fade(ctx, ramp(t, 3.2, 3.9), () =>
    text(ctx, c.noGain, left, axisY + 38, {
      color: CREAM,
      size: compact ? 11 : 13,
      font: SANS,
    }),
  );

  // Paired takeover, each bar scaled to its own "before".
  const listTop = axisY + 62;
  const rowH = (h - listTop - 30) / TAKEOVER.length;
  const fullBar = plotW / 1.08;
  fade(ctx, ramp(t, 7.2, 7.8), () => {
    line(ctx, left, listTop - 10, right, listTop - 10, RULE);
    text(ctx, compact ? c.pairedShort : c.pairedLong, left, listTop + 7, small);
  });
  const takeoverLabels = [c.ctxChars, c.uncachedTok, c.toolCalls, c.wallTime];
  TAKEOVER.forEach((row, i) => {
    const y = listTop + 30 + i * rowH;
    const u = ramp(t, 9 + i * 0.5, 10.4 + i * 0.5);
    const value = lerp(row.before, row.after, u);
    const tint = row.after > row.before ? AMBER : TEAL;
    fade(ctx, ramp(t, 7.6 + i * 0.25, 8.2 + i * 0.25), () => {
      text(ctx, takeoverLabels[i], left, y, { color: CREAM, size: compact ? 10 : 11 });
      fade(ctx, u, () =>
        text(ctx, row.delta, right, y, { color: tint, size: 13, weight: 600, align: "right" }),
      );
      box(ctx, left, y + 6, fullBar, 8, { stroke: "rgba(157, 177, 183, 0.55)", dash: [2, 3] });
      box(ctx, left, y + 6, (fullBar * value) / row.before, 8, { fill: tint });
      text(ctx, `${row.approx ?? ""}${count(row.before)} → ${row.approx ?? ""}${count(value)}${row.unit}`, left, y + 27, {
        ...small,
        size: 10,
      });
    });
  });
}

/* 03 · Relay --------------------------------------------------------------- */

interface RelayNode {
  messy: Point;
  clean: Point;
  before: string;
  after: string;
}

// Positions are fractions of the canvas; index 0 is the human.
const RELAY: RelayNode[] = [
  { messy: { x: 0.5, y: 0.45 }, clean: { x: 0.88, y: 0.5 }, before: "Me", after: "Me" },
  { messy: { x: 0.16, y: 0.2 }, clean: { x: 0.12, y: 0.24 }, before: "Web chat", after: "Worktree A" },
  { messy: { x: 0.82, y: 0.17 }, clean: { x: 0.12, y: 0.5 }, before: "Coder A", after: "Worktree B" },
  { messy: { x: 0.86, y: 0.66 }, clean: { x: 0.12, y: 0.76 }, before: "Coder B", after: "Worktree C" },
  { messy: { x: 0.15, y: 0.7 }, clean: { x: 0.37, y: 0.5 }, before: "Raw logs", after: "Short summary" },
  { messy: { x: 0.52, y: 0.86 }, clean: { x: 0.63, y: 0.5 }, before: "Desktop HTML", after: "Review Portal" },
];
const PIPELINE: ReadonlyArray<readonly [number, number]> = [
  [1, 4],
  [2, 4],
  [3, 4],
  [4, 5],
  [5, 0],
];

/** Every handoff through one person, then the same work as a one-way pipeline. */
export function drawRelay(
  ctx: Ctx,
  { w, h, t }: Scene,
  c: CanvasCopy = part1En.aeScenes.canvas,
) {
  const tidy = ramp(t, 5, 7);
  const nodeW = Math.min(112, w * 0.205);
  const nodeH = 44;
  const narrow = nodeW < 100;
  const at = (i: number): Point => ({
    x: lerp(RELAY[i].messy.x, RELAY[i].clean.x, tidy) * w,
    y: lerp(RELAY[i].messy.y, RELAY[i].clean.y, tidy) * h,
  });
  const me = at(0);

  text(ctx, tidy < 0.5 ? c.relayBefore : c.relayAfter, 16, 24, {
    color: tidy < 0.5 ? AMBER : TEAL,
  });

  // Three slack strands between each source and the human.
  fade(ctx, 1 - tidy, () => {
    for (let i = 1; i < RELAY.length; i++) {
      const from = at(i);
      for (let strand = 0; strand < 3; strand++) {
        const bend = (strand - 1) * 74 + Math.sin(t * 0.8 + i * 2 + strand) * 14;
        const cx = (from.x + me.x) / 2 + bend * (i % 2 ? 1 : -1);
        const cy = (from.y + me.y) / 2 + bend;
        ctx.beginPath();
        ctx.moveTo(from.x, from.y);
        ctx.quadraticCurveTo(cx, cy, me.x, me.y);
        ctx.strokeStyle = "rgba(245, 196, 132, 0.34)";
        ctx.lineWidth = 1;
        ctx.stroke();
        const leg = (t * 0.42 + hash(i * 7 + strand)) % 1;
        const u = (i + strand) % 2 === 0 ? leg : 1 - leg;
        const v = 1 - u;
        const x = v * v * from.x + 2 * v * u * cx + u * u * me.x;
        const y = v * v * from.y + 2 * v * u * cy + u * u * me.y;
        box(ctx, x - 4, y - 5, 8, 10, { fill: NIGHT, stroke: AMBER });
      }
    }
  });

  // Many log lines go into the summary; one packet comes out.
  fade(ctx, ramp(t, 6.4, 7.2), () => {
    for (const [a, b] of PIPELINE) {
      const start = { x: at(a).x + nodeW / 2, y: at(a).y };
      const end = { x: at(b).x - nodeW / 2, y: at(b).y };
      link(ctx, start, end, "rgba(147, 233, 213, 0.5)", 1.5);
      const logs = b === 4;
      const packets = logs ? 7 : 1;
      for (let i = 0; i < packets; i++) {
        const p = linkPoint(start, end, (t * 0.45 + i / packets + a * 0.13) % 1);
        if (logs) dot(ctx, p.x, p.y, 1.7, DIM);
        else box(ctx, p.x - 5, p.y - 4, 10, 8, { fill: TEAL });
      }
    }
  });

  const nodeLabel = (value: string, p: Point, alpha: number) =>
    fade(ctx, alpha, () => {
      const words = narrow ? value.split(" ") : [value];
      words.forEach((word, k) =>
        text(ctx, word, p.x, p.y + 4 + (k - (words.length - 1) / 2) * 13, {
          color: CREAM,
          size: narrow ? 10 : 11,
          align: "center",
        }),
      );
    });
  const relayBeforeLabels = [c.me, c.webChat, "Coder A", "Coder B", c.rawLogs, c.desktopHtml];
  const relayAfterLabels = [c.me, "Worktree A", "Worktree B", "Worktree C", c.shortSummary, c.reviewPortal];
  RELAY.forEach((_node, i) => {
    const p = at(i);
    const human = i === 0;
    box(ctx, p.x - nodeW / 2, p.y - nodeH / 2, nodeW, nodeH, {
      fill: PANEL,
      stroke: human ? AMBER : tidy > 0.5 ? TEAL : DIM,
      width: human ? 2 : 1,
    });
    if (human) {
      nodeLabel(relayBeforeLabels[i], p, 1);
    } else {
      nodeLabel(relayBeforeLabels[i], p, 1 - span(tidy, 0.3, 0.5));
      nodeLabel(relayAfterLabels[i], p, span(tidy, 0.5, 0.7));
    }
  });

  fade(ctx, ramp(t, 7.4, 8.2), () => {
    const summary = at(4);
    const portal = at(5);
    const noteY = summary.y + nodeH / 2 + 18;
    const note = { color: DIM, size: 10, align: "center" as const };
    text(ctx, c.fullLogsDisk1, summary.x, noteY, note);
    text(ctx, c.fullLogsDisk2, summary.x, noteY + 13, note);
    text(ctx, c.iDecide, me.x, noteY, { ...note, color: AMBER });
    text(ctx, c.tailnetOnly, portal.x, portal.y - nodeH / 2 - 12, { ...note, color: TEAL });

    // Each new artifact pushes the previous card into retirement.
    const cycle = 2.4;
    const push = ramp((t % cycle) / cycle, 0, 0.35);
    const cardH = 30;
    for (let k = -1; k < 3; k++) {
      const slot = k + push;
      const retired = slot > 0.9;
      const alpha = (k === -1 ? push : k === 2 ? 1 - push : 1) * (retired ? 0.6 : 1);
      const y = portal.y + nodeH / 2 + 14 + slot * (cardH + 6);
      fade(ctx, alpha, () => {
        box(ctx, portal.x - nodeW / 2, y, nodeW, cardH, {
          fill: PANEL,
          stroke: retired ? RULE : TEAL,
        });
        text(ctx, retired ? c.retired : "SHA-256", portal.x, y + 19, {
          color: retired ? DIM : CREAM,
          size: 10,
          align: "center",
        });
      });
    }
  });
}

/* 04 · Regression bench ---------------------------------------------------- */

// Illustrative scores: three baseline runs and one candidate run per spec.
const SPECS = [
  { runs: [0.76, 0.69, 0.72], candidate: 0.71 },
  { runs: [0.55, 0.6, 0.62], candidate: 0.58 },
  { runs: [0.85, 0.79, 0.82], candidate: 0.8 },
  { runs: [0.63, 0.69, 0.67], candidate: 0.66 },
  { runs: [0.78, 0.73, 0.71], candidate: 0.74 },
  { runs: [0.61, 0.65, 0.59], candidate: 0.4 },
  { runs: [0.83, 0.86, 0.8], candidate: 0.85 },
  { runs: [0.74, 0.68, 0.7], candidate: 0.69 },
].map((spec) => ({
  ...spec,
  low: Math.min(...spec.runs),
  high: Math.max(...spec.runs),
}));
const FLAGGED_SINGLE = SPECS.filter((s) => s.candidate < s.runs[0]).length;
const FLAGGED_BAND = SPECS.filter((s) => s.candidate < s.low).length;

/** One run flags noise; a three-run band leaves only the real drop. */
export function drawBench(
  ctx: Ctx,
  { w, h, t }: Scene,
  c: CanvasCopy = part1En.aeScenes.canvas,
) {
  const compact = w < 460;
  const pad = compact ? 14 : 24;
  const top = 74;
  const bottom = h * 0.66;
  const colW = (w - pad * 2) / SPECS.length;
  const yOf = (score: number) => lerp(bottom, top, (score - 0.34) / 0.56);
  const banded = ramp(t, 6.6, 7.8);
  const blind = ramp(t, 9.2, 9.9);
  const isZh = c.benchTitle !== part1En.aeScenes.canvas.benchTitle;

  text(ctx, c.benchTitle, pad, 24, small);
  fade(ctx, ramp(t, 2.4, 3), () =>
    text(
      ctx,
      isZh
        ? `${SPECS.length} 項中有 ${banded > 0.5 ? FLAGGED_BAND : FLAGGED_SINGLE} 項被標為退步`
        : `${banded > 0.5 ? FLAGGED_BAND : FLAGGED_SINGLE} of ${SPECS.length} flagged as regressions`,
      pad,
      46,
      { color: banded > 0.5 ? TEAL : RED, size: 15, font: SANS, weight: 600 },
    ),
  );

  SPECS.forEach((spec, i) => {
    const x = pad + colW * (i + 0.5);
    line(ctx, x, top - 6, x, bottom + 6, "rgba(157, 177, 183, 0.13)");
    text(ctx, `S${i + 1}`, x, bottom + 22, { ...small, size: 10, align: "center" });

    const yHigh = yOf(spec.high);
    const yLow = yOf(spec.low);
    fade(ctx, banded, () => {
      const height = (yLow - yHigh + 12) * banded;
      box(ctx, x - colW * 0.34, (yHigh + yLow - height) / 2, colW * 0.68, height, {
        fill: "rgba(147, 233, 213, 0.17)",
        stroke: "rgba(147, 233, 213, 0.6)",
      });
    });

    spec.runs.forEach((run, k) => {
      const from = k === 0 ? 0.3 + i * 0.09 : 4.6 + (k - 1) * 0.9 + i * 0.06;
      const u = ramp(t, from, from + 0.6);
      fade(ctx, u, () =>
        ring(ctx, x - colW * 0.16, lerp(top - 20, yOf(run), u), compact ? 3 : 3.8, CREAM),
      );
    });

    const real = spec.candidate < spec.low;
    const suspicious = spec.candidate < spec.runs[0];
    const alarm = suspicious ? (real ? 1 : 1 - banded) * ramp(t, 2.2, 2.8) : 0;
    const cx = x + colW * 0.16;
    const cy = yOf(spec.candidate);
    fade(ctx, alarm, () => ring(ctx, cx, cy, 10, RED));
    if (real) {
      fade(ctx, banded, () => line(ctx, cx, yLow + 8, cx, cy - 12, RED, 1.5, [3, 3]));
    }
    fade(ctx, ramp(t, 1.3 + i * 0.09, 1.9 + i * 0.09), () =>
      dot(ctx, cx, cy, compact ? 3.6 : 4.4, alarm > 0.5 ? RED : AMBER),
    );
  });

  // Legend first, then the blind grading strip in the same place.
  const stripY = bottom + 38;
  const stripH = h - stripY - 30;
  text(ctx, c.schematic, w - pad, h - 11, { ...small, size: 10, align: "right" });
  fade(ctx, 1 - blind, () => {
    ring(ctx, pad + 5, stripY + 14, 3.8, CREAM);
    text(ctx, c.baselineRun, pad + 18, stripY + 18, small);
    dot(ctx, pad + 5, stripY + 35, 4.4, AMBER);
    text(ctx, c.candidateRun, pad + 18, stripY + 39, small);
  });
  fade(ctx, blind, () => {
    const cardW = (w - pad * 2 - 14) / 2;
    const reveal = ramp(t, 11.9, 12.5);
    [c.baselineRun, c.candidateRun].forEach((arm, i) => {
      const x = pad + i * (cardW + 14);
      box(ctx, x, stripY, cardW, stripH, { fill: PANEL, stroke: RULE });
      fade(ctx, 1 - reveal, () =>
        text(ctx, i === 0 ? c.answerX : c.answerY, x + 12, stripY + 20, {
          color: CREAM,
          size: 12,
        }),
      );
      fade(ctx, reveal, () =>
        text(ctx, arm, x + 12, stripY + 20, { color: i === 0 ? CREAM : AMBER, size: 12 }),
      );
      for (let k = 0; k < 3; k++) {
        const y = stripY + 34 + k * ((stripH - 38) / 3);
        const start = 10 + k * 0.4 + i * 0.2;
        const length = (cardW - 48) * (0.6 + hash(k + i * 5) * 0.4);
        line(ctx, x + 12, y, x + 12 + length, y, RULE, 3);
        fade(ctx, ramp(t, start, start + 0.4), () => check(ctx, x + cardW - 22, y));
      }
    });
    text(ctx, reveal > 0.5 ? c.namesShown : c.namesHidden, pad, h - 11, {
      color: TEAL,
      size: 10,
    });
  });
}

/* 05 · Verification speed -------------------------------------------------- */

const SUITE_BEFORE = 337;
const SUITE_AFTER = 95;
const RACE_START = 0.4;
const RACE_LENGTH = 10; // the 337 s run plays in ten seconds
const REMOVED = 2908;
const ADDED = 33;

interface Block {
  start: number;
  size: number;
}

function partition(seed: number, parts: number, total: number): Block[] {
  const weights = Array.from({ length: parts }, (_, i) => 0.5 + hash(seed + i));
  const sum = weights.reduce((a, b) => a + b, 0);
  let start = 0;
  return weights.map((weight) => {
    const block = { start, size: (weight / sum) * total };
    start += block.size;
    return block;
  });
}
const SERIAL_BLOCKS = partition(3, 20, SUITE_BEFORE);
const WORKER_BLOCKS = [95, 91, 88, 93].map((total, i) => partition(50 + i * 11, 5, total));
const SCANS = [
  { seconds: 9.2, tint: AMBER, label: "9.2 s" },
  { seconds: 1.8, tint: TEAL, label: "1.8 s, removed lines included" },
];

/** One worker against four on the same clock, then scan time and lines removed. */
export function drawRace(
  ctx: Ctx,
  { w, h, t }: Scene,
  c: CanvasCopy = part1En.aeScenes.canvas,
) {
  const compact = w < 460;
  const pad = compact ? 14 : 22;
  const trackW = w - pad * 2;
  const seconds = span(t, RACE_START, RACE_START + RACE_LENGTH) * SUITE_BEFORE;
  const xOf = (s: number) => pad + (s / SUITE_BEFORE) * trackW;

  text(ctx, c.fullSuite, pad, 24, small);
  text(ctx, `${Math.round(seconds)} s`, w - pad, 32, {
    color: CREAM,
    size: 26,
    font: SERIF,
    align: "right",
  });

  const lane = (blocks: Block[], y: number, height: number, tint: string) => {
    box(ctx, pad, y, trackW, height, { fill: TRACK });
    for (const block of blocks) {
      const done = Math.min(block.size, seconds - block.start);
      if (done <= 0) break;
      const width = Math.max(1, (done / SUITE_BEFORE) * trackW - 1.5);
      box(ctx, xOf(block.start) + 0.75, y, width, height, {
        fill: done < block.size - 0.01 ? CREAM : tint,
      });
    }
  };

  const serialY = 62;
  const serialH = h * 0.085;
  text(ctx, c.before1w, pad, serialY - 8, { color: CREAM });
  lane(SERIAL_BLOCKS, serialY, serialH, AMBER);

  const poolY = serialY + serialH + 30;
  const laneH = h * 0.048;
  const poolH = 4 * (laneH + 4) - 4;
  text(ctx, c.after4w, pad, poolY - 8, { color: CREAM });
  WORKER_BLOCKS.forEach((blocks, i) => lane(blocks, poolY + i * (laneH + 4), laneH, TEAL));

  const axisY = poolY + poolH + 12;
  line(ctx, pad, axisY, w - pad, axisY, RULE);
  [0, SUITE_AFTER, 200, SUITE_BEFORE].forEach((s) =>
    text(ctx, s === 0 ? "0" : `${s} s`, xOf(s), axisY + 15, {
      ...small,
      size: 10,
      align: s === 0 ? "left" : s === SUITE_BEFORE ? "right" : "center",
    }),
  );
  if (seconds > 0 && seconds < SUITE_BEFORE) {
    line(ctx, xOf(seconds), serialY - 3, xOf(seconds), axisY, "rgba(247, 237, 224, 0.55)");
  }
  if (seconds >= SUITE_AFTER) {
    const x = xOf(SUITE_AFTER);
    const y = poolY + poolH / 2;
    line(ctx, x, poolY - 4, x, axisY, TEAL, 1.5);
    text(ctx, c.done95, x + 10, y - 2, { color: TEAL, size: 14, font: SANS, weight: 600 });
    text(ctx, compact ? c.readyShort : c.readyLong, x + 10, y + 15, {
      color: DIM,
      size: 11,
      font: SANS,
    });
  }
  fade(ctx, ramp(t, 10.5, 11), () =>
    text(ctx, c.faster35, w - pad, poolY - 8, {
      color: TEAL,
      size: 12,
      weight: 600,
      align: "right",
    }),
  );

  // Security scan, both runs on one axis at three times real speed.
  const scanY = axisY + 50;
  const scanned = Math.max(0, t - 11.4) * 3;
  const scanScale = trackW / 9.2;
  text(ctx, c.secScan, pad, scanY - 8, small);
  const scanLabels = ["9.2 s", c.scanAfter];
  SCANS.forEach((run, i) => {
    const y = scanY + i * 18;
    box(ctx, pad, y, trackW, 12, { fill: TRACK });
    box(ctx, pad, y, Math.min(scanned, run.seconds) * scanScale, 12, { fill: run.tint });
    if (scanned < run.seconds) return;
    const inside = i === 0;
    text(ctx, scanLabels[i], pad + run.seconds * scanScale + (inside ? -6 : 8), y + 9.5, {
      color: inside ? NIGHT : CREAM,
      size: 10,
      weight: 600,
      align: inside ? "right" : "left",
    });
  });

  const diffY = scanY + 66;
  const diff = ramp(t, 15.2, 17);
  const perLine = trackW / (REMOVED + ADDED);
  text(ctx, c.unusedCode, pad, diffY - 8, small);
  box(ctx, pad, diffY, trackW, 13, { fill: TRACK });
  box(ctx, pad, diffY, REMOVED * perLine * diff, 13, { fill: RED });
  fade(ctx, span(diff, 0, 0.2), () =>
    text(ctx, `−${count(REMOVED * diff)} ${c.removedCount}`, pad, diffY + 29, { color: RED }),
  );
  fade(ctx, ramp(t, 16.8, 17.2), () => {
    box(ctx, pad + REMOVED * perLine, diffY, ADDED * perLine, 13, { fill: TEAL });
    text(ctx, `+${ADDED} ${c.addedCount}`, w - pad, diffY + 29, { color: TEAL, align: "right" });
  });
}
