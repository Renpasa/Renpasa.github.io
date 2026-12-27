import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  type ChangeEvent,
  type CSSProperties,
} from "react";
import {
  CandlestickSeries,
  ColorType,
  LineStyle,
  createChart,
  type IChartApi,
  type IPriceLine,
  type ISeriesApi,
  type MouseEventParams,
  type Time,
} from "lightweight-charts";
import { useDemoTranslation } from "../store/useTranslation";

export interface OhlcvBar {
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface R2TChartCandidate {
  symbol: string;
  T: string;
  close: number;
  bars: OhlcvBar[];
  p60: { value: number; date: string };
  r2tBand: [number, number] | null;
  bandLow: number | null;
  bandHigh: number | null;
  tqc: boolean;
}

export interface PivotPoint {
  price: number;
  date: string;
}

interface R2TChartProps {
  candidate: R2TChartCandidate;
  lookback: number;
  pivot: PivotPoint | null;
  revealed: boolean;
  onPivotChange: (pivot: PivotPoint) => void;
}

const CHART_COLORS = {
  paper: "#fffefb",
  ink: "#1b1c1a",
  muted: "#625e58",
  line: "#e9e3da",
  accent: "#96452d",
  up: "#2f6b52",
  down: "#a23f33",
  p60: "#26566f",
  r2t: "#9d4c14",
};

function formatPrice(value: number) {
  return value >= 100 ? value.toFixed(1) : value.toFixed(2);
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export default function R2TChart({
  candidate,
  lookback,
  pivot,
  revealed,
  onPivotChange,
}: R2TChartProps) {
  const m2Copy = useDemoTranslation().m2;
  const chartCopy = m2Copy.chart;
  const step2 = m2Copy.details;
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const bandRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const seriesRef = useRef<ISeriesApi<"Candlestick"> | null>(null);
  const visibleBarsRef = useRef<OhlcvBar[]>([]);
  const onPivotChangeRef = useRef(onPivotChange);
  useEffect(() => {
    onPivotChangeRef.current = onPivotChange;
  }, [onPivotChange]);
  const sliderId = useId();
  const captionId = useId();

  const bars = useMemo(
    () => candidate.bars.slice(-lookback),
    [candidate.bars, lookback],
  );

  const levelValues: number[] = [];
  if (revealed) {
    levelValues.push(candidate.p60.value);
    if (candidate.r2tBand) levelValues.push(...candidate.r2tBand);
    if (candidate.bandLow !== null) levelValues.push(candidate.bandLow);
    if (candidate.bandHigh !== null) levelValues.push(candidate.bandHigh);
  }

  const dataMin = Math.min(
    ...bars.map((bar) => bar.low),
    ...levelValues,
  );
  const dataMax = Math.max(
    ...bars.map((bar) => bar.high),
    ...levelValues,
  );
  const priceSpan = dataMax - dataMin;
  const sliderStep = priceSpan < 5 ? 0.05 : priceSpan < 150 ? 0.5 : 1;
  const sliderMin = dataMin;
  const sliderMax = dataMax;
  const sliderMid =
    Math.round((sliderMin + sliderMax) / 2 / sliderStep) * sliderStep;
  const sliderValue = clamp(pivot?.price ?? sliderMid, sliderMin, sliderMax);
  const lastBar = bars[bars.length - 1];

  const pivotText = pivot
    ? chartCopy.pivotSet
        .replace("{price}", formatPrice(pivot.price))
        .replace("{date}", pivot.date)
    : chartCopy.pivotNotSet;
  const ariaLabel = chartCopy.ariaLabel
    .replace("{symbol}", candidate.symbol)
    .replace("{pivot}", pivotText);
  const rangeNote = chartCopy.rangeNote
    .replace("{shown}", String(bars.length))
    .replace("{total}", String(candidate.bars.length))
    .replace("{T}", candidate.T);

  const updateBand = useCallback(() => {
    const bandElement = bandRef.current;
    const chart = chartRef.current;
    const series = seriesRef.current;
    if (!bandElement) return;
    if (
      !revealed ||
      candidate.bandLow === null ||
      candidate.bandHigh === null ||
      !chart ||
      !series
    ) {
      bandElement.style.display = "none";
      return;
    }
    const upper = Math.max(candidate.bandLow, candidate.bandHigh);
    const lower = Math.min(candidate.bandLow, candidate.bandHigh);
    const topY = series.priceToCoordinate(upper);
    const bottomY = series.priceToCoordinate(lower);
    if (topY === null || bottomY === null) {
      bandElement.style.display = "none";
      return;
    }
    const pane = chart.paneSize();
    bandElement.style.display = "block";
    bandElement.style.top = `${Math.min(topY, bottomY)}px`;
    bandElement.style.left = "0px";
    bandElement.style.width = `${pane.width}px`;
    bandElement.style.height = `${Math.max(1, Math.abs(bottomY - topY))}px`;
  }, [candidate.bandHigh, candidate.bandLow, revealed]);
  const updateBandRef = useRef(updateBand);
  useEffect(() => {
    updateBandRef.current = updateBand;
  }, [updateBand]);

  const clickHandler = useCallback(
    (param: MouseEventParams<Time>) => {
    const chart = chartRef.current;
    const series = seriesRef.current;
    if (!chart || !series || !param.point) return;
    const pane = chart.paneSize();
    if (
      param.point.x < 0 ||
      param.point.x > pane.width ||
      param.point.y < 0 ||
      param.point.y > pane.height
    ) {
      return;
    }
    const rawPrice = series.coordinateToPrice(param.point.y);
    if (rawPrice === null) return;
    const visible = visibleBarsRef.current;
    if (visible.length === 0) return;
    let date = visible[visible.length - 1].date;
    if (typeof param.time === "string") {
      date = param.time;
    } else {
      const logical = chart.timeScale().coordinateToLogical(param.point.x);
      if (logical !== null) {
        const index = clamp(Math.round(logical), 0, visible.length - 1);
        date = visible[index].date;
      }
    }
    const price = clamp(
      Math.round(rawPrice / sliderStep) * sliderStep,
      sliderMin,
      sliderMax,
    );
    onPivotChangeRef.current({ price: Number(price.toFixed(2)), date });
    },
    [sliderMax, sliderMin, sliderStep],
  );
  const clickHandlerRef = useRef(clickHandler);
  useEffect(() => {
    clickHandlerRef.current = clickHandler;
  }, [clickHandler]);

  useEffect(() => {
    const container = chartContainerRef.current;
    if (!container) return;
    const newChart = createChart(container, {
      autoSize: true,
      layout: {
        background: { type: ColorType.Solid, color: CHART_COLORS.paper },
        textColor: CHART_COLORS.muted,
        fontFamily:
          '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
        fontSize: 11,
        attributionLogo: true,
      },
      grid: {
        vertLines: { color: CHART_COLORS.line, style: LineStyle.Solid },
        horzLines: { color: CHART_COLORS.line, style: LineStyle.Solid },
      },
      crosshair: {
        vertLine: {
          color: CHART_COLORS.accent,
          width: 1,
          style: LineStyle.Dashed,
          labelBackgroundColor: CHART_COLORS.ink,
        },
        horzLine: {
          color: CHART_COLORS.accent,
          width: 1,
          style: LineStyle.Dashed,
          labelBackgroundColor: CHART_COLORS.ink,
        },
      },
      rightPriceScale: {
        borderColor: "#d8cfc4",
        scaleMargins: { top: 0.14, bottom: 0.12 },
      },
      timeScale: {
        borderColor: "#d8cfc4",
        rightOffset: 2,
      },
      handleScroll: {
        mouseWheel: true,
        pressedMouseMove: true,
        horzTouchDrag: true,
        vertTouchDrag: false,
      },
      handleScale: {
        mouseWheel: true,
        pinch: true,
        axisPressedMouseMove: true,
        axisDoubleClickReset: true,
      },
    });
    const series = newChart.addSeries(CandlestickSeries, {
      upColor: CHART_COLORS.up,
      downColor: CHART_COLORS.down,
      borderUpColor: CHART_COLORS.up,
      borderDownColor: CHART_COLORS.down,
      wickUpColor: CHART_COLORS.up,
      wickDownColor: CHART_COLORS.down,
      borderVisible: false,
      priceLineVisible: false,
      lastValueVisible: true,
    });
    chartRef.current = newChart;
    seriesRef.current = series;

    const handleClick = (param: MouseEventParams<Time>) =>
      clickHandlerRef.current(param);
    const handleRange = () => updateBandRef.current();
    newChart.subscribeClick(handleClick);
    newChart.timeScale().subscribeVisibleLogicalRangeChange(handleRange);
    newChart.timeScale().subscribeSizeChange(handleRange);

    return () => {
      newChart.unsubscribeClick(handleClick);
      newChart.timeScale().unsubscribeVisibleLogicalRangeChange(handleRange);
      newChart.timeScale().unsubscribeSizeChange(handleRange);
      chartRef.current = null;
      seriesRef.current = null;
      newChart.remove();
    };
  }, []);

  useEffect(() => {
    const chart = chartRef.current;
    const series = seriesRef.current;
    if (!chart || !series) return;
    visibleBarsRef.current = bars;
    const precision = candidate.close >= 100 ? 1 : 2;
    series.applyOptions({
      priceFormat: {
        type: "price",
        precision,
        minMove: precision === 1 ? 0.1 : 0.01,
      },
    });
    series.setData(
      bars.map((bar) => ({
        time: bar.date,
        open: bar.open,
        high: bar.high,
        low: bar.low,
        close: bar.close,
      })),
    );
    chart.timeScale().fitContent();
    const frame = requestAnimationFrame(() => updateBandRef.current());
    return () => cancelAnimationFrame(frame);
  }, [bars, candidate.close]);

  useEffect(() => {
    const chart = chartRef.current;
    const series = seriesRef.current;
    if (!chart || !series) return;
    const lines: IPriceLine[] = [];
    const addLine = (options: {
      price: number;
      color: string;
      lineWidth: 1 | 2;
      lineStyle: LineStyle;
      title: string;
      axisLabelVisible?: boolean;
    }) => {
      const line = series.createPriceLine({
        ...options,
        axisLabelVisible: options.axisLabelVisible ?? true,
      });
      lines.push(line);
    };

    if (revealed) {
      addLine({
        price: candidate.p60.value,
        color: CHART_COLORS.p60,
        lineWidth: 2,
        lineStyle: LineStyle.Solid,
        title: "P60",
      });
      if (candidate.r2tBand) {
        const upper = Math.max(candidate.r2tBand[0], candidate.r2tBand[1]);
        const lower = Math.min(candidate.r2tBand[0], candidate.r2tBand[1]);
        addLine({
          price: upper,
          color: CHART_COLORS.r2t,
          lineWidth: 1,
          lineStyle: LineStyle.Dashed,
          title: "R2T",
          axisLabelVisible: upper !== candidate.p60.value,
        });
        addLine({
          price: lower,
          color: CHART_COLORS.r2t,
          lineWidth: 1,
          lineStyle: LineStyle.Dashed,
          title: "R2T",
          axisLabelVisible: false,
        });
      }
    }
    if (pivot) {
      addLine({
        price: pivot.price,
        color: CHART_COLORS.accent,
        lineWidth: 2,
        lineStyle: LineStyle.Dashed,
        title: chartCopy.legend.pivot,
      });
    }
    const frame = requestAnimationFrame(() => updateBandRef.current());
    return () => {
      cancelAnimationFrame(frame);
      if (chartRef.current) {
        for (const line of lines) series.removePriceLine(line);
      }
    };
  }, [
    candidate.bandHigh,
    candidate.bandLow,
    candidate.p60.value,
    candidate.r2tBand,
    chartCopy.legend.pivot,
    pivot,
    revealed,
  ]);

  useEffect(() => {
    const frame = requestAnimationFrame(() => updateBandRef.current());
    return () => cancelAnimationFrame(frame);
  }, [candidate.bandHigh, candidate.bandLow, revealed]);

  const handleSliderChange = (event: ChangeEvent<HTMLInputElement>) => {
    const price = Number(event.target.value);
    onPivotChange({
      price,
      date: pivot?.date ?? lastBar.date,
    });
  };

  return (
    <figure className="min-w-0">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="eyebrow text-rust">
            {candidate.symbol} · T {candidate.T}
          </p>
          <p className="mt-1 font-mono text-[10px] tracking-[0.04em] text-muted">
            {formatPrice(candidate.close)} {chartCopy.close} ·{" "}
            {candidate.tqc ? "TQC" : chartCopy.nonTqc}
          </p>
        </div>
        <ul className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] text-muted">
          <li className="inline-flex items-center gap-1.5">
            <span aria-hidden="true" className="h-2 w-2 bg-pass" />
            {chartCopy.legend.up}
          </li>
          <li className="inline-flex items-center gap-1.5">
            <span aria-hidden="true" className="h-2 w-2 bg-fail" />
            {chartCopy.legend.down}
          </li>
          {pivot ? (
            <li className="inline-flex items-center gap-1.5">
              <span aria-hidden="true" className="chart-key-pivot" />
              {chartCopy.legend.pivot}
            </li>
          ) : null}
          {revealed ? (
            <>
              <li className="inline-flex items-center gap-1.5">
                <span aria-hidden="true" className="chart-key-p60" />
                {chartCopy.legend.p60}
              </li>
              <li className="inline-flex items-center gap-1.5">
                <span aria-hidden="true" className="chart-key-r2t" />
                {chartCopy.legend.r2t}
              </li>
              <li className="inline-flex items-center gap-1.5">
                <span aria-hidden="true" className="chart-key-band" />
                {chartCopy.legend.band}
              </li>
            </>
          ) : null}
        </ul>
      </div>

      <div
        className="relative mt-3 h-[320px] w-full overflow-hidden border border-line bg-[#fffefb] sm:h-[370px]"
        role="img"
        aria-label={ariaLabel}
        aria-describedby={captionId}
      >
        <div ref={chartContainerRef} className="h-full w-full" />
        <div
          ref={bandRef}
          aria-hidden="true"
          className="chart-visual-band pointer-events-none absolute left-0 top-0 z-[2] hidden"
        />
      </div>

      <figcaption
        id={captionId}
        className="mt-2 text-xs leading-relaxed text-muted"
      >
        {rangeNote} {chartCopy.zoomHint}
      </figcaption>

      <div className="mt-3 grid gap-2 sm:grid-cols-[auto_1fr_auto] sm:items-center sm:gap-3">
        <label
          htmlFor={sliderId}
          className="font-mono text-[10px] tracking-[0.06em] text-muted uppercase"
        >
          {chartCopy.sliderLabel}
        </label>
        <input
          id={sliderId}
          type="range"
          min={sliderMin}
          max={sliderMax}
          step={sliderStep}
          value={sliderValue}
          onChange={handleSliderChange}
          aria-valuetext={pivotText}
          style={
            {
              "--control-value": String(sliderValue),
              "--attr-min": String(sliderMin),
              "--attr-max": String(sliderMax),
            } as CSSProperties
          }
          className="r2t-slider w-full"
        />
        <output
          htmlFor={sliderId}
          className="font-mono text-[11px] leading-snug text-ink"
        >
          {pivot ? pivotText : chartCopy.pivotNotSet}
        </output>
      </div>

      <details className="mt-3 border border-line bg-paper p-3">
        <summary className="cursor-pointer font-mono text-[10px] tracking-[0.06em] text-muted uppercase">
          {chartCopy.tableSummary}
        </summary>
        <div className="mt-3 grid gap-4">
          <div>
            <p className="eyebrow text-muted">{chartCopy.levelsTitle}</p>
            <ul className="mt-2 space-y-1 font-mono text-[10px] text-muted">
              <li>
                {chartCopy.legend.p60}: {formatPrice(candidate.p60.value)} ·{" "}
                {candidate.p60.date}
              </li>
              <li>
                {chartCopy.legend.r2t}:{" "}
                {candidate.r2tBand
                  ? `${formatPrice(candidate.r2tBand[0])} – ${formatPrice(candidate.r2tBand[1])}`
                  : step2.noR2tBand}
              </li>
              <li>
                {chartCopy.legend.band}:{" "}
                {candidate.bandLow !== null && candidate.bandHigh !== null
                  ? `${formatPrice(candidate.bandLow)} – ${formatPrice(candidate.bandHigh)}`
                  : step2.noVisualBand}
              </li>
              <li>
                {chartCopy.legend.pivot}: {pivot ? pivotText : chartCopy.pivotNotSet}
              </li>
            </ul>
          </div>

          <div className="table-wrapper">
            <table className="mini-table">
              <caption className="sr-only">{chartCopy.latestBarsTitle}</caption>
              <thead>
                <tr>
                  <th scope="col">{chartCopy.date}</th>
                  <th scope="col">{chartCopy.open}</th>
                  <th scope="col">{chartCopy.high}</th>
                  <th scope="col">{chartCopy.low}</th>
                  <th scope="col">{chartCopy.close}</th>
                </tr>
              </thead>
              <tbody>
                {candidate.bars.slice(-10).map((bar) => (
                  <tr key={bar.date}>
                    <th scope="row">{bar.date}</th>
                    <td>{formatPrice(bar.open)}</td>
                    <td>{formatPrice(bar.high)}</td>
                    <td>{formatPrice(bar.low)}</td>
                    <td>{formatPrice(bar.close)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs leading-relaxed text-muted">
            {chartCopy.tableNote}
          </p>
        </div>
      </details>
    </figure>
  );
}
