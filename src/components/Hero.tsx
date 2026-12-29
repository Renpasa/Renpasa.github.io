import { ArrowRight } from "lucide-react";
import AppLink from "./AppLink";
import HeroSignalCanvas from "./HeroSignalCanvas";
import { useLocaleStore } from "../store/useLocaleStore";
import { useTranslation } from "../store/useTranslation";

export default function Hero() {
  const t = useTranslation();
  const language = useLocaleStore((state) => state.language);

  return (
    <section
      id="top"
      className="relative isolate overflow-hidden border-b border-line bg-paper"
    >
      {/* Full-bleed background canvas */}
      <HeroSignalCanvas />

      {/* Readability scrim behind hero copy so background watermark never clashes with text */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-paper/82 sm:hidden"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] hidden sm:block"
        style={{
          background:
            "linear-gradient(90deg, rgba(251,249,246,0.97) 0%, rgba(251,249,246,0.94) 44%, rgba(251,249,246,0.72) 60%, rgba(251,249,246,0.16) 78%, rgba(251,249,246,0) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1120px] px-5 pt-20 pb-20 sm:px-8 sm:pt-28 sm:pb-28 lg:pt-32 lg:pb-32">
        <div className="max-w-[42rem]">
          <p className="eyebrow rise-in text-rust">{t.hero.eyebrow}</p>
          <h1
            id="page-title"
            tabIndex={-1}
            className={`serif-display rise-in rise-in-delay mt-5 text-[clamp(2.75rem,6vw,4.75rem)] text-ink focus:outline-none ${
              language === "zh" ? "zh-display" : ""
            }`}
          >
            {t.hero.title}
          </h1>
          <p className="rise-in rise-in-delay-2 mt-6 max-w-[39rem] text-[1.03rem] leading-[1.82] text-ink/85 sm:text-[1.1rem]">
            {t.hero.body}
          </p>

          <div className="rise-in rise-in-delay-2 mt-9 flex flex-wrap items-center gap-x-7 gap-y-3">
            <AppLink
              href="/#work"
              className="group inline-flex min-h-10 items-center gap-2 border-b border-ink pb-1 text-sm font-medium text-ink transition-colors hover:border-rust hover:text-rust"
            >
              {t.hero.primary}
              <ArrowRight
                size={15}
                aria-hidden="true"
                className="text-rust transition-transform group-hover:translate-x-0.5"
              />
            </AppLink>
            <AppLink
              href="/cases/biomedical-signals"
              className="inline-flex min-h-10 items-center border-b border-line pb-1 text-sm text-ink transition-colors hover:border-rust hover:text-rust"
            >
              {t.hero.thesisCta}
            </AppLink>
            <AppLink
              href="/#contact"
              className="inline-flex min-h-10 items-center border-b border-transparent pb-1 text-sm text-muted transition-colors hover:border-line hover:text-ink"
            >
              {t.hero.secondary}
            </AppLink>
          </div>
        </div>
      </div>
    </section>
  );
}
