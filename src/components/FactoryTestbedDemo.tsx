import { useState } from "react";
import { ExternalLink } from "lucide-react";
import { case04En, case04Zh } from "../i18n/case04Copy";
import { useLocaleStore } from "../store/useLocaleStore";
import FactoryTestbedVisual from "./FactoryTestbedVisual";

const APP_CONFIG = {
  aspot: {
    demoHref: "/demos/aspot/index.html",
    repoUrl: "https://github.com/Renpasa/ASpot",
    repoVisible: true,
    hasLiveDemo: true,
    iframeHeight: "h-[680px]",
  },
  avalon: {
    demoHref: "/demos/avalon-ai/index.html",
    repoUrl: "https://github.com/Renpasa/avalon-ai",
    repoVisible: true,
    hasLiveDemo: true,
    iframeHeight: "h-[640px]",
  },
  wp: {
    demoHref: "/demos/wealth-path/index.html",
    repoUrl: "https://github.com/Renpasa/wealth-path-spa",
    repoVisible: false,
    hasLiveDemo: true,
    iframeHeight: "h-[640px]",
  },
} as const;

type AppId = keyof typeof APP_CONFIG;

export default function FactoryTestbedDemo() {
  const language = useLocaleStore((state) => state.language);
  const copy = language === "zh" ? case04Zh.demo : case04En.demo;
  const [selected, setSelected] = useState(0);
  const [showInline, setShowInline] = useState(false);

  const item = copy.apps.items[selected];
  const cfg = APP_CONFIG[item.id as AppId];

  const selectApp = (index: number) => {
    setSelected(index);
    setShowInline(false);
  };

  return (
    <>
      <FactoryTestbedVisual />

      {/* Interactive Testbed Showcase (3 Browser Demos) */}
      <section
        id="testbed-apps"
        aria-labelledby="testbed-apps-title"
        className="scroll-mt-24 border-t border-line bg-paper-deep/20"
      >
        <div className="mx-auto w-full max-w-[1120px] px-5 py-12 sm:px-8 sm:py-14">
          <div className="max-w-[50rem]">
            <p className="eyebrow text-rust">{copy.apps.eyebrow}</p>
            <h2
              id="testbed-apps-title"
              className="serif-display mt-3 text-3xl text-ink sm:text-[2.35rem]"
            >
              {copy.apps.title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted sm:text-[0.95rem]">
              {copy.apps.intro}
            </p>
          </div>

          <ol
            className="mt-8 grid border-b border-line sm:grid-cols-3"
            aria-label={copy.apps.chooseLabel}
          >
            {copy.apps.items.map((app, index) => {
              const current = index === selected;
              return (
                <li key={app.id}>
                  <button
                    type="button"
                    onClick={() => selectApp(index)}
                    aria-current={current ? "true" : undefined}
                    className={`flex h-full w-full flex-col border-l-2 px-4 py-3 text-left transition-colors sm:border-t-2 sm:border-l-0 sm:pt-3.5 sm:pb-4 ${
                      current
                        ? "border-rust bg-paper text-ink"
                        : "border-line text-muted hover:border-ink hover:text-ink"
                    }`}
                  >
                    <span className="font-mono text-[11px] text-rust">0{index + 1}</span>
                    <span className="mt-1 text-base font-medium text-ink">{app.tab}</span>
                    <span className="mt-1 font-mono text-[10.5px] text-muted">{app.tag}</span>
                  </button>
                </li>
              );
            })}
          </ol>

          <article className="mt-7 border border-line bg-paper p-5 sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-line pb-5">
              <div>
                <p className="font-mono text-[10px] tracking-[0.08em] text-rust uppercase">
                  {item.tag}
                </p>
                <h3 className="mt-1.5 font-serif text-2xl leading-snug text-ink sm:text-[1.85rem]">
                  {item.title}
                </h3>
              </div>
              <span className="border border-line bg-paper-deep/50 px-2.5 py-1 font-mono text-[10px] text-muted">
                {item.demoBadge}
              </span>
            </div>

            <div className="mt-6 grid gap-6 lg:grid-cols-2">
              <div className="space-y-5">
                <div>
                  <h4 className="font-mono text-[10px] tracking-[0.08em] text-muted uppercase">
                    {copy.apps.originLabel}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink">{item.origin}</p>
                </div>
                <div>
                  <h4 className="font-mono text-[10px] tracking-[0.08em] text-rust uppercase">
                    {copy.apps.tryLabel}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.tryNote}</p>
                </div>
              </div>

              <div className="border border-line bg-paper-deep/25 p-4 sm:p-5">
                <h4 className="font-mono text-[10px] tracking-[0.08em] text-rust uppercase">
                  {copy.apps.infraLabel}
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {item.receipts.map((receipt) => (
                    <li key={receipt} className="flex gap-2.5 text-xs leading-relaxed text-ink">
                      <span aria-hidden="true" className="mt-1.5 h-1 w-1 flex-none bg-rust" />
                      <span>{receipt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-line pt-5">
              {cfg.hasLiveDemo ? (
                <>
                  <a
                    href={cfg.demoHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-10 items-center gap-2 bg-ink px-4 py-2.5 text-xs font-medium text-paper transition-colors hover:bg-accent"
                  >
                    <span>{copy.apps.openDemo}</span>
                    <span aria-hidden="true" className="inline-flex items-center">
                      <ExternalLink size={13} />
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setShowInline((prev) => !prev)}
                    aria-expanded={showInline}
                    className="inline-flex min-h-10 items-center gap-2 border border-line bg-paper px-4 py-2.5 text-xs font-medium text-ink transition-colors hover:border-ink"
                  >
                    <span>{showInline ? copy.apps.hideInline : copy.apps.showInline}</span>
                  </button>
                </>
              ) : null}

              {cfg.repoVisible ? (
                <a
                  href={cfg.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-10 items-center gap-1.5 border border-line bg-paper px-3.5 py-2.5 font-mono text-[11px] text-ink transition-colors hover:border-ink"
                >
                  <span>{copy.apps.viewRepo}</span>
                  <span aria-hidden="true" className="inline-flex items-center">
                    <ExternalLink size={12} />
                  </span>
                </a>
              ) : null}
            </div>

            {cfg.hasLiveDemo && showInline ? (
              <div className="mt-6 border border-line bg-[#13161b]">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-night-line bg-night px-4 py-2.5 font-mono text-[10px] text-night-muted">
                  <span>{item.inlineHeader}</span>
                  <a
                    href={cfg.demoHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-night-accent underline underline-offset-2"
                  >
                    <span>{copy.apps.openDemo}</span>
                    <span aria-hidden="true" className="inline-flex items-center">
                      <ExternalLink size={11} />
                    </span>
                  </a>
                </div>
                <iframe
                  title={item.inlineHeader}
                  src={cfg.demoHref}
                  className={`${cfg.iframeHeight} w-full border-0 bg-[#13161b]`}
                />
              </div>
            ) : null}
          </article>
        </div>
      </section>
    </>
  );
}
