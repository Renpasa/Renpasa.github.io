import { useState } from "react";
import { ArrowLeft, ArrowRight, ChevronDown } from "lucide-react";
import aeFixture from "../data/demos/ae_396.json";
import { useLocaleStore } from "../store/useLocaleStore";
import { useDemoTranslation } from "../store/useTranslation";
import AEOptimizationLab from "./AEOptimizationLab";

const formatNumber = (value: number) => value.toLocaleString("en-US");

export default function AEFactoryDemo() {
  const zh = useLocaleStore((state) => state.language) === "zh";
  const copy = useDemoTranslation().aeFactory;
  const [stepIndex, setStepIndex] = useState(0);
  const ae = aeFixture;
  const before = ae.arms.before;
  const after = ae.arms.after;
  const yesNo = (value: boolean) => (value ? copy.values.yes : copy.values.no);
  const reasoningDisplay = copy.values.reasoningMax;

  const stepMetrics: Array<Array<{ label: string; value: string }>> = [
    [
      { label: copy.stepLabels.task, value: copy.values.freshTakeover },
      { label: copy.stepLabels.runs, value: copy.comparison.nValue },
    ],
    [
      { label: copy.stepLabels.model, value: ae.design.model },
      { label: copy.stepLabels.reasoningSetting, value: reasoningDisplay },
      {
        label: copy.stepLabels.sameGithubState,
        value: yesNo(ae.design.same_github_state),
      },
      { label: copy.stepLabels.isolatedCopies, value: copy.values.twoCopies },
      {
        label: copy.stepLabels.authority,
        value: yesNo(ae.design.both_arms_correct_authority),
      },
    ],
    [
      { label: copy.stepLabels.beforeArm, value: copy.comparison.beforeLabel },
      { label: copy.stepLabels.afterArm, value: copy.comparison.afterLabel },
      {
        label: copy.stepLabels.wallTime,
        value: `${before.wall_seconds}s → ${after.wall_seconds}s`,
      },
    ],
    [
      {
        label: copy.stepLabels.toolCalls,
        value: `${before.tool_calls} → ${after.tool_calls}`,
      },
      {
        label: copy.stepLabels.inputTokens,
        value: `${formatNumber(before.input_tokens)} → ${formatNumber(after.input_tokens)}`,
      },
      {
        label: copy.stepLabels.outputTokens,
        value: `${formatNumber(before.output_tokens)} → ${formatNumber(after.output_tokens)}`,
      },
      {
        label: copy.stepLabels.selfReportedContext,
        value: `${before.self_reported_chars_approx} → ${after.self_reported_chars_approx}`,
      },
    ],
    [],
    [
      {
        label: copy.stepLabels.outcome,
        value: copy.values.merged,
      },
    ],
  ];

  const comparisonMetrics = [
    {
      label: copy.comparison.metrics.selfReportedContext,
      before: before.self_reported_chars_approx,
      after: after.self_reported_chars_approx,
    },
    {
      label: copy.comparison.metrics.toolCalls,
      before: String(before.tool_calls),
      after: String(after.tool_calls),
    },
    {
      label: copy.comparison.metrics.inputTokens,
      before: formatNumber(before.input_tokens),
      after: formatNumber(after.input_tokens),
    },
    {
      label: copy.comparison.metrics.outputTokens,
      before: formatNumber(before.output_tokens),
      after: formatNumber(after.output_tokens),
    },
    {
      label: copy.comparison.metrics.wallTime,
      before: `${before.wall_seconds}s`,
      after: `${after.wall_seconds}s`,
    },
    {
      label: copy.comparison.metrics.listPrice,
      before: `$${before.nominal_list_price_usd.toFixed(4)}`,
      after: `$${after.nominal_list_price_usd.toFixed(4)}`,
    },
  ];

  return (
    <>
      <AEOptimizationLab />

      <section
        id="ae-factory-demo"
        aria-labelledby="ae-demo-title"
        className="scroll-mt-24 border-t border-line bg-paper-deep/15"
      >
        <div className="mx-auto w-full max-w-[1120px] px-5 py-12 sm:px-8 sm:py-14">
          <div className="max-w-[46rem]">
            <p className="eyebrow text-rust">{copy.eyebrow}</p>
            <h2
              id="ae-demo-title"
              className="serif-display mt-3 text-3xl text-ink sm:text-[2.35rem]"
            >
              {copy.comparison.title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">{copy.comparison.note}</p>
          </div>

          <article className="mt-7 border border-line bg-paper p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="eyebrow text-rust">{copy.comparison.label}</p>
                <p className="mt-1.5 text-sm text-muted">
                  {zh
                    ? "支持上方實驗 02（Playbook 消融）的直接原始執行紀錄。"
                    : "Direct raw run receipt backing Experiment 02 (Playbook ablation) above."}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="border border-line bg-paper-deep/40 px-2.5 py-1 font-mono text-[10px] tracking-[0.08em] text-ink uppercase">
                  {copy.comparison.nValue}
                </span>
                <span className="border border-line bg-paper-deep/40 px-2.5 py-1 font-mono text-[10px] tracking-[0.08em] text-ink uppercase">
                  {copy.comparison.costValue}
                </span>
              </div>
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {[
                {
                  label: copy.comparison.beforeLabel,
                  key: "before" as const,
                },
                {
                  label: copy.comparison.afterLabel,
                  key: "after" as const,
                },
              ].map((arm) => (
                <div key={arm.key} className="border border-line bg-paper-deep/25 p-4">
                  <p className="eyebrow text-muted">{arm.label}</p>
                  <dl className="mt-4 space-y-3">
                    {comparisonMetrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="flex items-baseline justify-between gap-3 border-b border-line pb-2 last:border-b-0 last:pb-0"
                      >
                        <dt className="text-xs leading-snug text-muted">
                          {metric.label}
                        </dt>
                        <dd className="text-right font-mono text-[11px] leading-snug text-ink">
                          {metric[arm.key]}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>

            <p className="mt-4 font-mono text-[10px] leading-relaxed tracking-[0.03em] text-muted">
              {copy.comparison.costNote}
            </p>
            <p className="mt-1.5 font-mono text-[10px] leading-relaxed tracking-[0.03em] text-muted">
              {copy.comparison.sourceNote}
            </p>
          </article>

          <details className="disclosure-card group mt-4 border border-line bg-paper">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-4 p-5 sm:p-6 [&::-webkit-details-marker]:hidden">
              <span className="block max-w-[44rem]">
                <span className="eyebrow block text-rust">{copy.title}</span>
                <span className="mt-1.5 block text-sm leading-relaxed text-muted">
                  {copy.note}
                </span>
              </span>
              <ChevronDown
                size={16}
                aria-hidden="true"
                className="disclosure-chevron mt-0.5 flex-none text-rust transition-transform"
              />
            </summary>

            <div className="border-t border-line p-5 sm:p-6">
              <div className="grid gap-5 lg:grid-cols-[0.86fr_1.14fr]">
                <ol className="grid content-start gap-2" aria-label={copy.selectedStepLabel}>
                  {copy.steps.map((step, index) => {
                    const active = index === stepIndex;
                    return (
                      <li key={step.title}>
                        <button
                          type="button"
                          onClick={() => setStepIndex(index)}
                          aria-current={active ? "step" : undefined}
                          className={`flex w-full items-center gap-3 border px-3 py-3 text-left transition-colors ${
                            active
                              ? "border-ink bg-paper-deep text-ink"
                              : "border-line bg-paper text-muted hover:border-ink hover:text-ink"
                          }`}
                        >
                          <span
                            className={`font-mono text-[10px] ${
                              active ? "text-rust" : "text-muted"
                            }`}
                          >
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span className="text-sm font-medium">{step.title}</span>
                          {active ? (
                            <span
                              aria-hidden="true"
                              className="ml-auto h-1.5 w-1.5 rounded-full bg-rust"
                            />
                          ) : null}
                        </button>
                      </li>
                    );
                  })}
                </ol>

                <div
                  className="border border-line bg-paper p-5 sm:p-6"
                  aria-live="polite"
                  aria-label={copy.selectedStepLabel}
                >
                  <p className="eyebrow text-rust">
                    {copy.stepCounter
                      .replace("{n}", String(stepIndex + 1))
                      .replace("{total}", String(copy.steps.length))}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl text-ink">
                    {copy.steps[stepIndex].title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {copy.steps[stepIndex].body}
                  </p>

                  {stepIndex === 4 ? (
                    <div className="mt-5 border-t border-line pt-4">
                      <p className="eyebrow text-muted">{copy.comparison.deltasTitle}</p>
                      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                        {copy.comparison.reportedDeltas.map((delta) => (
                          <li
                            key={delta.label}
                            className="border border-line bg-paper-deep/30 p-3"
                          >
                            <p className="font-serif text-xl leading-none text-ink">
                              {delta.value}
                            </p>
                            <p className="mt-1.5 text-xs text-muted">{delta.label}</p>
                          </li>
                        ))}
                        <li className="border border-line bg-paper-deep/30 p-3">
                          <p className="font-serif text-xl leading-none text-ink">
                            {copy.values.unknown}
                          </p>
                          <p className="mt-1.5 text-xs text-muted">
                            {copy.stepLabels.billedCost}
                          </p>
                        </li>
                      </ul>
                    </div>
                  ) : (
                    <dl className="mt-5 grid gap-3 border-t border-line pt-4 sm:grid-cols-2">
                      {stepMetrics[stepIndex].map((metric) => (
                        <div key={metric.label} className="min-w-0">
                          <dt className="font-mono text-[10px] tracking-[0.08em] text-muted uppercase">
                            {metric.label}
                          </dt>
                          <dd className="mt-1 break-words text-sm leading-snug text-ink">
                            {metric.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  )}

                  {stepIndex === 5 ? (
                    <p className="mt-4 border-l-2 border-line pl-3 text-xs leading-relaxed text-muted">
                      {copy.values.finalHeadNote}
                    </p>
                  ) : null}

                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setStepIndex((current) => Math.max(0, current - 1))
                      }
                      disabled={stepIndex === 0}
                      className="inline-flex items-center gap-2 border border-line bg-paper px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:border-ink disabled:cursor-not-allowed disabled:opacity-45"
                    >
                      <span aria-hidden="true" className="inline-flex items-center">
                        <ArrowLeft size={14} />
                      </span>
                      <span>{copy.prev}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setStepIndex((current) =>
                          Math.min(copy.steps.length - 1, current + 1),
                        )
                      }
                      disabled={stepIndex === copy.steps.length - 1}
                      className="inline-flex items-center gap-2 bg-ink px-3.5 py-2 text-xs font-medium text-paper transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-45"
                    >
                      <span>{copy.next}</span>
                      <span aria-hidden="true" className="inline-flex items-center">
                        <ArrowRight size={14} />
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </details>
        </div>
      </section>
    </>
  );
}
