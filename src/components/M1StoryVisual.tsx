import { useMemo } from "react";
import { part1En, part1Zh } from "../i18n/part1Copy";
import { useLocaleStore } from "../store/useLocaleStore";
import StoryStage, { type StoryPhase } from "./StoryStage";
import {
  type Ctx,
  type Scene,
  SANS,
  box,
  clamp01,
  dot,
  fade,
  hash,
  lerp,
  line,
  link,
  linkPoint,
  ramp,
  text,
} from "../lib/canvasKit";

const INK = "#1b1c1a";
const MUTED = "#625e58";
const LINE = "#d8cfc4";
const DEEP = "#f3efe8";
const RUST = "#96452d";
const PASS = "#2f6b52";
const FAIL = "#a23f33";

/** The 22 sources of the 2026-12-21 edition, in its own citation order. */
const EPISODES = [
  "郭哲榮分析師",
  "投資明明很簡單",
  "貝拉聊財經",
  "TVBS財經",
  "游庭皓的財經皓角",
  "股市擺渡人",
  "TradingKey",
  "謝晨彥分析師",
  "理財達人秀",
  "謝晨彥分析師",
  "一綺聊股",
  "宏爺講股",
  "投資癮",
  "Alan Chen",
  "M觀點",
  "財報狗",
  "財報狗",
  "財報狗",
  "林睿閎分析師",
  "財報狗",
  "TVBS財經",
  "玩股網楚狂人",
];

const STANCES = {
  bull: { label: "Bullish", color: PASS },
  bear: { label: "Bearish", color: FAIL },
  split: { label: "Split", color: RUST },
  wait: { label: "Hold off", color: MUTED },
} as const;

interface StockRecord {
  ticker: string;
  name: string;
  stance: keyof typeof STANCES;
  level: string;
  /** Episode citation numbers, 1-based. */
  refs: number[];
}

/** Eight rows from the stock tables of the same edition. */
const RECORDS: StockRecord[] = [
  { ticker: "2330", name: "TSMC", stance: "bull", level: "Buy ≤ 2,080, target 3,000", refs: [1, 4, 10, 12] },
  { ticker: "2454", name: "MediaTek", stance: "bull", level: "Support 3,200–3,300", refs: [2, 4, 11] },
  { ticker: "3661", name: "Alchip", stance: "bull", level: "Target 4,500–5,000", refs: [4, 8, 9] },
  { ticker: "6488", name: "GlobalWafers", stance: "bull", level: "Buy ≤ 640, stop 530", refs: [1, 4] },
  { ticker: "NVDA", name: "NVIDIA", stance: "split", level: "Support US$125", refs: [5, 9, 10, 19] },
  { ticker: "ORCL", name: "Oracle", stance: "bear", level: "No price level given", refs: [5, 10] },
  { ticker: "2408", name: "Nanya Tech", stance: "split", level: "Trim on a rebound", refs: [4, 9] },
  { ticker: "2395", name: "Advantech", stance: "wait", level: "No chasing near 1,000", refs: [4, 9, 13] },
];

/** Channels cited by those records, most cited first. */
const TRACKED = Array.from(
  RECORDS.reduce((channels, record, index) => {
    for (const ref of record.refs) {
      const name = EPISODES[ref - 1];
      channels.set(name, [...(channels.get(name) ?? []), index]);
    }
    return channels;
  }, new Map<string, number[]>()),
  ([name, records]) => ({ name, records }),
)
  .sort((a, b) => b.records.length - a.records.length)
  .slice(0, 6);

const MEASURES = [
  { short: "Consistency", long: "Does the stance hold, or change with a reason?" },
  { short: "Attribution", long: "Did this channel say it, at the cited moment?" },
  { short: "Outcome", long: "What happened after the level or date it gave?" },
];
const FUTURE_DAYS = 5;

type M1StoryCopy = typeof part1En.m1Story;

const PHASE_TIMINGS = [
  { start: 0, still: 5.6 },
  { start: 6, still: 14.4 },
  { start: 15, still: 22 },
] as const;

function stanceMark(ctx: Ctx, stance: StockRecord["stance"], x: number, y: number) {
  const { color } = STANCES[stance];
  ctx.beginPath();
  if (stance === "bull") {
    ctx.moveTo(x, y + 4);
    ctx.lineTo(x + 5, y - 4);
    ctx.lineTo(x + 10, y + 4);
  } else if (stance === "bear") {
    ctx.moveTo(x, y - 4);
    ctx.lineTo(x + 5, y + 4);
    ctx.lineTo(x + 10, y - 4);
  } else if (stance === "split") {
    ctx.moveTo(x, y);
    ctx.lineTo(x + 5, y - 5);
    ctx.lineTo(x + 10, y);
    ctx.lineTo(x + 5, y + 5);
  } else {
    ctx.rect(x + 1, y - 1.5, 8, 3);
  }
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

function drawStory(ctx: Ctx, { w, h, t, pointer }: Scene, copy: M1StoryCopy) {
  const c = copy.canvas;
  const compact = w < 640;
  const pad = compact ? 14 : 24;
  const headY = 26;

  // Episode list on the left once the cards have been filed.
  const listY = 46;
  const listW = compact ? 34 : w * 0.21;
  const listRow = (h - listY - 14) / EPISODES.length;

  // Record table on the right.
  const tableX = compact ? pad + listW + 30 : w * 0.34;
  const tableW = w - pad - tableX;
  const tableY = compact ? listY : listY + 16;
  const recordH = (h - tableY - 12) / RECORDS.length;
  const recordStart = (index: number) => 8 + index * 0.7;

  // Channel history grid.
  const gridTop = compact ? 84 : 92;
  const gridH = (compact ? h - 88 : h - 24) - gridTop;
  const channelH = gridH / TRACKED.length;
  const labelW = compact ? 88 : w * 0.17;
  const measureW = compact ? 24 : 92;
  const dayX = pad + labelW;
  const dayW = (w - pad - measureW * MEASURES.length - (compact ? 10 : 28) - dayX) / (FUTURE_DAYS + 1);

  const records = 1 - ramp(t, 15.6, 16.6);
  const list = 1 - ramp(t, 15, 15.8);

  let active = -1;
  if (t >= 6 && t < 15) {
    const hovered =
      pointer && pointer.x > tableX - 10 ? Math.floor((pointer.y - tableY) / recordH) : -1;
    if (hovered >= 0 && hovered < RECORDS.length && t > recordStart(hovered) + 0.6) {
      active = hovered;
    } else {
      for (let j = 0; j < RECORDS.length; j++) if (t > recordStart(j)) active = j;
    }
  }

  // Heading of the current step.
  fade(ctx, 1 - ramp(t, 5.8, 6.3), () => {
    const arrived = EPISODES.filter((_, i) => t > i * 0.2 - 0.3).length;
    text(
      ctx,
      c.ofEpisodes.replace("{arrived}", String(arrived)).replace("{total}", String(EPISODES.length)),
      pad,
      headY,
      { color: RUST, size: 12 },
    );
    text(ctx, c.date, w - pad, headY, { color: MUTED, size: 12, align: "right" });
  });
  fade(ctx, ramp(t, 7.2, 7.8) * list, () => {
    text(ctx, compact ? c.eps : c.episodes, pad, headY, { color: RUST, size: 12 });
    text(ctx, c.stockRecords, tableX, headY, { color: RUST, size: 12 });
    text(ctx, compact ? c.shownShort : c.shownLong, w - pad, headY, {
      color: MUTED,
      size: 11,
      align: "right",
    });
    if (!compact) {
      const y = tableY - 4;
      const style = { color: MUTED, size: 11 };
      text(ctx, c.ticker, tableX, y, style);
      text(ctx, c.stance, tableX + tableW * 0.29, y, style);
      text(ctx, c.priceCond, tableX + tableW * 0.46, y, style);
      text(ctx, c.citedEps, w - pad, y, { ...style, align: "right" });
    }
  });

  // Links from each record back to its sources.
  RECORDS.forEach((record, j) => {
    const u = ramp(t, recordStart(j), recordStart(j) + 0.6);
    const lit = j === active;
    fade(ctx, u * list * (lit ? 0.9 : 0.14), () => {
      for (const ref of record.refs) {
        const from = { x: pad + listW, y: listY + (ref - 0.5) * listRow };
        const to = { x: tableX - 10, y: tableY + (j + 0.5) * recordH };
        link(ctx, from, to, RUST, lit ? 1.4 : 1);
        if (u < 1) {
          const p = linkPoint(from, to, u);
          box(ctx, p.x - 5, p.y - 3, 10, 6, { fill: RUST });
        }
      }
    });
  });

  // Video cards, which become the episode list.
  const cardW = compact ? w * 0.25 : Math.min(158, w * 0.15);
  const cardH = cardW * 0.62;
  const cols = compact ? 4 : 6;
  const rows = Math.ceil(EPISODES.length / cols);
  const order = EPISODES.map((_, i) => i);
  if (t < 7) order.sort((a, b) => hash(a + 11) - hash(b + 11));
  if (list > 0) {
    for (const i of order) {
      const enter = ramp(t, i * 0.2 - 0.8, i * 0.2 + 0.2);
      if (enter === 0) continue;
      const file = ramp(t, 6.1 + i * 0.03, 7.3 + i * 0.03);
      const col = i % cols;
      const row = Math.floor(i / cols);
      const pileX = lerp(pad, w - pad - cardW, clamp01((col + (row % 2) * 0.45 + hash(i) * 0.4) / (cols - 0.4)));
      const pileY = lerp(listY, h - cardH - 16, clamp01((row + hash(i + 50) * 0.55) / (rows - 0.5)));
      const drift = Math.sin(t * 0.9 + i * 1.7) * 2.5 * (1 - file);
      const fromX = i % 3 === 0 ? -cardW - 20 : i % 3 === 1 ? w + 20 : pileX;
      const fromY = i % 3 === 2 ? -cardH - 20 : pileY;
      const x = lerp(lerp(fromX, pileX, enter), pad, file);
      const y = lerp(lerp(fromY, pileY, enter) + drift, listY + i * listRow + 1, file);
      const cw = lerp(cardW, listW, file);
      const ch = lerp(cardH, listRow - 2, file);
      const cited = active >= 0 && RECORDS[active].refs.includes(i + 1);

      ctx.save();
      ctx.globalAlpha *= list;
      ctx.translate(x + cw / 2, y + ch / 2);
      ctx.rotate((hash(i + 80) - 0.5) * 0.2 * (1 - file));
      ctx.translate(-cw / 2, -ch / 2);
      box(ctx, 0, 0, cw, ch, {
        fill: cited ? "#f4e3db" : file < 1 ? "#ffffff" : DEEP,
        stroke: cited ? RUST : file < 1 ? "#c9bfb2" : undefined,
      });
      fade(ctx, 1 - file * 2, () => {
        const thumbH = ch * 0.62;
        box(ctx, 4, 4, cw - 8, thumbH - 4, { fill: i % 3 === 0 ? "#2b3a42" : i % 3 === 1 ? "#4a3a33" : "#33413a" });
        ctx.beginPath();
        ctx.moveTo(cw / 2 - 6, thumbH / 2 - 5);
        ctx.lineTo(cw / 2 + 7, thumbH / 2 + 2);
        ctx.lineTo(cw / 2 - 6, thumbH / 2 + 9);
        ctx.closePath();
        ctx.fillStyle = "#fbf9f6";
        ctx.fill();
        // Speech level, moving while the video is still unread.
        const bars = Math.floor((cw - 20) / 5);
        ctx.fillStyle = "rgba(251, 249, 246, 0.55)";
        for (let b = 0; b < bars; b++) {
          const level = 2 + Math.abs(Math.sin(b * 1.3 + i + t * 3)) * hash(b + i * 31) * 10;
          ctx.fillRect(10 + b * 5, thumbH - 5 - level, 2, level);
        }
        text(ctx, EPISODES[i], 6, ch - (ch - thumbH) / 2 + 4, {
          color: INK,
          size: compact ? 9.5 : 11.5,
          font: SANS,
        });
      });
      fade(ctx, file * 2 - 1, () => {
        const size = Math.min(11, listRow * 0.66);
        text(ctx, String(i + 1), compact ? cw / 2 : 20, ch / 2 + size * 0.36, {
          color: cited ? RUST : MUTED,
          size,
          align: compact ? "center" : "right",
        });
        if (!compact) {
          text(ctx, EPISODES[i], 28, ch / 2 + size * 0.36, { color: INK, size, font: SANS });
        }
      });
      ctx.restore();
    }
  }

  // Records.
  RECORDS.forEach((record, j) => {
    const alpha = ramp(t, recordStart(j) + 0.45, recordStart(j) + 0.9) * records;
    const y = tableY + j * recordH;
    const mid = y + recordH / 2;
    const stance = STANCES[record.stance];
    const stanceLabel = copy.stances[record.stance];
    const localized = copy.records[j];
    fade(ctx, alpha, () => {
      if (j === active) box(ctx, tableX - 8, y + 1, tableW + 8, recordH - 2, { fill: "#f8eee8" });
      line(ctx, tableX, y + recordH, w - pad, y + recordH, LINE);
      const refs = record.refs.map((ref) => `[${ref}]`).join("");
      if (compact) {
        text(ctx, record.ticker, tableX, mid - 4, { color: INK, size: 13, font: SANS, weight: 600 });
        stanceMark(ctx, record.stance, tableX + 50, mid - 8);
        text(ctx, stanceLabel, tableX + 64, mid - 4, { color: stance.color, size: 11 });
        text(ctx, refs, w - pad, mid - 4, { color: RUST, size: 10, align: "right" });
        text(ctx, localized.level, tableX, mid + 13, { color: MUTED, size: 11, font: SANS });
        return;
      }
      text(ctx, record.ticker, tableX, mid + 5, { color: INK, size: 14, font: SANS, weight: 600 });
      text(ctx, localized.name, tableX + 48, mid + 5, { color: MUTED, size: 12.5, font: SANS });
      stanceMark(ctx, record.stance, tableX + tableW * 0.29, mid);
      text(ctx, stanceLabel, tableX + tableW * 0.29 + 17, mid + 4, { color: stance.color, size: 12 });
      text(ctx, localized.level, tableX + tableW * 0.46, mid + 5, { color: INK, size: 13, font: SANS });
      text(ctx, refs, w - pad, mid + 4, { color: RUST, size: 11.5, align: "right" });
    });
  });

  // Channel tracking.
  const grid = ramp(t, 15.8, 16.8);
  if (grid === 0) return;
  const measureX = w - pad - measureW * MEASURES.length;
  const lookahead = ramp(t, 17.2, 18.6);
  const scoring = ramp(t, 18.6, 19.6);

  fade(ctx, grid, () => {
    text(ctx, c.oneRow, pad, headY, { color: RUST, size: 12 });
    text(ctx, compact ? c.roadmapShort : c.roadmapLong, w - pad, headY, {
      color: RUST,
      size: 12,
      weight: 600,
      align: "right",
    });
    text(ctx, c.dateShort, dayX + dayW / 2, gridTop - 12, {
      color: INK,
      size: compact ? 10 : 11,
      align: "center",
    });
  });
  fade(ctx, lookahead, () =>
    text(ctx, compact ? c.laterShort : c.laterLong, dayX + dayW * (1 + FUTURE_DAYS / 2), gridTop - 12, {
      color: MUTED,
      size: compact ? 10 : 11,
      align: "center",
    }),
  );

  TRACKED.forEach((channel, row) => {
    const y = gridTop + row * channelH;
    const mid = y + channelH / 2;
    fade(ctx, grid, () => {
      line(ctx, pad, y, w - pad, y, LINE);
      text(ctx, channel.name, pad, mid + 4, { color: INK, size: compact ? 10.5 : 13, font: SANS });
      box(ctx, dayX + 2, y + 5, dayW - 4, channelH - 10, { fill: DEEP });
    });

    // Later days stay empty: they have no data yet.
    for (let day = 1; day <= FUTURE_DAYS; day++) {
      fade(ctx, clamp01(lookahead * FUTURE_DAYS - day + 1), () =>
        box(ctx, dayX + day * dayW + 2, y + 5, dayW - 4, channelH - 10, {
          stroke: "#c9bfb2",
          dash: [3, 3],
        }),
      );
    }
    fade(ctx, scoring, () => {
      const from = dayX + dayW;
      const to = measureX - 4;
      const u = (t * 0.22 + row * 0.13) % 1;
      line(ctx, from, mid, to, mid, "rgba(150, 69, 45, 0.35)");
      dot(ctx, lerp(from, to, u), mid, 2.6, RUST);
      MEASURES.forEach((_, m) => {
        const x = measureX + m * measureW;
        box(ctx, x + 4, mid - 9, measureW - 8, 18, { stroke: "#a99c8c", dash: [2, 3] });
        text(ctx, "–", x + measureW / 2, mid + 4, { color: MUTED, size: 11, align: "center" });
      });
    });

    // Each mark is one record citing this channel. Marks stay neutral because the
    // stance on a record combines several channels.
    channel.records.forEach((recordIndex, k) => {
      const from = 15.4 + recordIndex * 0.12;
      const u = ramp(t, from, from + 1.1);
      if (u === 0) return;
      const size = compact ? 4 : 9;
      const step = compact ? 5.5 : 15;
      const perRow = Math.min(3, channel.records.length);
      const inRow = Math.min(perRow, channel.records.length - Math.floor(k / 3) * 3);
      const lines = Math.ceil(channel.records.length / 3);
      const targetX = dayX + dayW / 2 + ((k % 3) - (inRow - 1) / 2) * step;
      const targetY = mid + (Math.floor(k / 3) - (lines - 1) / 2) * (size + 4);
      const x = lerp(w - pad - 20, targetX, u);
      const yy = lerp(tableY + (recordIndex + 0.5) * recordH, targetY, u);
      box(ctx, x - size / 2, yy - size / 2, size, size, {
        fill: RUST,
      });
    });
  });

  fade(ctx, scoring, () => {
    copy.measures.forEach((measure, m) => {
      const x = measureX + (m + 0.5) * measureW;
      text(ctx, compact ? String.fromCharCode(65 + m) : measure.short, x, gridTop - 12, {
        color: INK,
        size: 11,
        align: "center",
      });
      if (compact) {
        text(ctx, `${String.fromCharCode(65 + m)}  ${measure.long}`, pad, h - 58 + m * 18, {
          color: MUTED,
          size: 11,
          font: SANS,
        });
      }
    });
  });
}

export default function M1StoryVisual() {
  const language = useLocaleStore((state) => state.language);
  const copy = language === "zh" ? part1Zh.m1Story : part1En.m1Story;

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
    <section
      id="m1-story"
      aria-labelledby="m1-story-title"
      className="mt-12 scroll-mt-24 border-t border-line"
    >
      <div className="mx-auto w-full max-w-[1120px] px-5 py-12 sm:px-8 sm:py-14">
        <div className="max-w-[46rem]">
          <p className="eyebrow text-rust">{copy.eyebrow}</p>
          <h2
            id="m1-story-title"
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
            description="Animated story in three steps. Twenty-two finance video cards pile up, then file into a numbered list. Eight stock records appear beside the list, each with a ticker, stance, price level and links back to its episodes. The records then move into a grid with one row per channel. Later days and the columns for consistency, attribution and outcome are empty because channel tracking is still on the roadmap."
            phases={phases}
            duration={25}
            draw={draw}
            tone="light"
            canvasClassName="h-[520px] sm:h-[480px]"
          />
        </div>
        <dl className="mt-5 grid gap-4 text-xs leading-relaxed sm:grid-cols-3 sm:px-5">
          {copy.measures.map((measure) => (
            <div key={measure.short}>
              <dt className="font-medium text-ink">
                {measure.short} {copy.plannedTag}
              </dt>
              <dd className="mt-0.5 text-muted">{measure.long}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
