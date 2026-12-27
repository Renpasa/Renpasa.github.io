import { useState } from "react";
import { ExternalLink } from "lucide-react";
import { part2En, part2Zh } from "../i18n/part2Copy";
import { useLocaleStore } from "../store/useLocaleStore";

/**
 * Wired directly to Q_bridge M2's frozen portfolio demo:
 * public/demos/m2-p60-backtest/index.html (sha256 9e9cce38...7f983)
 * and summary.json (sha256 44967a04...7397).
 * Always displays 0050.TW benchmark beside P60 per M2 handoff contract.
 */
export default function M2StrategyTesterSlot() {
  const language = useLocaleStore((state) => state.language);
  const copy = language === "zh" ? part2Zh.m2Tester : part2En.m2Tester;
  const [showInline, setShowInline] = useState(false);
  const demoHref =
    language === "en"
      ? "/demos/m2-p60-backtest/index.html?lang=en"
      : "/demos/m2-p60-backtest/index.html";

  const metrics = [
    {
      label: copy.metrics[0].label,
      p60: "+113.6%",
      bench: "+248.8%",
      note: copy.metrics[0].note,
      p60Tone: "amber" as const,
    },
    {
      label: copy.metrics[1].label,
      p60: "+18.9%",
      bench: "+32.9%",
      note: copy.metrics[1].note,
      p60Tone: "amber" as const,
    },
    {
      label: copy.metrics[2].label,
      p60: "0.78",
      bench: "1.28",
      note: copy.metrics[2].note,
      p60Tone: "fail" as const,
    },
    {
      label: copy.metrics[3].label,
      p60: "−42.6%",
      bench: "−27.5%",
      note: copy.metrics[3].note,
      p60Tone: "fail" as const,
    },
    {
      label: copy.metrics[4].label,
      p60: "843 · 33.7% · 1.21",
      bench: "bench" in copy.metrics[4] ? copy.metrics[4].bench : "7 / 200",
      note: copy.metrics[4].note,
      p60Tone: "neutral" as const,
    },
  ];

  return (
    <section
      id="m2-strategy-tester"
      aria-labelledby="m2-tester-title"
      className="overflow-hidden border border-night-line bg-[#13161b] text-[#d9dde3]"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#2b3039] bg-[#1a1e25] px-5 py-4">
        <div>
          <p className="font-mono text-[10px] tracking-[0.1em] text-[#7aa7ff] uppercase">
            {copy.eyebrow}
          </p>
          <h2 id="m2-tester-title" className="mt-1 font-serif text-2xl text-[#f2f4f7]">
            {copy.title}
          </h2>
        </div>
        <span className="border border-[#f85149]/40 bg-[#3c1618] px-2.5 py-1 font-mono text-[10px] text-[#ff7b72]">
          {copy.badge}
        </span>
      </div>

      <div className="p-5 sm:p-6">
        <p className="max-w-[54rem] text-sm leading-relaxed text-[#a5adba]">
          {copy.body}
        </p>

        <dl className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {metrics.map((m) => (
            <div key={m.label} className="border border-[#2b3039] bg-[#1a1e25] p-3.5">
              <dt className="font-mono text-[10px] text-[#8b93a1] uppercase">{m.label}</dt>
              <dd
                className={`mt-1.5 font-mono text-base font-semibold ${
                  m.p60Tone === "fail"
                    ? "text-[#ff7b72]"
                    : m.p60Tone === "amber"
                      ? "text-[#e3b341]"
                      : "text-[#f2f4f7]"
                }`}
              >
                {m.p60}
              </dd>
              <p className="mt-1 font-mono text-[11px] text-[#56d364]">
                0050: {m.bench}
              </p>
              <p className="mt-1 text-[11px] leading-snug text-[#8b93a1]">{m.note}</p>
            </div>
          ))}
        </dl>

        <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-[#2b3039] pt-5">
          <a
            href={demoHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-10 items-center gap-2 bg-[#f2f4f7] px-4 py-2.5 text-xs font-semibold text-[#13161b] transition-colors hover:bg-[#93e9d5]"
          >
            {copy.openFull}
            <ExternalLink size={13} aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setShowInline((v) => !v)}
            aria-expanded={showInline}
            className="inline-flex min-h-10 items-center gap-2 border border-[#3b4351] bg-[#1a1e25] px-4 py-2.5 text-xs font-medium text-[#d9dde3] transition-colors hover:border-[#93e9d5] hover:text-white"
          >
            <span>{showInline ? copy.hideInline : copy.showInline}</span>
          </button>
          <span className="font-mono text-[10px] text-[#8b93a1]">
            {copy.footnote}
          </span>
        </div>
      </div>

      {showInline ? (
        <div className="border-t border-[#2b3039] bg-[#0d1117]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2b3039] bg-[#161b22] px-4 py-2 font-mono text-[10px] text-[#8b93a1]">
            <span>{copy.inlineHeader}</span>
            <a
              href={demoHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-[#7aa7ff] underline underline-offset-2"
            >
              {copy.openFullScreen}
              <ExternalLink size={11} aria-hidden="true" />
            </a>
          </div>
          <iframe
            title={copy.inlineHeader}
            src={demoHref}
            className="h-[640px] w-full border-0 bg-[#0d1117]"
          />
        </div>
      ) : null}
    </section>
  );
}
