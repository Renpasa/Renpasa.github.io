import m2Fixture from "../data/demos/m2_r2t_308.json";
import { useDemoTranslation } from "../store/useTranslation";

const cohort = m2Fixture.cohort_audit;
const primary = cohort.primary_2026_09_30;
const decomposition = m2Fixture.tqc_138_decomposition;
const excluded = cohort.frozen_scan_rows - cohort.visual_cases_read;

function formatR(value: number) {
  return `${value >= 0 ? "+" : ""}${value.toFixed(2)}R`;
}

export default function M2Evidence() {
  const copy = useDemoTranslation().m2.overview;

  const auditStats = [
    {
      value: cohort.frozen_scan_rows.toLocaleString("en-US"),
      label: copy.frozenRowsLabel,
      note: "",
    },
    {
      value: cohort.visual_cases_read.toLocaleString("en-US"),
      label: copy.visualCasesLabel,
      note: `${excluded} ${copy.excludedLabel}`,
    },
    {
      value: primary.valid_unbroken.toLocaleString("en-US"),
      label: copy.alignmentLabel,
      note: "",
    },
    {
      value: primary.tqc.toLocaleString("en-US"),
      label: copy.tqcLabel,
      note: "",
    },
  ];

  return (
    <section id="m2-evidence" aria-labelledby="m2-evidence-title">
      {/* Positioning: Strategy Research Lab + Open-Source Tooling */}
      <div className="max-w-[54rem]">
        <p className="eyebrow text-rust">{copy.labEyebrow}</p>
        <h2
          id="m2-evidence-title"
          className="serif-display mt-3 text-3xl text-ink sm:text-[2.35rem]"
        >
          {copy.labTitle}
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-muted sm:text-[0.95rem]">
          {copy.labIntro}
        </p>
      </div>

      <div className="mt-6 border border-line bg-paper-deep/35 p-4 sm:p-5">
        <p className="eyebrow text-rust">{copy.toolingLabel}</p>
        <p className="mt-2 text-sm leading-relaxed text-ink">
          {copy.toolingBody}
        </p>
      </div>

      {/* Four Verified Gates: Data Integrity -> Denominator Bias -> Construct/Proxy -> What Was Actually Rejected */}
      <div className="mt-8">
        <p className="eyebrow text-muted">{copy.gatesLabel}</p>
        <ol className="mt-4 grid gap-4 md:grid-cols-2">
          {copy.gates.map((gate) => (
            <li
              key={gate.step}
              className="flex h-full flex-col border border-line bg-paper p-5"
            >
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-mono text-[10px] tracking-[0.1em] text-rust">
                  {gate.step}
                </span>
                <span className="font-mono text-[10px] tracking-[0.06em] text-muted uppercase">
                  {gate.tag}
                </span>
              </div>
              <h3 className="mt-2.5 font-serif text-[1.35rem] leading-tight text-ink">
                {gate.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                {gate.body}
              </p>
              <ul className="mt-3 space-y-1.5 border-t border-line pt-3">
                {gate.facts.map((fact) => (
                  <li
                    key={fact}
                    className="flex gap-2 text-xs leading-relaxed text-ink"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1 w-1 flex-none bg-rust"
                    />
                    <span>{fact}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>

      {/* Quantitative Cohort & R2T Decomposition Receipt (direct extension of Act 2 & Gate 04) */}
      <article className="mt-8 border border-line bg-paper p-5 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <p className="eyebrow text-rust">{copy.quantLabel}</p>
            <h3 className="mt-1.5 font-serif text-2xl leading-tight text-ink">
              {copy.quantTitle}
            </h3>
          </div>
          <p className="font-mono text-[11px] tracking-[0.03em] text-muted">
            {cohort.frozen_scan_rows} → {cohort.visual_cases_read} · {excluded}{" "}
            {copy.excludedLabel}
          </p>
        </div>

        <div className="mt-5 grid gap-6 lg:grid-cols-2">
          <div>
            <h4 className="eyebrow text-muted">{copy.auditTitle}</h4>
            <p className="mt-1.5 text-xs leading-relaxed text-muted">{copy.auditNote}</p>
            <dl className="mt-3 grid grid-cols-2 gap-2">
              {auditStats.map((stat) => (
                <div key={stat.label} className="border border-line bg-paper-deep/20 p-3">
                  <dt className="text-[11px] leading-snug text-ink">{stat.label}</dt>
                  <dd className="mt-1 font-serif text-2xl leading-none text-ink">
                    {stat.value}
                  </dd>
                  {stat.note ? (
                    <p className="mt-1 font-mono text-[10px] leading-snug text-muted">
                      {stat.note}
                    </p>
                  ) : null}
                </div>
              ))}
            </dl>
          </div>

          <div>
            <h4 className="eyebrow text-muted">{copy.decompositionTitle}</h4>
            <p className="mt-1.5 text-xs leading-relaxed text-muted">
              {copy.decompositionNote}
            </p>
            <dl className="mt-3 grid grid-cols-2 gap-2">
              <div className="border border-line bg-paper-deep/20 p-3">
                <dt className="text-[11px] leading-snug text-ink">{copy.noPriceLabel}</dt>
                <dd className="mt-1 font-serif text-2xl leading-none text-ink">
                  {decomposition.no_price_cases}
                </dd>
                <p className="mt-1 font-mono text-[10px] text-pass">
                  {formatR(decomposition.no_price_delta_r)}
                </p>
              </div>
              <div className="border border-line bg-paper-deep/20 p-3">
                <dt className="text-[11px] leading-snug text-ink">
                  {copy.stillPricedLabel}
                </dt>
                <dd className="mt-1 font-serif text-2xl leading-none text-ink">
                  {decomposition.still_priced_cases}
                </dd>
                <p className="mt-1 font-mono text-[10px] text-fail">
                  {formatR(decomposition.still_priced_delta_r)}
                </p>
              </div>
              <div className="border border-line bg-paper-deep/20 p-3">
                <dt className="text-[11px] leading-snug text-ink">{copy.netLabel}</dt>
                <dd className="mt-1 font-serif text-2xl leading-none text-ink">
                  {formatR(decomposition.total_delta_r)}
                </dd>
                <p className="mt-1 font-mono text-[10px] text-muted">
                  {decomposition.n} {copy.decompositionCasesLabel}
                </p>
              </div>
              <div className="border border-line bg-paper-deep/20 p-3">
                <dt className="text-[11px] leading-snug text-ink">
                  {copy.heldBarsLabel}
                </dt>
                <dd className="mt-1 font-mono text-sm leading-snug text-ink">
                  {formatR(decomposition.context.old_r_per_100_held_bars)} →{" "}
                  {formatR(decomposition.context.new_r_per_100_held_bars)}
                </dd>
              </div>
            </dl>
            <p className="mt-2 font-mono text-[10px] leading-relaxed tracking-[0.03em] text-muted">
              {copy.fillsLabel}: {decomposition.context.old_fills} →{" "}
              {decomposition.context.new_fills} · {copy.perSlotLabel}:{" "}
              {formatR(decomposition.context.old_per_slot_avg_r)} →{" "}
              {formatR(decomposition.context.new_per_slot_avg_r)}
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-baseline justify-between gap-3 border-t border-line pt-4">
          <p className="font-mono text-[10px] tracking-[0.08em] text-rust uppercase">
            {copy.verdictLabel}: <span className="text-ink">{copy.verdictTitle}</span>
          </p>
          <p className="max-w-[44rem] text-xs leading-relaxed text-muted">
            {copy.verdictBody}
          </p>
        </div>
      </article>
    </section>
  );
}
