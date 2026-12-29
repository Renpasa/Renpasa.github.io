import { useState } from "react";
import { part1En, part1Zh } from "../i18n/part1Copy";
import { useLocaleStore } from "../store/useLocaleStore";
import AEEvolutionCanvas, { type ExperimentId } from "./AEEvolutionCanvas";

export default function AEOptimizationLab() {
  const language = useLocaleStore((state) => state.language);
  const copy = language === "zh" ? part1Zh.aeLab : part1En.aeLab;
  const experiments = copy.experiments;
  const summaryColumns = copy.summaryCols;
  const [selected, setSelected] = useState(0);
  const experiment = experiments[selected];

  return (
    <section
      id="ae-optimization-lab"
      aria-labelledby="ae-lab-title"
      className="mt-12 scroll-mt-24 border-t border-line"
    >
      <div className="mx-auto w-full max-w-[1120px] px-5 py-12 sm:px-8 sm:py-14">
        <div className="max-w-[46rem]">
          <p className="eyebrow text-rust">{copy.eyebrow}</p>
          <h2
            id="ae-lab-title"
            className={`serif-display mt-3 text-3xl text-ink sm:text-[2.35rem] ${
              language === "zh" ? "zh-case-title" : ""
            }`}
          >
            {copy.title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted sm:text-[0.95rem]">
            {copy.intro}
          </p>
        </div>

        <ol
          className="mt-8 grid border-b border-line sm:grid-cols-5"
          aria-label={copy.chooseLabel}
        >
          {experiments.map((item, index) => {
            const current = index === selected;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => setSelected(index)}
                  aria-current={current ? "true" : undefined}
                  className={`flex h-full w-full items-baseline gap-3 border-l-2 px-3 py-2.5 text-left transition-colors sm:block sm:border-t-2 sm:border-l-0 sm:pt-3 sm:pb-4 ${
                    current
                      ? "border-rust bg-paper-deep/60 text-ink"
                      : "border-line text-muted hover:border-ink hover:text-ink"
                  }`}
                >
                  <span className="font-mono text-[11px] text-rust">0{index + 1}</span>
                  <span className="text-sm leading-snug font-medium sm:mt-1 sm:block">
                    {item.tab}
                  </span>
                  <span className="ml-auto font-mono text-[11px] text-muted sm:mt-1.5 sm:block">
                    {item.headline}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] lg:gap-10">
          <article aria-labelledby="ae-experiment-title">
            <h3
              id="ae-experiment-title"
              className="font-serif text-[1.7rem] leading-[1.2] text-balance text-ink"
            >
              {experiment.title}
            </h3>

            <h4 className="mt-5 text-sm font-semibold text-ink">{copy.problem}</h4>
            <p className="mt-1.5 text-sm leading-[1.75] text-muted">{experiment.problem}</p>
            <h4 className="mt-4 text-sm font-semibold text-ink">{copy.whatIDid}</h4>
            <p className="mt-1.5 text-sm leading-[1.75] text-muted">{experiment.method}</p>

            <table className="mt-6 w-full border-collapse border-t border-ink text-left text-[0.8rem] leading-snug">
              <caption className="sr-only">
                {copy.before} / {copy.after}: {experiment.title}
              </caption>
              <thead className="text-xs text-muted">
                <tr className="border-b border-line">
                  <td className="py-2 pr-3" />
                  <th scope="col" className="py-2 pr-3 font-medium">
                    {copy.before}
                  </th>
                  <th scope="col" className="py-2 font-medium">
                    {copy.after}
                  </th>
                </tr>
              </thead>
              <tbody>
                {experiment.measurements.map((row) => {
                  const change = "change" in row ? row.change : undefined;
                  return (
                    <tr key={row.name} className="border-b border-line align-baseline">
                      <th scope="row" className="w-[34%] py-2 pr-3 font-normal text-muted">
                        {row.name}
                      </th>
                      <td className="py-2 pr-3 text-ink tabular-nums">{row.before}</td>
                      <td className="py-2 font-medium text-ink tabular-nums">
                        {row.after}
                        {change ? (
                          <span
                            className={`ml-2 whitespace-nowrap ${
                              change === "+6%" ? "text-rust" : "text-pass"
                            }`}
                          >
                            {change}
                          </span>
                        ) : null}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            <p className="mt-4 text-xs leading-relaxed text-muted">
              <span className="font-semibold text-ink">{copy.limit} </span>
              {experiment.limit}
            </p>
          </article>

          <AEEvolutionCanvas experiment={experiment.id as ExperimentId} />
        </div>

        <h3 id="ae-summary-title" className="mt-14 font-serif text-2xl text-ink">
          {copy.summaryTitle}
        </h3>
        <div className="table-wrapper mt-4 border-t border-ink">
          <table className="data-table" aria-labelledby="ae-summary-title">
            <thead>
              <tr>
                <th scope="col">{copy.experimentCol}</th>
                {summaryColumns.map((column) => (
                  <th key={column} scope="col">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {experiments.map((item, index) => (
                <tr key={item.id}>
                  <th scope="row" className="font-medium text-ink">
                    <span className="mr-2 font-mono text-[11px] text-rust">0{index + 1}</span>
                    {item.tab}
                  </th>
                  {[item.summary.test, item.summary.before, item.summary.after, item.summary.limit].map(
                    (value, column) => (
                      <td
                        key={summaryColumns[column]}
                        className={column === 2 ? "font-medium text-ink" : "text-muted"}
                      >
                        <span className="table-cell-label" aria-hidden="true">
                          {summaryColumns[column]}
                        </span>
                        {value}
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
