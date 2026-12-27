import { ArrowLeft, ArrowRight } from "lucide-react";
import AppLink from "../components/AppLink";
import AEFactoryDemo from "../components/AEFactoryDemo";
import BiomedicalSignalsDemo from "../components/BiomedicalSignalsDemo";
import FactoryTestbedDemo from "../components/FactoryTestbedDemo";
import M1FullDayDemo from "../components/M1FullDayDemo";
import ReplayDemo from "../components/ReplayDemo";
import { useLocaleStore } from "../store/useLocaleStore";
import { useTranslation } from "../store/useTranslation";

type CaseKind = "ae" | "m1" | "m2" | "testbed" | "bio";

export default function CasePage({ kind }: { kind: CaseKind }) {
  const t = useTranslation();
  const language = useLocaleStore((state) => state.language);
  const caseCopy = t.cases[kind];
  const metaEntries = [
    { label: t.page.meta.role, value: caseCopy.meta.role },
    { label: t.page.meta.timeframe, value: caseCopy.meta.timeframe },
    { label: t.page.meta.stack, value: caseCopy.meta.stack },
    { label: t.page.meta.evidence, value: caseCopy.meta.evidence },
  ];

  return (
    <div className="case-page">
      <header className="mx-auto w-full max-w-[1120px] px-5 pt-10 sm:px-8 sm:pt-14">
        <AppLink
          href="/"
          className="inline-flex min-h-11 items-center gap-2 text-xs text-muted transition-colors hover:text-ink"
        >
          <ArrowLeft size={14} aria-hidden="true" />
          {t.page.back}
        </AppLink>

        <div className="mt-9 max-w-[54rem] sm:mt-12">
          <p className="eyebrow text-rust">{caseCopy.eyebrow}</p>
          <h1
            id="page-title"
            tabIndex={-1}
            className={`mt-5 font-serif text-[clamp(2.25rem,5vw,4rem)] leading-[1.08] tracking-[-0.03em] text-ink focus:outline-none ${
              language === "zh" ? "zh-case-title" : ""
            }`}
          >
            {caseCopy.title}
          </h1>
          <p className="mt-5 max-w-[42rem] text-[1.02rem] leading-[1.8] text-muted sm:text-[1.08rem]">
            {caseCopy.deck}
          </p>
        </div>

        <dl className="mt-9 grid grid-cols-2 gap-x-7 gap-y-4 border-y border-line py-5 sm:mt-11 sm:grid-cols-4">
          {metaEntries.map((entry) => (
            <div key={entry.label} className="min-w-0">
              <dt className="font-mono text-[10px] tracking-[0.08em] text-muted uppercase">
                {entry.label}
              </dt>
              <dd className="mt-1.5 text-xs leading-snug text-ink">{entry.value}</dd>
            </div>
          ))}
        </dl>
      </header>

      {kind === "ae" ? <AEFactoryDemo /> : null}
      {kind === "m1" ? <M1FullDayDemo /> : null}
      {kind === "m2" ? <ReplayDemo /> : null}
      {kind === "testbed" ? <FactoryTestbedDemo /> : null}
      {kind === "bio" ? <BiomedicalSignalsDemo /> : null}

      <div className="mx-auto w-full max-w-[1120px] px-5 py-14 sm:px-8 sm:py-16">
        <div className="grid gap-5 md:grid-cols-[9.5rem_minmax(0,1fr)] md:gap-10">
          <h2 className="eyebrow text-muted">{t.page.limits}</h2>
          <ul className="space-y-3">
            {caseCopy.limits.map((limit) => (
              <li key={limit} className="flex max-w-[42rem] gap-3 text-sm leading-relaxed text-muted">
                <span aria-hidden="true" className="mt-2 h-1 w-1 flex-none bg-rust" />
                {limit}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12 border-t border-line pt-8">
          <h2 className="eyebrow text-muted">{t.page.contributionLabel}</h2>
          <dl className="mt-5 grid gap-6 md:grid-cols-3 md:gap-8">
            <div>
              <dt className="font-mono text-[10px] tracking-[0.08em] text-rust uppercase">
                {t.page.human}
              </dt>
              <dd className="mt-2 text-sm leading-relaxed text-muted">
                {caseCopy.contribution.human}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] tracking-[0.08em] text-rust uppercase">
                {t.page.agent}
              </dt>
              <dd className="mt-2 text-sm leading-relaxed text-muted">
                {caseCopy.contribution.agent}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] tracking-[0.08em] text-rust uppercase">
                {t.page.outcome}
              </dt>
              <dd className="mt-2 text-sm leading-relaxed text-muted">
                {caseCopy.contribution.outcome}
              </dd>
            </div>
          </dl>
        </div>

        {kind !== "bio" && kind !== "testbed" ? (
          <p className="mt-8 max-w-[46rem] border-l-2 border-line pl-4 text-xs leading-relaxed text-muted">
            {t.page.privateSourceNote}
            {kind !== "ae" ? ` ${t.page.aggregateNote}` : ""}
          </p>
        ) : null}

        <div className="mt-12 flex justify-end border-t border-line pt-7">
          <AppLink
            href={caseCopy.next.href}
            className="group inline-flex min-h-11 items-center gap-2 border-b border-line pb-1 text-sm font-medium text-ink transition-colors hover:border-rust hover:text-rust"
          >
            {caseCopy.next.label}
            <ArrowRight
              size={15}
              aria-hidden="true"
              className="text-rust transition-transform group-hover:translate-x-0.5"
            />
          </AppLink>
        </div>
      </div>
    </div>
  );
}
