import { useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";
import m2Fixture from "../data/demos/m2_r2t_308.json";
import { useLocaleStore } from "../store/useLocaleStore";
import { useDemoTranslation } from "../store/useTranslation";
import M2BullTrapVisual from "./M2BullTrapVisual";
import M2Evidence from "./M2Evidence";
import M2StrategyTesterSlot from "./M2StrategyTesterSlot";
import R2TChart, {
  type OhlcvBar,
  type PivotPoint,
  type R2TChartCandidate,
} from "./R2TChart";

interface RawCandidate {
  ticker: string;
  symbol: string;
  case_id: string;
  T: string;
  close: number;
  tqc: boolean;
  p60: { value: number; date: string };
  r2t: {
    band?: [number, number];
    floor?: number;
    floor_date?: string;
    known?: string;
    reason?: string;
    reset?: string;
    tests?: string[];
    trigger?: number | null;
  };
  visual_resistance_band: {
    p_status: string;
    band_low: number | null;
    band_high: number | null;
    band_kind: string | null;
    band_tests: string[];
    first_known: string | null;
    trigger: number | null;
    trigger_why: string;
    floor: number | null;
    floor_date: string | null;
    broken_before_T: string;
    broken_date: string | null;
    state_at_T: string;
    structure: string;
    real_base: string;
    confidence: string;
    human_alignment: string | null;
  };
  outcome: {
    old: { state: string; r: number };
    new: { state: string; r: number };
    delta_r: number;
  };
  slot_label: string;
  bar_count: number;
  ohlcv: Array<[string, number, number, number, number, number]>;
}

interface Candidate extends RawCandidate {
  bars: OhlcvBar[];
  r2tBand: [number, number] | null;
}

const DISPLAY_ORDER = ["1416", "1560", "2881"];

const ZH_ENUM: Record<string, string> = {
  CLOSED_STOP: "觸發停損",
  CLOSED_TARGET: "達標獲利",
  CLOSED_TIME: "期滿出場",
  NO_P: "未給價跳過",
  NO_TRIGGER: "未觸發進場",
  ALREADY_BROKEN: "已提前突破",
  UNBROKEN: "尚未突破",
  STRAIGHT_TREND: "單邊趨勢",
  BASE_CONSOLIDATION: "整理底型",
  VALID: "有效",
  H: "高",
  M: "中",
  L: "低",
};

const ZH_TRIGGER_WHY: Record<string, string> = {
  "1416": "收斂整理區間上緣位於 11.90–12.05，低於 P60（12.35）；R2T 未找到合格雙測試而跳過此案。",
  "1560": "基準日前已提前突破整理區間（已提前突破），舊規則仍進場停損 −1.13R，R2T 未給價跳過。",
  "2881": "此案 P60、R2T 上緣與視覺壓力帶上緣都落在 156.5，新舊規則結果相同（−1.52R），用來對照兩者一致的邊界情況。",
};

const rawCandidates = m2Fixture.candidates as unknown as RawCandidate[];
const candidates: Candidate[] = rawCandidates
  .map((raw) => ({
    ...raw,
    bars: raw.ohlcv.map((row) => ({
      date: String(row[0]),
      open: Number(row[1]),
      high: Number(row[2]),
      low: Number(row[3]),
      close: Number(row[4]),
      volume: Number(row[5]),
    })),
    r2tBand:
      raw.r2t.band && raw.r2t.band.length === 2
        ? ([Number(raw.r2t.band[0]), Number(raw.r2t.band[1])] as [number, number])
        : null,
  }))
  .sort((left, right) => DISPLAY_ORDER.indexOf(left.ticker) - DISPLAY_ORDER.indexOf(right.ticker));

function formatPrice(value: number) {
  return value >= 100 ? value.toFixed(1) : value.toFixed(2);
}

function formatR(value: number) {
  return `${value >= 0 ? "+" : ""}${value.toFixed(2)}R`;
}

export default function ReplayDemo() {
  const isZh = useLocaleStore((state) => state.language) === "zh";
  const copy = useDemoTranslation().m2;
  const [selectedTicker, setSelectedTicker] = useState("1416");
  const [lookback, setLookback] = useState(100);
  const [pivot, setPivot] = useState<PivotPoint | null>(null);
  const [revealed, setRevealed] = useState(false);
  const fmtEnum = (v: string) => (isZh ? (ZH_ENUM[v] ?? v) : v);

  const candidate =
    candidates.find((item) => item.ticker === selectedTicker) ?? candidates[0];

  const chartCandidate = useMemo<R2TChartCandidate>(
    () => ({
      symbol: candidate.symbol,
      T: candidate.T,
      close: candidate.close,
      bars: candidate.bars,
      p60: candidate.p60,
      r2tBand: candidate.r2tBand,
      bandLow: candidate.visual_resistance_band.band_low,
      bandHigh: candidate.visual_resistance_band.band_high,
      tqc: candidate.tqc,
    }),
    [candidate],
  );

  const resetReplay = () => {
    setPivot(null);
    setRevealed(false);
  };

  const selectCandidate = (ticker: string) => {
    if (ticker !== selectedTicker) setSelectedTicker(ticker);
    resetReplay();
  };

  return (
    <section id="case-m2" className="scroll-mt-24 border-t border-line">
      <div className="mx-auto w-full max-w-[1120px] px-5 py-12 sm:px-8 sm:py-14">
        <M2BullTrapVisual />

        <div className="mt-10">
          <M2StrategyTesterSlot />
        </div>

        <div className="mt-12">
          <M2Evidence />
        </div>

        <p className="mt-4 border-l-2 border-rust pl-4 text-xs leading-relaxed text-muted">
          {copy.disclaimer}
        </p>

        <div id="m2-replay" className="mt-12 border-t border-line pt-10">
          <div className="max-w-[48rem]">
            <p className="eyebrow text-rust">{copy.replay.label}</p>
            <h3 className="serif-display mt-3 text-3xl text-ink sm:text-[2.2rem]">
              {copy.replay.title}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              {copy.replay.note}
            </p>
          </div>

          <div className="mt-7 border border-line bg-paper p-4 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-5">
              <div>
                <p className="font-mono text-[10px] tracking-[0.08em] text-muted uppercase">
                  {copy.tickerLabel}
                </p>
                <div
                  className="mt-2 flex flex-wrap gap-2"
                  role="group"
                  aria-label={copy.tickerLabel}
                >
                  {candidates.map((item) => {
                    const isSelected = item.ticker === selectedTicker;
                    return (
                      <button
                        key={item.ticker}
                        type="button"
                        onClick={() => selectCandidate(item.ticker)}
                        aria-pressed={isSelected}
                        className={`border px-3 py-2 text-left transition-colors ${
                          isSelected
                            ? "border-ink bg-paper-deep text-ink"
                            : "border-line bg-paper text-muted hover:border-ink hover:text-ink"
                        }`}
                      >
                        <span className="block font-mono text-xs">{item.symbol}</span>
                        <span className="mt-0.5 block font-mono text-[9px] text-muted">
                          {item.case_id} · T {item.T}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="font-mono text-[10px] tracking-[0.08em] text-muted uppercase">
                  {copy.lookbackLabel}
                </p>
                <div
                  className="mt-2 flex flex-wrap gap-1.5"
                  role="group"
                  aria-label={copy.lookbackLabel}
                >
                  {[60, 100, 260].map((value) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setLookback(value)}
                      aria-pressed={lookback === value}
                      className={`border px-2.5 py-2 font-mono text-[10px] transition-colors ${
                        lookback === value
                          ? "border-ink bg-paper-deep text-ink"
                          : "border-line bg-paper text-muted hover:border-ink hover:text-ink"
                      }`}
                    >
                      {copy.sessions.replace("{n}", String(value))}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1.42fr)_minmax(0,0.82fr)]">
              <R2TChart
                candidate={chartCandidate}
                lookback={lookback}
                pivot={pivot}
                revealed={revealed}
                onPivotChange={setPivot}
              />

              <div className="border border-line bg-paper-deep/20 p-4 sm:p-5">
                <p className="eyebrow text-rust">{copy.details.caseTitle}</p>
                <h4 className="mt-2 font-serif text-2xl leading-tight text-ink">
                  {candidate.symbol}
                </h4>
                <p className="mt-1 font-mono text-[10px] text-muted">
                  {candidate.case_id} · T {candidate.T}
                </p>

                <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 border-y border-line py-4 text-xs">
                  <div>
                    <dt className="font-mono text-[10px] text-muted uppercase">
                      {copy.details.T}
                    </dt>
                    <dd className="mt-0.5 text-ink">{candidate.T}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] text-muted uppercase">
                      {copy.details.close}
                    </dt>
                    <dd className="mt-0.5 font-mono text-ink">
                      {formatPrice(candidate.close)}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] text-muted uppercase">
                      {copy.details.slot}
                    </dt>
                    <dd className="mt-0.5 font-mono text-ink">
                      {candidate.slot_label}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] text-muted uppercase">
                      {copy.details.tqc}
                    </dt>
                    <dd className="mt-0.5 font-mono text-ink">
                      {candidate.tqc ? "TQC" : "—"}
                    </dd>
                  </div>
                </dl>

                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-line pt-4">
                  <button
                    type="button"
                    onClick={() => setRevealed((current) => !current)}
                    aria-pressed={revealed}
                    className="inline-flex items-center gap-2 bg-ink px-3.5 py-2 text-xs font-medium text-paper transition-colors hover:bg-accent"
                  >
                    <span>{revealed ? copy.chart.hide : copy.chart.reveal}</span>
                  </button>
                  <button
                    type="button"
                    onClick={resetReplay}
                    className="inline-flex items-center gap-2 border border-line bg-paper px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:border-ink"
                  >
                    <span aria-hidden="true" className="inline-flex items-center">
                      <RotateCcw size={13} />
                    </span>
                    <span>{copy.chart.reset}</span>
                  </button>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-muted">
                  {copy.chart.instructions}
                </p>

                <div
                  className="mt-4 border-t border-line pt-4"
                  aria-live="polite"
                >
                  {revealed ? (
                    <>
                      <dl className="mb-4 grid gap-2 border-b border-line pb-4 text-xs sm:grid-cols-3">
                        <div>
                          <dt className="font-mono text-[10px] text-muted uppercase">
                            {copy.details.old}
                          </dt>
                          <dd className="mt-0.5 text-ink">
                            {fmtEnum(candidate.outcome.old.state)} ·{" "}
                            {formatR(candidate.outcome.old.r)}
                          </dd>
                        </div>
                        <div>
                          <dt className="font-mono text-[10px] text-muted uppercase">
                            {copy.details.new}
                          </dt>
                          <dd className="mt-0.5 text-ink">
                            {fmtEnum(candidate.outcome.new.state)} ·{" "}
                            {formatR(candidate.outcome.new.r)}
                          </dd>
                        </div>
                        <div>
                          <dt className="font-mono text-[10px] text-muted uppercase">
                            {copy.details.delta}
                          </dt>
                          <dd className="mt-0.5 font-mono text-ink">
                            {formatR(candidate.outcome.delta_r)}
                          </dd>
                        </div>
                      </dl>
                      <p className="eyebrow text-muted">{copy.chart.levelsTitle}</p>
                      <div className="mt-3 grid gap-3">
                        <article className="border border-line bg-paper p-3">
                          <p className="eyebrow text-muted">{copy.details.p60Title}</p>
                          <p className="mt-1 font-serif text-2xl leading-none text-ink">
                            {formatPrice(candidate.p60.value)}
                          </p>
                          <p className="mt-1.5 font-mono text-[10px] text-muted">
                            {copy.details.date}: {candidate.p60.date}
                          </p>
                        </article>

                        <article className="border border-line bg-paper p-3">
                          <p className="eyebrow text-muted">{copy.details.r2tTitle}</p>
                          <p className="mt-1 font-serif text-2xl leading-none text-ink">
                            {candidate.r2tBand
                              ? `${formatPrice(candidate.r2tBand[0])} – ${formatPrice(candidate.r2tBand[1])}`
                              : copy.details.noR2tBand}
                          </p>
                          <ul className="mt-2 space-y-1 font-mono text-[10px] text-muted">
                            {candidate.r2t.reason ? (
                              <li>
                                {copy.details.reason}: {candidate.r2t.reason}
                              </li>
                            ) : null}
                            {candidate.r2t.trigger != null ? (
                              <li>
                                {copy.details.trigger}:{" "}
                                {formatPrice(candidate.r2t.trigger)}
                              </li>
                            ) : null}
                            {candidate.r2t.floor != null ? (
                              <li>
                                {copy.details.floor}:{" "}
                                {formatPrice(candidate.r2t.floor)}
                                {candidate.r2t.floor_date
                                  ? ` (${candidate.r2t.floor_date})`
                                  : ""}
                              </li>
                            ) : null}
                            {candidate.r2t.known ? (
                              <li>
                                {copy.details.known}: {candidate.r2t.known}
                              </li>
                            ) : null}
                            {candidate.r2t.reset ? (
                              <li>
                                {copy.details.resetDate}: {candidate.r2t.reset}
                              </li>
                            ) : null}
                          </ul>
                          {candidate.r2t.tests?.length ? (
                            <p className="mt-2 text-xs leading-relaxed text-muted">
                              {candidate.r2t.tests.join(", ")}
                            </p>
                          ) : null}
                        </article>

                        <article className="border border-line bg-paper p-3">
                          <p className="eyebrow text-muted">{copy.details.bandTitle}</p>
                          <p className="mt-1 font-serif text-2xl leading-none text-ink">
                            {candidate.visual_resistance_band.band_low !== null &&
                            candidate.visual_resistance_band.band_high !== null
                              ? `${formatPrice(candidate.visual_resistance_band.band_low)} – ${formatPrice(candidate.visual_resistance_band.band_high)}`
                              : copy.details.noVisualBand}
                          </p>
                          <p className="mt-2 font-mono text-[10px] leading-relaxed text-muted">
                            {copy.details.state}:{" "}
                            {fmtEnum(candidate.visual_resistance_band.p_status)} ·{" "}
                            {fmtEnum(candidate.visual_resistance_band.state_at_T)} ·{" "}
                            {fmtEnum(candidate.visual_resistance_band.structure)} ·{" "}
                            {copy.details.confidence}{" "}
                            {fmtEnum(candidate.visual_resistance_band.confidence)}
                          </p>
                          {candidate.visual_resistance_band.trigger !== null ? (
                            <p className="mt-1 font-mono text-[10px] text-muted">
                              {copy.details.trigger}:{" "}
                              {formatPrice(candidate.visual_resistance_band.trigger)}
                            </p>
                          ) : null}
                          <p className="mt-2 text-xs leading-relaxed text-muted">
                            {isZh
                              ? (ZH_TRIGGER_WHY[candidate.ticker] ??
                                  candidate.visual_resistance_band.trigger_why)
                              : candidate.visual_resistance_band.trigger_why}
                          </p>
                          {candidate.visual_resistance_band.band_tests.length > 0 ? (
                            <ul className="mt-2 space-y-1 border-t border-line pt-2 text-[10px] leading-relaxed text-muted">
                              {candidate.visual_resistance_band.band_tests.map((test) => (
                                <li key={test}>{test}</li>
                              ))}
                            </ul>
                          ) : null}
                        </article>
                      </div>
                    </>
                  ) : (
                    <p className="text-xs leading-relaxed text-muted">
                      {copy.chart.hiddenNote}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>

          <p className="mt-3 font-mono text-[10px] leading-relaxed tracking-[0.03em] text-muted">
            {copy.sourceLine}
          </p>
        </div>
      </div>
    </section>
  );
}
