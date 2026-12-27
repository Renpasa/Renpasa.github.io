import { useMemo } from "react";
import { testbedVisualZh } from "../i18n/testbedVisualZh";
import { useLocaleStore } from "../store/useLocaleStore";
import StoryStage, { type StoryPhase } from "./StoryStage";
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
  linkPoint,
  paragraph,
  ramp,
  span,
  text,
} from "../lib/canvasKit";

const TEAL = "#93e9d5";
const AMBER = "#f5c484"; // tokens
const RED = "#f08d7e";
const CREAM = "#f7ede0";
const DIM = "#9db1b7";
const BODY = "#c3d0d4";
const RULE = "rgba(157, 177, 183, 0.2)";
/** Background of the dark stage. */
const STAGE = "#101b27";
const NIGHT = "#0c151f";

/* Copy ---------------------------------------------------------------------- */

const COPY = {
  eyebrow: "How the testbed works",
  title: "ASpot, avalon-ai, and WP as one delivery testbed",
  intro:
    "ASpot, avalon-ai, and wealth-path-spa began as side projects. I used them to test which parts of a large AI coding factory still hold up for one developer on a tight token budget.",
  stageTitle: "Factory testbed",
  description:
    "Animated story in four steps. First, three side projects are drawn: ASpot, a photo-spot map; avalon-ai, a browser game of Avalon with Gemini seats; and wealth-path-spa, a 600-month simulator. I began with Google's coding agent Jules (100 daily sessions on Pro before it wound down), moved to a scheduled upkeep loop, and then studied pstack (an open-source agent skill pack). Second, two rows compare supply: pstack has many real users reporting bugs and a large token budget, while one developer has few users and a small quota that runs out. Third, cheap local and CI checks catch issues before spending agent tokens, and the resulting pull requests are listed by repo. Fourth, what each repo ships and shares: all three stacks sit above a shared delivery harness covering Docker on ASpot plus CI, tests, and readable pull requests across all three repos.",
  phases: [
    {
      label: "Three side projects become a testbed",
      caption:
        "Started on Google's coding agent Jules (100 daily sessions on Pro). When that perk wound down, I moved to a scheduled upkeep loop and studied pstack's AI Factory on real repos.",
    },
    {
      label: "What pstack has and I don't",
      caption:
        "Real users find pstack's bugs all day, and it has tokens for fleets of agents. I have few users and a tight cap, so a straight copy burns quota fast.",
    },
    {
      label: "Cheap checks first, tokens last",
      caption:
        "Local environments, single-pass CI, and unit tests catch bad changes cheaply before spending agent tokens on reviews or fixes.",
    },
    {
      label: "One reusable delivery harness",
      caption:
        "Three different stacks—a full-stack map app, a state-machine game, and a client-only financial simulator—all run through the same CI, test, and readable-PR rails (plus Docker on ASpot).",
    },
  ],
  canvas: {
    /** Order everywhere: ASpot, avalon-ai, wealth-path-spa. */
    apps: [
      {
        name: "ASpot",
        short: "ASpot",
        about: "A map of photo spots, with tips for each shot",
        stack: "React/TS, Express, Prisma, PostgreSQL, Docker Compose",
      },
      {
        name: "avalon-ai",
        short: "avalon",
        about: "Browser Avalon with Gemini in the AI seats",
        stack: "Seat-scoped prompts, deterministic rules engine",
      },
      {
        name: "wealth-path-spa",
        short: "wealth",
        about: "A FIRE simulator that runs 600 months ahead",
        stack: "Runs entirely in the browser",
      },
    ],
    art: {
      rules: "rules engine",
      income: "passive income",
      expenses: "expenses",
      firstMonth: "0",
      lastMonth: "600 months",
      month: "month {n}",
    },
    start: {
      heading: "Hobby apps",
      testbed: "one testbed",
      methods: "How the work was run",
      steps: [
        { name: "Jules (Google)", note: "100/day on Pro, before it wound down" },
        { name: "Scheduled upkeep loop", note: "regular maintenance across repos" },
        { name: "pstack AI Factory", note: "open-source agent skill pack, tested locally" },
      ],
    },
    gap: {
      heading: "Same machinery, different supply",
      headingShort: "Same machinery",
      illustrative: "illustration, not measured",
      illustrativeShort: "illustrative",
      columns: ["Real users", "Agents", "Token budget"],
      columnsShort: ["Users", "Agents", "Tokens"],
      rows: [
        {
          name: "pstack's factory",
          note: "Users keep finding bugs, so the fleet always has real work.",
          budget: "room for a fleet",
        },
        {
          name: "One developer",
          note: "Few users, few reports. The agents go looking for work instead.",
          budget: "tight cap",
        },
      ],
      spent: "quota gone",
      closing: "Copied as is, it burns my quota hunting unreported bugs.",
    },
    checks: {
      heading: "What each change passes through",
      stopped: "red: stopped before an agent sees it",
      stations: [
        { name: "Docker", short: "Docker", note: "Compose with Postgres 15" },
        { name: "CI", short: "CI", note: "one pass, latest push wins" },
        { name: "Tests", short: "Tests", note: "unit and contract" },
        { name: "Agent", short: "Agent", note: "tokens start here" },
        { name: "PR", short: "PR", note: "read by a person" },
      ],
      noTokens: "no tokens spent",
      tokens: "tokens",
      /** `cut` marks the delete-first upkeep PRs. */
      pulls: [
        [
          { id: "#43", what: "?spot= links open the right spot", cut: false },
          { id: "#44", what: "Detail panel for the selected spot", cut: false },
          { id: "#52", what: "Comments −63%, concise docs added", cut: true },
        ],
        [
          { id: "#6", what: "Lake result stays with its holder", cut: false },
          { id: "#8", what: "Assassin and target checks enforced", cut: false },
          { id: "#13", what: "Comments trimmed, concise docs + ADRs", cut: true },
        ],
        [
          { id: "#24", what: "Fixed installments no longer inflate", cut: false },
          { id: "#22", what: "Comments −59%, docs + 3 ADRs added", cut: true },
        ],
      ],
      closing: "Catch cheap bugs deterministically, spend tokens where they count.",
    },
    audit: {
      heading: "What each repo ships and shares",
      verdicts: [
        {
          status: "Full-stack skeleton",
          body: "React map UI, ?spot= deep links, Express/Prisma API, and Postgres 15 via Compose.",
        },
        {
          status: "Deterministic rules",
          body: "Hidden-role state machine, seat-scoped prompts, and contract-tested game phases.",
        },
        {
          status: "Client-only simulation",
          body: "600-month browser projection, CSV import, and fixed-installment loan math.",
        },
      ],
      harness: "Delivery harness",
      rails: ["Docker", "CI", "Tests", "Readable PRs"],
      noDatabase: "no database to run",
      closing: "Three different stacks, one repeatable delivery harness.",
    },
  },
};

type CanvasCopy = typeof COPY.canvas;

const DURATION = 34;
const PHASE_TIMINGS = [
  { start: 0, still: 8.2 },
  { start: 9, still: 16.2 },
  { start: 17, still: 25.2 },
  { start: 26, still: 33.5 },
] as const;

/* Shared pieces --------------------------------------------------------------- */

interface Area {
  x: number;
  y: number;
  w: number;
  h: number;
}

const isCompact = (w: number) => w < 640;
const padOf = (w: number) => (isCompact(w) ? 14 : 24);

function heading(ctx: Ctx, value: string, x: number, y: number) {
  text(ctx, value, x, y, { color: TEAL, size: 12 });
}

function closingLine(ctx: Ctx, { w, h }: Scene, value: string, alpha: number) {
  const compact = isCompact(w);
  fade(ctx, alpha, () =>
    paragraph(ctx, value, padOf(w), compact ? h - 36 : h - 18, w - padOf(w) * 2, 21, {
      color: CREAM,
      size: compact ? 16 : 20,
      font: SERIF,
    }),
  );
}

const inside = (pointer: Point | null, area: Area) =>
  pointer !== null &&
  pointer.x >= area.x &&
  pointer.x <= area.x + area.w &&
  pointer.y >= area.y &&
  pointer.y <= area.y + area.h;

/** Where each app's drawing and text sit. Steps 1 and 4 share this layout. */
function appSlots(w: number) {
  const pad = padOf(w);
  if (isCompact(w)) {
    return [0, 1, 2].map((i) => {
      const y = 42 + i * 102;
      return {
        art: { x: pad, y, w: 106, h: 84 },
        copy: { x: pad + 118, y: y + 11, w: w - pad * 2 - 118 },
      };
    });
  }
  const gap = 28;
  const colW = (w - pad * 2 - gap * 2) / 3;
  return [0, 1, 2].map((i) => {
    const x = pad + i * (colW + gap);
    return { art: { x, y: 44, w: colW, h: 168 }, copy: { x, y: 238, w: colW } };
  });
}

/** `labels` turns off the captions inside a drawing when something is laid over it. */
type Portrait = (ctx: Ctx, area: Area, u: number, scene: Scene, c: CanvasCopy, labels: boolean) => void;

/* Portrait 1: a contour map with photo spots ------------------------------------ */

const HILLS = [
  { x: 0.34, y: 0.6, rings: 5, seed: 1 },
  { x: 0.84, y: 0.28, rings: 3, seed: 4 },
];
const SPOTS = [
  { x: 0.3, y: 0.56 },
  { x: 0.56, y: 0.42 },
  { x: 0.13, y: 0.36 },
  { x: 0.82, y: 0.34 },
  { x: 0.72, y: 0.84 },
];
const OPEN_SPOT = 1;

function pin(ctx: Ctx, x: number, y: number, r: number, color: string) {
  ctx.beginPath();
  ctx.arc(x, y - r * 2, r, Math.PI * 0.85, Math.PI * 0.15);
  ctx.lineTo(x, y);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
  dot(ctx, x, y - r * 2, r * 0.38, STAGE);
}

const drawSpotMap: Portrait = (ctx, area, u, { t }) => {
  ctx.save();
  ctx.beginPath();
  ctx.rect(area.x, area.y, area.w, area.h);
  ctx.clip();
  box(ctx, area.x, area.y, area.w, area.h, { fill: "rgba(147, 233, 213, 0.05)" });

  const steps = 64;
  const reach = Math.ceil(ramp(u, 0, 0.7) * steps);
  ctx.strokeStyle = "rgba(147, 233, 213, 0.34)";
  ctx.lineWidth = 1;
  for (const hill of HILLS) {
    for (let ring = 0; ring < hill.rings; ring++) {
      const r = area.h * (0.12 + ring * 0.13);
      ctx.beginPath();
      for (let i = 0; i <= reach; i++) {
        const a = (i / steps) * Math.PI * 2;
        const wobble = 1 + 0.13 * Math.sin(a * 3 + hill.seed + ring * 0.35) + 0.07 * Math.sin(a * 5 + ring);
        ctx.lineTo(
          area.x + hill.x * area.w + Math.cos(a) * r * wobble * 1.25,
          area.y + hill.y * area.h + Math.sin(a) * r * wobble,
        );
      }
      ctx.stroke();
    }
  }

  // The road between the hills.
  const road = ramp(u, 0.2, 0.8);
  ctx.beginPath();
  for (let i = 0; i <= 40 * road; i++) {
    const p = i / 40;
    ctx.lineTo(area.x + p * area.w, area.y + area.h * (0.94 - 0.62 * p + 0.1 * Math.sin(p * 9)));
  }
  ctx.strokeStyle = "rgba(247, 237, 224, 0.4)";
  ctx.lineWidth = 2;
  ctx.stroke();

  // The open spot and its line of sight.
  const eye = { x: area.x + SPOTS[OPEN_SPOT].x * area.w, y: area.y + SPOTS[OPEN_SPOT].y * area.h };
  const aim = -0.45 + 0.3 * Math.sin(t * 0.7);
  const sight = area.h * 0.62;
  fade(ctx, ramp(u, 0.75, 1), () => {
    const glow = ctx.createRadialGradient(eye.x, eye.y, 0, eye.x, eye.y, sight);
    glow.addColorStop(0, "rgba(245, 196, 132, 0.55)");
    glow.addColorStop(1, "rgba(245, 196, 132, 0)");
    ctx.beginPath();
    ctx.moveTo(eye.x, eye.y);
    ctx.arc(eye.x, eye.y, sight, aim - 0.38, aim + 0.38);
    ctx.closePath();
    ctx.fillStyle = glow;
    ctx.fill();
  });
  SPOTS.forEach((spot, i) => {
    const land = ramp(u, 0.45 + i * 0.08, 0.65 + i * 0.08);
    const r = area.h < 100 ? 4 : 6;
    fade(ctx, land, () =>
      pin(
        ctx,
        area.x + spot.x * area.w,
        area.y + spot.y * area.h - (1 - land) * 14,
        i === OPEN_SPOT ? r * 1.3 : r,
        i === OPEN_SPOT ? AMBER : TEAL,
      ),
    );
  });
  ctx.restore();
};

/* Portrait 2: a table where each seat holds its own secret ------------------------ */

const SEATS = 7;
/** Seat pairs that suspect each other, shown one after another. */
const SUSPICIONS = [
  [1, 4],
  [6, 2],
  [0, 3],
  [5, 1],
  [2, 0],
  [4, 6],
];

const drawTable: Portrait = (ctx, area, u, { t, pointer }, c) => {
  const small = area.h < 100;
  const cx = area.x + area.w / 2;
  const cy = area.y + area.h / 2;
  const rx = Math.min(area.w * 0.4, area.h * 0.78);
  const ry = area.h * 0.37;
  const seatR = small ? 4.5 : 8;
  const seats = Array.from({ length: SEATS }, (_, i) => {
    const a = Math.PI / 2 + (i / SEATS) * Math.PI * 2;
    return { x: cx + Math.cos(a) * rx, y: cy + Math.sin(a) * ry, a };
  });

  ctx.beginPath();
  ctx.ellipse(cx, cy, rx * 0.8, ry * 0.76, 0, 0, Math.PI * 2 * ramp(u, 0, 0.5));
  ctx.strokeStyle = "rgba(157, 177, 183, 0.5)";
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // The human sits at seat 0. AI seats take turns, and each sees only its own light.
  let active = 1 + (Math.floor(t / 1.1) % (SEATS - 1));
  if (pointer && inside(pointer, area)) {
    active = seats.reduce(
      (best, seat, i) =>
        Math.hypot(seat.x - pointer.x, seat.y - pointer.y) <
        Math.hypot(seats[best].x - pointer.x, seats[best].y - pointer.y)
          ? i
          : best,
      0,
    );
  }
  fade(ctx, ramp(u, 0.75, 1), () => {
    const seat = seats[active];
    const aim = Math.atan2(cy - seat.y, cx - seat.x);
    const reach = ry * 1.05;
    const glow = ctx.createRadialGradient(seat.x, seat.y, 0, seat.x, seat.y, reach);
    glow.addColorStop(0, "rgba(147, 233, 213, 0.5)");
    glow.addColorStop(1, "rgba(147, 233, 213, 0)");
    ctx.beginPath();
    ctx.moveTo(seat.x, seat.y);
    ctx.arc(seat.x, seat.y, reach, aim - 0.42, aim + 0.42);
    ctx.closePath();
    ctx.fillStyle = glow;
    ctx.fill();

    const beat = t / 1.4;
    const [from, to] = SUSPICIONS[Math.floor(beat) % SUSPICIONS.length];
    fade(ctx, Math.sin((beat % 1) * Math.PI), () =>
      line(ctx, seats[from].x, seats[from].y, seats[to].x, seats[to].y, RED, 1.3, [4, 4]),
    );
  });

  // Rules engine in the middle, with the five missions above its name.
  fade(ctx, ramp(u, 0.35, 0.6), () => {
    const boxW = small ? 34 : 94;
    const boxH = small ? 14 : 36;
    box(ctx, cx - boxW / 2, cy - boxH / 2, boxW, boxH, { fill: STAGE, stroke: DIM });
    const step = small ? 5.5 : 12;
    for (let i = 0; i < 5; i++) {
      const color = i < Math.floor(t / 1.6) % 6 ? TEAL : "rgba(157, 177, 183, 0.4)";
      dot(ctx, cx + (i - 2) * step, small ? cy : cy - 7, small ? 1.6 : 2.6, color);
    }
    if (!small) text(ctx, c.art.rules, cx, cy + 11, { color: CREAM, size: 10, align: "center" });
  });

  seats.forEach((seat, i) => {
    fade(ctx, ramp(u, 0.3 + i * 0.05, 0.5 + i * 0.05), () => {
      const cardW = small ? 5 : 10;
      const cardH = small ? 7 : 14;
      const gap = seatR + (small ? 7 : 12);
      box(ctx, seat.x + Math.cos(seat.a) * gap - cardW / 2, seat.y + Math.sin(seat.a) * gap - cardH / 2, cardW, cardH, {
        fill: i === active ? AMBER : "#4b5f6b",
      });
      dot(ctx, seat.x, seat.y, seatR, i === 0 ? CREAM : TEAL);
      if (i !== 0) dot(ctx, seat.x, seat.y, seatR - 1.6, i === active ? TEAL : STAGE);
    });
  });
};

/* Portrait 3: 600 months of income against expenses -------------------------------- */

const MONTHS = 600;
/** Example household: salary 95k, spending 45k rising 2% a year, assets earning 4.3%. */
const PROJECTION = (() => {
  const income = new Float32Array(MONTHS + 1);
  const expenses = new Float32Array(MONTHS + 1);
  let assets = 1_200_000;
  for (let month = 0; month <= MONTHS; month++) {
    expenses[month] = 45_000 * 1.00165 ** month;
    income[month] = assets * 0.0035;
    assets += income[month] + 95_000 - expenses[month];
  }
  return { income, expenses, top: Math.max(income[MONTHS], expenses[MONTHS]) };
})();
const FREEDOM = PROJECTION.income.findIndex((value, month) => value >= PROJECTION.expenses[month]);

const drawProjection: Portrait = (ctx, area, u, { pointer }, c, labels) => {
  const small = area.h < 100;
  const base = area.y + area.h - (small ? 4 : 20);
  const xOf = (month: number) => area.x + (month / MONTHS) * area.w;
  const yOf = (value: number) => base - (value / PROJECTION.top) * (base - area.y - 6);
  const now = Math.floor(ramp(u, 0.1, 0.95) * MONTHS);

  line(ctx, area.x, base, area.x + area.w, base, DIM);
  for (let month = 0; month <= MONTHS; month += 60) {
    line(ctx, xOf(month), base, xOf(month), base - (month % 120 === 0 ? 6 : 3), DIM);
  }

  if (now > FREEDOM) {
    ctx.beginPath();
    for (let month = FREEDOM; month <= now; month += 5) ctx.lineTo(xOf(month), yOf(PROJECTION.income[month]));
    for (let month = now; month >= FREEDOM; month -= 5) ctx.lineTo(xOf(month), yOf(PROJECTION.expenses[month]));
    ctx.closePath();
    ctx.fillStyle = "rgba(147, 233, 213, 0.14)";
    ctx.fill();
  }
  const curve = (values: Float32Array, color: string) => {
    ctx.beginPath();
    for (let month = 0; month <= now; month += 5) ctx.lineTo(xOf(month), yOf(values[month]));
    ctx.strokeStyle = color;
    ctx.lineWidth = small ? 1.6 : 2.2;
    ctx.lineJoin = "round";
    ctx.stroke();
  };
  curve(PROJECTION.expenses, RED);
  curve(PROJECTION.income, TEAL);

  if (now > FREEDOM) {
    const y = yOf(PROJECTION.income[FREEDOM]);
    line(ctx, xOf(FREEDOM), y, xOf(FREEDOM), base, AMBER, 1, [3, 3]);
    dot(ctx, xOf(FREEDOM), y, small ? 3 : 4.5, AMBER);
  }
  if (small || !labels) return;

  const label = { size: 10.5 };
  text(ctx, c.art.firstMonth, area.x, base + 15, { ...label, color: DIM });
  text(ctx, c.art.lastMonth, area.x + area.w, base + 15, { ...label, color: DIM, align: "right" });
  fade(ctx, ramp(u, 0.8, 1), () => {
    text(ctx, c.art.income, xOf(440) - 10, yOf(PROJECTION.income[440]) - 4, { ...label, color: TEAL, align: "right" });
    text(ctx, c.art.expenses, area.x + area.w, yOf(PROJECTION.expenses[540]) + 18, {
      ...label,
      color: RED,
      align: "right",
    });
  });
  if (pointer && u === 1 && inside(pointer, area)) {
    const month = Math.round(((pointer.x - area.x) / area.w) * MONTHS);
    line(ctx, pointer.x, area.y, pointer.x, base, "rgba(247, 237, 224, 0.45)", 1, [3, 3]);
    dot(ctx, pointer.x, yOf(PROJECTION.income[month]), 3, TEAL);
    dot(ctx, pointer.x, yOf(PROJECTION.expenses[month]), 3, RED);
    text(ctx, c.art.month.replace("{n}", String(month)), area.x + area.w / 2, base + 15, {
      ...label,
      color: CREAM,
      align: "center",
    });
  }
};

const PORTRAITS = [drawSpotMap, drawTable, drawProjection];

/* Step 1: three apps, and the three ways of working on them ------------------------- */

type Glyph = (ctx: Ctx, area: Area, u: number, t: number) => void;

/** One hundred sessions. */
const drawSessions: Glyph = (ctx, area, u) => {
  const step = area.w / 10;
  const lit = Math.round(u * 100);
  for (let i = 0; i < 100; i++) {
    box(ctx, area.x + (i % 10) * step, area.y + Math.floor(i / 10) * step, step * 0.6, step * 0.6, {
      fill: i < lit ? TEAL : RULE,
    });
  }
};

/** A loop that keeps visiting the three repos. */
const drawCareLoop: Glyph = (ctx, area, u, t) => {
  const cx = area.x + area.w / 2;
  const cy = area.y + area.h / 2;
  const r = area.w * 0.4;
  ctx.beginPath();
  ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * u);
  ctx.strokeStyle = "rgba(147, 233, 213, 0.6)";
  ctx.lineWidth = 1.5;
  ctx.stroke();
  const turn = (t * 0.28) % 1;
  for (let i = 0; i < 3; i++) {
    const a = -Math.PI / 2 + (i / 3) * Math.PI * 2;
    const since = (turn - i / 3 + 1) % 1;
    dot(ctx, cx + Math.cos(a) * r, cy + Math.sin(a) * r, 5.5 * u, STAGE);
    dot(ctx, cx + Math.cos(a) * r, cy + Math.sin(a) * r, 4 * u, since < 0.2 ? TEAL : DIM);
  }
  const a = -Math.PI / 2 + turn * Math.PI * 2;
  dot(ctx, cx + Math.cos(a) * r, cy + Math.sin(a) * r, 2.6 * u, CREAM);
};

/** An assembly line, dashed because it is somebody else's design. */
const drawFactoryPlan: Glyph = (ctx, area, u, t) => {
  const beltY = area.y + area.h * 0.76;
  line(ctx, area.x, beltY, area.x + area.w * u, beltY, AMBER, 1.4);
  const step = area.w / 3;
  for (let i = 0; i < 3; i++) {
    const tall = area.h * [0.3, 0.46, 0.36][i];
    fade(ctx, ramp(u, 0.2 + i * 0.2, 0.6 + i * 0.2), () =>
      box(ctx, area.x + i * step + 2, beltY - 14 - tall, step - 4, tall, { stroke: AMBER, dash: [3, 2] }),
    );
  }
  for (let i = 0; i < 3; i++) {
    const p = (t * 0.16 + i / 3) % 1;
    fade(ctx, u * Math.min(1, 6 * p, 6 * (1 - p)), () =>
      box(ctx, area.x + p * (area.w - 6), beltY - 8, 6, 6, { fill: CREAM }),
    );
  }
};

const GLYPHS = [drawSessions, drawCareLoop, drawFactoryPlan];

function drawStart(ctx: Ctx, scene: Scene, c: CanvasCopy) {
  const { w, t } = scene;
  const compact = isCompact(w);
  const pad = padOf(w);
  const slots = appSlots(w);
  heading(ctx, c.start.heading, pad, 26);

  slots.forEach(({ art, copy }, i) => {
    const begin = 0.2 + i * 0.7;
    PORTRAITS[i](ctx, art, span(t, begin, begin + 2.6), scene, c, true);
    fade(ctx, ramp(t, begin + 0.5, begin + 1.1), () => {
      const app = c.apps[i];
      text(ctx, app.name, copy.x, copy.y, { color: CREAM, size: compact ? 15 : 18, font: SANS, weight: 600 });
      const aboutEnd = paragraph(ctx, app.about, copy.x, copy.y + (compact ? 18 : 22), copy.w, compact ? 15 : 18, {
        color: BODY,
        size: compact ? 12 : 13.5,
        font: SANS,
        weight: 400,
      });
      paragraph(ctx, app.stack, copy.x, aboutEnd + (compact ? 16 : 20), copy.w, compact ? 13 : 15, {
        color: DIM,
        size: compact ? 10 : 10.5,
      });
    });
  });

  // The bracket that turns three apps into one testbed.
  const railY = compact ? 356 : 334;
  const reach = ramp(t, 6.8, 7.8);
  fade(ctx, reach, () => {
    line(ctx, pad, railY, lerp(pad, w - pad, reach), railY, TEAL, 1.4);
    if (!compact) {
      for (const { art } of slots) {
        if (art.x + art.w / 2 > lerp(pad, w - pad, reach)) continue;
        line(ctx, art.x, railY - 7, art.x, railY, TEAL, 1.4);
        line(ctx, art.x + art.w, railY - 7, art.x + art.w, railY, TEAL, 1.4);
      }
    }
    const size = compact ? 11 : 13;
    const half = (c.start.testbed.length * size * 0.6) / 2 + 12;
    box(ctx, w / 2 - half, railY - 9, half * 2, 18, { fill: STAGE });
    text(ctx, c.start.testbed, w / 2, railY + 4, { color: TEAL, size, align: "center" });
  });

  const labelW = compact ? 0 : 130;
  const left = pad + labelW;
  const gap = compact ? 10 : 24;
  const stepW = (w - pad - left - gap * 2) / 3;
  const glyph = compact ? 46 : 62;
  const top = compact ? 398 : 370;
  fade(ctx, ramp(t, 3.2, 3.8), () => {
    if (compact) heading(ctx, c.start.methods, pad, 384);
    else paragraph(ctx, c.start.methods, pad, top + 18, labelW - 30, 23, { color: CREAM, size: 18, font: SERIF });
  });
  c.start.steps.forEach((step, i) => {
    const begin = 3.5 + i * 1.05;
    const x = left + i * (stepW + gap);
    const textX = compact ? x : x + glyph + 14;
    const textW = compact ? stepW : stepW - glyph - 14;
    fade(ctx, ramp(t, begin, begin + 0.4), () => {
      GLYPHS[i](ctx, { x, y: top, w: glyph, h: glyph }, ramp(t, begin, begin + 1.2), t);
      const nameEnd = paragraph(ctx, step.name, textX, compact ? top + glyph + 18 : top + 16, textW, compact ? 14 : 18, {
        color: CREAM,
        size: compact ? 11.5 : 15,
        font: SANS,
        weight: 600,
      });
      paragraph(ctx, step.note, textX, nameEnd + (compact ? 15 : 20), textW, compact ? 13 : 17, {
        color: DIM,
        size: compact ? 11 : 13,
        font: SANS,
        weight: 400,
      });
    });
  });
}

/* Step 2: the same machine on two very different supplies --------------------------- */

const REPORT_EVERY = 0.24;
const REPORT_TRIP = 1.5;
const REPORTS_FROM = 9.9;
const LONE_REPORT = 10.8;
const QUOTA_FROM = 11.2;
const QUOTA_GONE = 14.2;
/** Columns of the user field, and the few cells a solo project fills. */
const FIELD_COLS = 20;
const FIELD_ROWS = 9;
const SOLO_USERS = [47, 104, 151];
const AGENTS = 16;

interface Supply {
  users: Area;
  agents: Area;
  budget: Area;
}

const userAt = (area: Area, index: number): Point => ({
  x: area.x + (((index % FIELD_COLS) + 0.5) / FIELD_COLS) * area.w,
  y: area.y + ((Math.floor(index / FIELD_COLS) + 0.5) / FIELD_ROWS) * area.h,
});

/** A bug report travelling from one user to the agents. */
function drawReport(ctx: Ctx, { users, agents }: Supply, user: number, u: number, r: number) {
  if (u <= 0 || u >= 1) return;
  const from = userAt(users, user);
  dot(ctx, from.x, from.y, r * 1.35, RED);
  const spot = linkPoint(from, { x: agents.x - 4, y: agents.y + agents.h / 2 }, ramp(u, 0.1, 1));
  fade(ctx, Math.min(1, 8 * (1 - u)), () => dot(ctx, spot.x, spot.y, r * 1.35, RED));
}

function drawSupply(ctx: Ctx, area: Supply, t: number, solo: boolean, compact: boolean) {
  const { users, agents, budget } = area;
  const r = compact ? 1.5 : 2.8;
  for (let i = 0; i < FIELD_COLS * FIELD_ROWS; i++) {
    const present = solo ? SOLO_USERS.includes(i) : hash(i + 11) < 0.86;
    const spot = userAt(users, i);
    dot(ctx, spot.x, spot.y, present ? r : r * 0.45, present ? CREAM : "rgba(157, 177, 183, 0.45)");
  }
  if (solo) {
    drawReport(ctx, area, SOLO_USERS[1], span(t, LONE_REPORT, LONE_REPORT + REPORT_TRIP), r);
  } else {
    const newest = Math.floor((t - REPORTS_FROM) / REPORT_EVERY);
    for (let i = Math.max(0, newest - Math.ceil(REPORT_TRIP / REPORT_EVERY)); i <= newest; i++) {
      const born = REPORTS_FROM + i * REPORT_EVERY;
      const user = Math.floor(hash(i + 90) * FIELD_COLS * FIELD_ROWS);
      drawReport(ctx, area, user, span(t, born, born + REPORT_TRIP), r);
    }
  }

  // Agents: teal has a real bug to fix, amber is only searching.
  const quota = solo ? 1 - span(t, QUOTA_FROM, QUOTA_GONE) : 1;
  const side = Math.min(agents.w, agents.h) / 4;
  const agentsY = agents.y + (agents.h - side * 4) / 2;
  const tick = Math.floor(t * 2.5);
  for (let i = 0; i < AGENTS; i++) {
    const x = agents.x + (i % 4) * side;
    const y = agentsY + Math.floor(i / 4) * side + side * 0.14;
    const size = side * 0.72;
    let fill: string | undefined;
    if (!solo) {
      if (t > REPORTS_FROM + REPORT_TRIP && hash(i * 31 + tick) < 0.85) fill = TEAL;
    } else if (quota > 0 && t > LONE_REPORT + REPORT_TRIP && i === 5) {
      fill = TEAL;
    } else if (quota > 0 && t > QUOTA_FROM && hash(i * 17 + tick) < 0.7) {
      fill = AMBER;
    }
    box(ctx, x, y, size, size, { fill, stroke: fill ?? "rgba(157, 177, 183, 0.55)" });
  }

  // Token budget: same cell size in both rows, so the areas compare directly.
  const cols = 10;
  const rows = 8;
  const cw = budget.w / cols;
  const ch = budget.h / rows;
  const capCols = solo ? 2 : cols;
  const total = capCols * rows;
  const left = solo ? quota * total : total - 6 - 4 * Math.sin(t * 1.7);
  for (let i = 0; i < total; i++) {
    // Cells empty from the top of the last column.
    const col = Math.floor(i / rows);
    const row = rows - 1 - (i % rows);
    box(ctx, budget.x + col * cw, budget.y + row * ch, cw * 0.74, ch * 0.7, {
      fill: i < left ? AMBER : "rgba(245, 196, 132, 0.14)",
    });
  }
  if (solo) {
    const capX = budget.x + capCols * cw + 1;
    line(ctx, capX, budget.y - 4, capX, budget.y + budget.h + 2, RED, 1.6);
  }

  // Tokens flowing from the budget into the agents.
  const spending = solo ? t > QUOTA_FROM && quota > 0 : t > REPORTS_FROM + REPORT_TRIP;
  if (!spending) return;
  const from = budget.x - 5;
  const to = agents.x + side * 4 + 3;
  for (let i = 0; i < 9; i++) {
    const p = (t * 0.9 + Math.floor(i / 3) / 3 + (i % 3) * 0.12) % 1;
    fade(ctx, Math.min(1, 5 * p, 5 * (1 - p)), () =>
      dot(ctx, lerp(from, to, p), agents.y + agents.h * (0.3 + 0.2 * (i % 3)), compact ? 1.4 : 2, AMBER),
    );
  }
}

function drawGap(ctx: Ctx, scene: Scene, c: CanvasCopy) {
  const { w, h, t } = scene;
  const compact = isCompact(w);
  const pad = padOf(w);
  const inner = w - pad * 2;
  heading(ctx, compact ? c.gap.headingShort : c.gap.heading, pad, 26);
  text(ctx, compact ? c.gap.illustrativeShort : c.gap.illustrative, w - pad, 26, { color: DIM, size: compact ? 10 : 11, align: "right" });

  const labelW = compact ? 0 : Math.min(200, inner * 0.24);
  const fieldX = pad + (compact ? 0 : labelW + 28);
  const fieldW = pad + inner - fieldX;
  const top = compact ? 42 : 78;
  const rowH = compact ? 226 : (h - top - 48) / 2;

  const columns = compact ? c.gap.columnsShort : c.gap.columns;
  c.gap.rows.forEach((row, i) => {
    const y = top + i * rowH;
    const areaY = compact ? y + 84 : y + 18;
    const areaH = compact ? 104 : rowH - 54;
    const supply: Supply = {
      users: { x: fieldX, y: areaY, w: fieldW * 0.42, h: areaH },
      agents: { x: fieldX + fieldW * 0.5, y: areaY, w: fieldW * 0.18, h: areaH },
      budget: { x: fieldX + fieldW * 0.76, y: areaY, w: fieldW * 0.24, h: areaH },
    };
    const places = [supply.users, supply.agents, supply.budget];
    fade(ctx, ramp(t, 9.1 + i * 0.5, 9.7 + i * 0.5), () => {
      line(ctx, pad, y, w - pad, y, i === 0 ? TEAL : RED, compact ? 1.4 : 1.2);
      const nameSize = compact ? 18 : 23;
      text(ctx, row.name, pad, y + (compact ? 23 : 36), { color: CREAM, size: nameSize, font: SERIF });
      paragraph(ctx, row.note, pad, y + (compact ? 41 : 60), compact ? inner : labelW, compact ? 15 : 19, {
        color: BODY,
        size: compact ? 12 : 13.5,
        font: SANS,
        weight: 400,
      });
      if (compact || i === 0) {
        places.forEach((place, k) =>
          text(ctx, columns[k], place.x, compact ? y + 76 : top - 14, { color: DIM, size: compact ? 10 : 11.5 }),
        );
      }
      drawSupply(ctx, supply, t, i === 1, compact);

      const style = { size: compact ? 10 : 11.5, align: compact ? ("right" as const) : ("left" as const) };
      const noteX = compact ? w - pad : supply.budget.x;
      const noteY = areaY + areaH + (compact ? 15 : 20);
      const spent = i === 1 ? ramp(t, QUOTA_GONE, QUOTA_GONE + 0.3) : 0;
      fade(ctx, spent > 0 ? 0 : 1, () => text(ctx, row.budget, noteX, noteY, { ...style, color: AMBER }));
      fade(ctx, spent, () => text(ctx, c.gap.spent, noteX, noteY, { ...style, color: RED }));
    });
  });
  closingLine(ctx, scene, c.gap.closing, ramp(t, 14.7, 15.4));
}

/* Step 3: cheap gates, then tokens, then a PR ----------------------------------------- */

const PASSES = 3;
const CHANGES = (() => {
  const queue = [0, 0, 0, 0];
  // Gate where each change stops; PASSES means it reaches the agent.
  return [0, 3, 1, 3, 0, 2, 3, 0, 1, 3, 2, 0, 3].map((gate, i) => ({
    gate,
    slot: queue[gate]++,
    start: 17.5 + i * 0.2,
  }));
})();
const HOP = 0.5;

function drawGates(ctx: Ctx, { w, t }: Scene, c: CanvasCopy) {
  const compact = isCompact(w);
  const pad = padOf(w);
  const colW = (w - pad * 2) / c.checks.stations.length;
  const top = compact ? 62 : 104;
  const bottom = compact ? 126 : 176;
  const mid = (top + bottom) / 2;
  const r = compact ? 3 : 4.5;
  const stationX = (i: number) => pad + (i + 0.5) * colW;

  line(ctx, pad, mid, w - pad, mid, RULE);
  c.checks.stations.forEach((station, i) => {
    const x = stationX(i);
    const color = i < PASSES ? TEAL : i === PASSES ? AMBER : CREAM;
    fade(ctx, ramp(t, 17.1 + i * 0.12, 17.5 + i * 0.12), () => {
      text(ctx, compact ? station.short : station.name, x, compact ? 52 : 58, {
        color,
        size: compact ? 12 : 16,
        font: SANS,
        weight: 600,
        align: "center",
      });
      if (!compact) {
        paragraph(ctx, station.note, x, 76, colW - 14, 15, {
          color: DIM,
          size: 12,
          font: SANS,
          weight: 400,
          align: "center",
        });
      }
      if (i < PASSES) line(ctx, x, top, x, bottom, TEAL, 2);
    });
  });

  // The agent is a block that lights up while it holds a change.
  const agentX = stationX(PASSES);
  const side = compact ? 26 : 40;
  const busy = CHANGES.some(({ gate, start }) => {
    const arrive = start + HOP * (PASSES + 1);
    return gate === PASSES && t > arrive - 0.12 && t < arrive + 0.3;
  });
  fade(ctx, ramp(t, 17.5, 17.9), () =>
    box(ctx, agentX - side / 2, mid - side / 2, side, side, {
      fill: busy ? "rgba(245, 196, 132, 0.4)" : NIGHT,
      stroke: AMBER,
      width: 1.5,
    }),
  );

  for (const { gate, slot, start } of CHANGES) {
    if (t < start) continue;
    const passes = gate === PASSES;
    const hops = passes ? PASSES + 2 : gate + 1;
    if (!passes) {
      // Stopped changes pile up on both sides of the route, leaving it clear.
      const lane = mid + (slot % 2 === 0 ? -1 : 1) * (1 + Math.floor(slot / 2)) * r * 2.8;
      const x = lerp(pad, stationX(gate) - r - 4, span(t, start, start + HOP * hops));
      const stopped = t >= start + HOP * hops;
      dot(ctx, x, lane, r, stopped ? RED : CREAM);
      if (stopped) dot(ctx, x, lane, r - 1.4, STAGE);
      continue;
    }
    const u = span(t, start, start + HOP * hops);
    if (u < 1) {
      dot(ctx, lerp(pad, stationX(PASSES + 1), u), mid, r, u * hops > PASSES + 1 ? TEAL : CREAM);
      continue;
    }
    // Finished changes land as small pages.
    const page = compact ? 7 : 13;
    const x = stationX(PASSES + 1) + (slot - 2) * (page + (compact ? 3 : 5)) - page / 2;
    box(ctx, x, mid - page * 0.65, page, page * 1.3, { fill: TEAL });
    for (let k = 0; k < 3; k++) {
      const y = mid - page * 0.32 + k * page * 0.32;
      line(ctx, x + page * 0.2, y, x + page * 0.8, y, STAGE);
    }
  }

  // Tokens spent along the same route: flat until the agent.
  const base = compact ? 162 : 226;
  const rise = compact ? 20 : 30;
  const climbFrom = agentX - colW * 0.3;
  const climbTo = agentX + colW * 0.3;
  const front = lerp(pad, w - pad, ramp(t, 17.8, 21.4));
  line(ctx, pad, base, Math.min(front, climbFrom), base, TEAL, 2);
  if (front > climbFrom) {
    ctx.beginPath();
    for (let x = climbFrom; x <= front; x += 2) ctx.lineTo(x, base - rise * ramp(x, climbFrom, climbTo));
    ctx.strokeStyle = AMBER;
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  const size = compact ? 10.5 : 12;
  fade(ctx, ramp(t, 18.4, 18.9), () => text(ctx, c.checks.noTokens, pad, base - 8, { color: TEAL, size }));
  fade(ctx, ramp(t, 21, 21.5), () =>
    text(ctx, c.checks.tokens, w - pad, base - rise + 16, { color: AMBER, size, align: "right" }),
  );
}

/** Fixes get a tick. Upkeep PRs get a page whose lines are being removed. */
function drawPullMark(ctx: Ctx, x: number, y: number, size: number, cut: boolean, u: number) {
  if (!cut) {
    ctx.beginPath();
    ctx.moveTo(x, y + size * 0.55);
    ctx.lineTo(x + size * 0.35, y + size * 0.88);
    ctx.lineTo(x + size * 0.35 + size * 0.6 * u, y + size * (0.88 - 0.72 * u));
    ctx.strokeStyle = TEAL;
    ctx.lineWidth = 1.8;
    ctx.stroke();
    return;
  }
  for (let k = 0; k < 4; k++) {
    const gone = k % 2 === 1 ? u : 0;
    const lineY = y + size * (0.12 + k * 0.26);
    line(ctx, x, lineY, x + size * (1 - gone * 0.65), lineY, gone > 0 ? RED : DIM, 1.6);
  }
}

function drawChecks(ctx: Ctx, scene: Scene, c: CanvasCopy) {
  const { w, t } = scene;
  const compact = isCompact(w);
  const pad = padOf(w);
  heading(ctx, c.checks.heading, pad, 26);
  if (!compact) {
    fade(ctx, ramp(t, 18.6, 19.1), () =>
      text(ctx, c.checks.stopped, w - pad, 26, { color: RED, size: 11, align: "right" }),
    );
  }
  drawGates(ctx, scene, c);

  const gap = 28;
  const colW = compact ? w - pad * 2 : (w - pad * 2 - gap * 2) / 3;
  let y = compact ? 188 : 258;
  let shown = 0;
  c.checks.pulls.forEach((pulls, i) => {
    const x = compact ? pad : pad + i * (colW + gap);
    const groupAt = 20.4 + shown * 0.34;
    fade(ctx, ramp(t, groupAt, groupAt + 0.4), () => {
      line(ctx, x, y, x + colW, y, "rgba(157, 177, 183, 0.4)");
      text(ctx, c.apps[i].name, x, y + (compact ? 18 : 25), {
        color: CREAM,
        size: compact ? 13 : 16,
        font: SANS,
        weight: 600,
      });
    });
    const first = y + (compact ? 38 : 51);
    const rowH = compact ? 19 : colW < 250 ? 41 : 30;
    pulls.forEach((pull, k) => {
      const at = groupAt + 0.2 + k * 0.34;
      const rowY = first + k * rowH;
      const size = compact ? 10 : 13;
      fade(ctx, ramp(t, at, at + 0.4), () => {
        drawPullMark(ctx, x, rowY - size + 1, size, pull.cut, ramp(t, at + 0.3, at + 1));
        text(ctx, pull.id, x + size + 8, rowY, { color: pull.cut ? DIM : TEAL, size: compact ? 11 : 12.5 });
        const whatX = x + size + (compact ? 40 : 46);
        paragraph(ctx, pull.what, whatX, rowY, x + colW - whatX, compact ? 14 : 17, {
          color: BODY,
          size: compact ? 12 : 13.5,
          font: SANS,
          weight: 400,
        });
      });
    });
    shown += pulls.length;
    if (compact) y = first + pulls.length * rowH + 2;
  });
  closingLine(ctx, scene, c.checks.closing, ramp(t, 23.9, 24.6));
}

/* Step 4: shared delivery harness across three stacks ---------------------------------- */

/** Which harness pieces each repo has: rows are the rails, columns the apps. */
const HARNESS = [
  [true, false, false],
  [true, true, true],
  [true, true, true],
  [true, true, true],
];

function drawHarness(ctx: Ctx, { w, t }: Scene, c: CanvasCopy) {
  const compact = isCompact(w);
  const pad = padOf(w);
  const top = compact ? 412 : 366;
  const rowH = 20;
  const labelW = compact ? 92 : 100;
  const centers = compact
    ? [0, 1, 2].map((i) => pad + labelW + ((i + 0.5) * (w - pad * 2 - labelW)) / 3)
    : appSlots(w).map(({ art }) => art.x + art.w / 2);

  fade(ctx, ramp(t, 27.6, 28.1), () => {
    line(ctx, pad, compact ? 352 : 328, w - pad, compact ? 352 : 328, RULE);
    heading(ctx, c.audit.harness, pad, compact ? 372 : 346);
    if (compact) {
      c.apps.forEach((app, i) => {
        text(ctx, app.short, centers[i], 394, { color: DIM, size: 10, align: "center" });
      });
    }
  });
  c.audit.rails.forEach((rail, row) => {
    const y = top + row * rowH;
    const begin = 27.9 + row * 0.25;
    const u = ramp(t, begin, begin + 0.8);
    fade(ctx, Math.min(1, u * 4), () => {
      text(ctx, rail, pad, y + 4, { color: CREAM, size: compact ? 11.5 : 13, font: SANS });
      const from = compact ? pad + labelW : pad + labelW - 4;
      const solidTo = HARNESS[row].every(Boolean) ? w - pad : centers[0];
      const head = lerp(from, w - pad, u);
      line(ctx, from, y, Math.min(head, solidTo), y, "rgba(147, 233, 213, 0.65)", 1.6);
      HARNESS[row].forEach((has, i) => {
        fade(ctx, ramp(head, centers[i] - 20, centers[i] + 4), () => {
          if (has) dot(ctx, centers[i], y, compact ? 4.5 : 5, TEAL);
          else if (compact) text(ctx, "–", centers[i], y + 4, { color: DIM, size: 11, align: "center" });
          else text(ctx, c.audit.noDatabase, centers[i], y + 4, { color: DIM, size: 11, align: "center" });
        });
      });
    });
  });
}

function drawAudit(ctx: Ctx, scene: Scene, c: CanvasCopy) {
  const { w, t } = scene;
  const compact = isCompact(w);
  heading(ctx, c.audit.heading, padOf(w), 26);

  appSlots(w).forEach(({ art, copy }, i) => {
    const verdict = c.audit.verdicts[i];
    const begin = 26.15 + i * 0.35;
    const revealed = ramp(t, begin, begin + 0.45);
    PORTRAITS[i](ctx, art, 1, scene, c, true);

    text(ctx, c.apps[i].name, copy.x, copy.y, { color: CREAM, size: compact ? 15 : 18, font: SANS, weight: 600 });
    fade(ctx, revealed, () => {
      text(ctx, verdict.status, copy.x, copy.y + (compact ? 18 : 21), {
        color: TEAL,
        size: compact ? 11.5 : 13,
      });
      paragraph(ctx, verdict.body, copy.x, copy.y + (compact ? 36 : 42), copy.w, compact ? 15 : 18, {
        color: BODY,
        size: compact ? 12 : 13.5,
        font: SANS,
        weight: 400,
      });
    });
  });
  drawHarness(ctx, scene, c);
  closingLine(ctx, scene, c.audit.closing, ramp(t, 29.5, 30.2));
}

/* Stage ------------------------------------------------------------------------------------ */

const STEPS = [drawStart, drawGap, drawChecks, drawAudit];

/** Each step fades out fully before the next one starts, so their text never mixes. */
function drawStory(ctx: Ctx, scene: Scene, c: CanvasCopy) {
  STEPS.forEach((drawStep, i) => {
    const { start } = PHASE_TIMINGS[i];
    const end = i + 1 < PHASE_TIMINGS.length ? PHASE_TIMINGS[i + 1].start : DURATION + 1;
    if (scene.t < start || scene.t >= end) return;
    fade(ctx, (i === 0 ? 1 : ramp(scene.t, start, start + 0.4)) * (1 - ramp(scene.t, end - 0.4, end)), () =>
      drawStep(ctx, scene, c),
    );
  });
}

export default function FactoryTestbedVisual() {
  const language = useLocaleStore((state) => state.language);
  const copy = (language === "zh" ? testbedVisualZh : COPY) as unknown as typeof COPY;

  const phases: StoryPhase[] = useMemo(
    () => copy.phases.map((item, index) => ({ ...item, ...PHASE_TIMINGS[index] })),
    [copy],
  );

  const draw = useMemo(() => (ctx: Ctx, scene: Scene) => drawStory(ctx, scene, copy.canvas), [copy]);

  return (
    <section
      id="factory-testbed-story"
      aria-labelledby="factory-testbed-story-title"
      className="mt-12 scroll-mt-24 border-t border-line"
    >
      <div className="mx-auto w-full max-w-[1120px] px-5 py-12 sm:px-8 sm:py-14">
        <div className="max-w-[46rem]">
          <p className="eyebrow text-rust">{copy.eyebrow}</p>
          <h2 id="factory-testbed-story-title" className="serif-display mt-3 text-3xl text-ink sm:text-[2.35rem]">
            {copy.title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted sm:text-[0.95rem]">{copy.intro}</p>
        </div>

        <div className="mt-7">
          <StoryStage
            key={language}
            title={copy.stageTitle}
            description={copy.description}
            phases={phases}
            duration={DURATION}
            draw={draw}
            tone="dark"
            canvasClassName="h-[560px] md:h-[480px]"
          />
        </div>
      </div>
    </section>
  );
}
