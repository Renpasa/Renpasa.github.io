import { useState } from "react";
import { AlertTriangle, ChevronDown, ExternalLink, ShieldCheck } from "lucide-react";
import m1Fixture from "../data/demos/m1_fullday.json";
import type { M1Copy } from "../demoCopy";
import { useLocaleStore } from "../store/useLocaleStore";
import { useDemoTranslation } from "../store/useTranslation";
import M1StoryVisual from "./M1StoryVisual";

interface Episode {
  source_id: string;
  channel: string;
  program: string;
  title: string;
  youtube_url: string;
  duration_minutes: number;
  public_video: { availability: string };
  episode_qa: { status: "PROVISIONAL" | "REPORT_READY"; bound_citations: number };
  article_reference: { number: number; anchor: string } | null;
  editorial_clauses: string[];
}

interface SecurityView {
  channel: string;
  source_id: string;
  stance_label: string;
  citation_numbers: number[];
  voice: string;
}

interface SecurityRow {
  market: string;
  ticker: string;
  name: string;
  view_count: number;
  independent_source_count: number;
  relay_count: number;
  has_opposing_views: boolean;
  views: SecurityView[];
}

interface ClauseText {
  clause_id: string;
  section: string;
  text: string;
}

interface TsmcProgram {
  program: string;
  source_id: string;
  video_url: string;
  stance: string;
  viewpoint: string;
  evidence_type: string;
  article_clauses: string[];
  verification_note: string;
  report_summary: string;
  editorial_clause_texts: ClauseText[];
}

type ProgramCopyKey = "xie" | "hidden" | "guo" | "ebc";

const programCopyBySource: Record<string, ProgramCopyKey> = {
  eTifMjAQXgs: "xie",
  meelAUQTzzQ: "hidden",
  JOFPiildKrs: "guo",
  jPbxN2w5ris: "ebc",
};

function M1Reference({
  copy,
  episodes,
  programOptions,
  securityRows,
}: {
  copy: M1Copy;
  episodes: Episode[];
  programOptions: string[];
  securityRows: SecurityRow[];
}) {
  const [query, setQuery] = useState("");
  const [programFilter, setProgramFilter] = useState("all");

  const normalizedQuery = query.trim().toLowerCase();
  const filteredEpisodes = episodes.filter((episode) => {
    const matchesProgram =
      programFilter === "all" || episode.program === programFilter;
    const haystack = [
      episode.channel,
      episode.program,
      episode.title,
      episode.editorial_clauses.join(" "),
    ]
      .join(" ")
      .toLowerCase();
    return (
      matchesProgram && (!normalizedQuery || haystack.includes(normalizedQuery))
    );
  });
  const hasFilters = query.trim().length > 0 || programFilter !== "all";

  return (
    <section
      id="m1-reference"
      aria-labelledby="m1-reference-title"
      className="scroll-mt-24 border-t border-line bg-paper-deep/20"
    >
      <div className="mx-auto w-full max-w-[1120px] px-5 py-12 sm:px-8 sm:py-14">
        <div className="max-w-[52rem]">
          <p className="eyebrow text-rust">{copy.reference.label}</p>
          <h2
            id="m1-reference-title"
            className="serif-display mt-3 text-3xl text-ink sm:text-[2.35rem]"
          >
            {copy.reference.title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted sm:text-[0.95rem]">
            {copy.reference.note}
          </p>
        </div>

        <details
          id="m1-episodes"
          className="disclosure-card group mt-7 border border-line bg-paper"
        >
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 p-5 sm:p-6 [&::-webkit-details-marker]:hidden">
            <span className="block max-w-[44rem]">
              <span className="eyebrow block text-rust">{copy.episodes.title}</span>
              <span className="mt-2 block text-sm leading-relaxed text-muted">
                {copy.episodes.note}
              </span>
            </span>
            <ChevronDown
              size={16}
              aria-hidden="true"
              className="disclosure-chevron mt-0.5 flex-none text-rust transition-transform"
            />
          </summary>

          <div className="border-t border-line p-5 pt-4 sm:p-6">
            <div className="grid gap-3 md:grid-cols-[1.4fr_0.85fr_auto] md:items-end">
              <div>
                <label
                  htmlFor="m1-episode-search"
                  className="mb-1.5 block font-mono text-[10px] tracking-[0.08em] text-muted uppercase"
                >
                  {copy.episodes.searchLabel}
                </label>
                <input
                  id="m1-episode-search"
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder={copy.episodes.searchPlaceholder}
                  className="w-full border border-line bg-paper px-3 py-2 text-sm text-ink placeholder:text-muted/80"
                />
              </div>
              <div>
                <label
                  htmlFor="m1-program-filter"
                  className="mb-1.5 block font-mono text-[10px] tracking-[0.08em] text-muted uppercase"
                >
                  {copy.episodes.programLabel}
                </label>
                <select
                  id="m1-program-filter"
                  value={programFilter}
                  onChange={(event) => setProgramFilter(event.target.value)}
                  className="w-full border border-line bg-paper px-3 py-2 text-sm text-ink"
                >
                  <option value="all">{copy.episodes.allPrograms}</option>
                  {programOptions.map((program) => (
                    <option key={program} value={program}>
                      {program}
                    </option>
                  ))}
                </select>
              </div>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setProgramFilter("all");
                }}
                disabled={!hasFilters}
                className="border border-line bg-paper px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:border-ink disabled:cursor-not-allowed disabled:opacity-45"
              >
                {copy.episodes.reset}
              </button>
            </div>

            <p
              className="mt-3 font-mono text-[10px] tracking-[0.06em] text-muted"
              aria-live="polite"
            >
              {copy.episodes.results
                .replace("{shown}", String(filteredEpisodes.length))
                .replace("{total}", String(episodes.length))}
            </p>

            {filteredEpisodes.length === 0 ? (
              <p className="mt-6 border border-line bg-paper-deep/30 p-4 text-sm text-muted">
                {copy.episodes.noResults}
              </p>
            ) : (
              <ul className="mt-4 grid gap-3 md:grid-cols-2">
                {filteredEpisodes.map((episode) => (
                  <li
                    key={episode.source_id}
                    className="border border-line bg-paper p-4"
                  >
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] tracking-[0.04em] text-muted">
                      <span className="text-ink">{episode.channel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{episode.program}</span>
                      <span className="ml-auto">
                        {copy.episodes.minutes.replace(
                          "{n}",
                          episode.duration_minutes.toFixed(1),
                        )}
                      </span>
                    </div>
                    <h4 className="mt-2 text-sm font-medium leading-snug text-ink">
                      {episode.title}
                    </h4>
                    <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-line pt-3 font-mono text-[10px] text-muted">
                      <a
                        href={episode.youtube_url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-ink underline decoration-line underline-offset-2 hover:decoration-ink"
                      >
                        {copy.episodes.watch}
                        <ExternalLink size={12} aria-hidden="true" />
                      </a>
                      <span>
                        {copy.episodes.citations.replace(
                          "{n}",
                          String(episode.episode_qa.bound_citations),
                        )}
                      </span>
                      {episode.article_reference ? (
                        <span>
                          {copy.episodes.ref.replace(
                            "{n}",
                            String(episode.article_reference.number),
                          )}
                        </span>
                      ) : null}
                      <span
                        className={`border px-1.5 py-0.5 ${
                          episode.episode_qa.status === "REPORT_READY"
                            ? "border-pass text-pass"
                            : "border-line text-muted"
                        }`}
                      >
                        {copy.episodes.status[episode.episode_qa.status]}
                      </span>
                      <span className="border border-line px-1.5 py-0.5">
                        {copy.episodes.public}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </details>

        <details
          id="m1-ticker-index"
          className="disclosure-card group mt-3 border border-line bg-paper"
        >
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 p-5 sm:p-6 [&::-webkit-details-marker]:hidden">
            <span className="block max-w-[48rem]">
              <span className="eyebrow block text-rust">{copy.tickers.title}</span>
              <span className="mt-2 block text-sm leading-relaxed text-muted">
                {copy.tickers.note}
              </span>
            </span>
            <ChevronDown
              size={16}
              aria-hidden="true"
              className="disclosure-chevron mt-0.5 flex-none text-rust transition-transform"
            />
          </summary>
          <div className="border-t border-line p-5 pt-4 sm:p-6">
            <div
              className="table-wrapper"
              tabIndex={0}
              role="region"
              aria-labelledby="m1-ticker-index-caption"
            >
              <table className="data-table">
                <caption id="m1-ticker-index-caption" className="sr-only">
                  {copy.tickers.caption}
                </caption>
                <thead>
                  <tr>
                    <th scope="col">{copy.tickers.ticker}</th>
                    <th scope="col">{copy.tickers.name}</th>
                    <th scope="col">{copy.tickers.views}</th>
                    <th scope="col">{copy.tickers.channels}</th>
                    <th scope="col">{copy.tickers.clauses}</th>
                  </tr>
                </thead>
                <tbody>
                  {securityRows.map((row) => (
                    <tr key={`${row.market}:${row.ticker}`}>
                      <th scope="row">
                        <span className="block font-mono text-[11px] text-ink">
                          {row.market}:{row.ticker}
                        </span>
                      </th>
                      <td>
                        <span className="table-cell-label">{copy.tickers.name}</span>
                        <span className="block text-sm text-ink">{row.name}</span>
                        <span className="mt-1 block font-mono text-[10px] text-muted">
                          {row.independent_source_count} {copy.tickers.independent} ·{" "}
                          {row.relay_count} {copy.tickers.relay}
                        </span>
                      </td>
                      <td className="font-mono text-xs text-ink">
                        <span className="table-cell-label">{copy.tickers.views}</span>
                        {row.view_count}
                      </td>
                      <td>
                        <span className="table-cell-label">{copy.tickers.channels}</span>
                        <ul className="space-y-2">
                          {row.views.map((view) => (
                            <li key={`${view.source_id}:${view.channel}`}>
                              <span className="block text-xs font-medium text-ink">
                                {view.channel}
                              </span>
                              <span className="mt-0.5 block text-xs leading-relaxed text-muted">
                                {view.stance_label}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </td>
                      <td className="font-mono text-[11px] text-muted">
                        <span className="table-cell-label">{copy.tickers.clauses}</span>
                        {Array.from(
                          new Set(
                            row.views.flatMap((view) => view.citation_numbers),
                          ),
                        )
                          .sort((left, right) => left - right)
                          .map((number) => `#${number}`)
                          .join(", ") || copy.tickers.none}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </details>
      </div>
    </section>
  );
}

export default function M1FullDayDemo() {
  const language = useLocaleStore((state) => state.language);
  const copy = useDemoTranslation().m1;
  const overview = m1Fixture.full_day_overview;
  const coverage = overview.coverage;
  const verification = overview.verification;
  const publicVideo = overview.public_video_verification;
  const episodes = m1Fixture.episodes as unknown as Episode[];
  const securityRows = m1Fixture.multi_ticker_topic_index
    .security_index_rows as unknown as SecurityRow[];
  const programs = m1Fixture.deep_dive.programs as unknown as TsmcProgram[];
  const secondary = m1Fixture.secondary_bug_catch_proof;
  const attribution = secondary.attribution_catch;
  const decoupling = secondary.decoupling_fallback_proof;

  const [selectedProgramId, setSelectedProgramId] = useState(programs[0].source_id);
  const [showInlinePreview, setShowInlinePreview] = useState(false);
  const selectedProgram =
    programs.find((program) => program.source_id === selectedProgramId) ?? programs[0];
  const selectedCopy =
    copy.tsmc.programs[programCopyBySource[selectedProgram.source_id] ?? "xie"];

  const programOptions = Array.from(
    new Set(episodes.map((episode) => episode.program)),
  ).sort((left, right) => left.localeCompare(right, "zh-Hant"));

  const yesNo = (value: boolean) =>
    value ? copy.rigor.fallback.yes : copy.rigor.fallback.no;

  const reportKpis = [
    {
      value: `${coverage.included_episodes} / ${coverage.eligible_full_episodes}`,
      label: copy.report.episodesLabel,
      note: copy.report.episodesNote,
    },
    {
      value: `${verification.verdict_counts.SUPPORTED} / ${verification.published_clauses}`,
      label: copy.report.clausesLabel,
      note: copy.report.clausesNote,
    },
    {
      value: String(securityRows.length),
      label: copy.report.tickersLabel,
      note: copy.report.tickersNote,
    },
    {
      value: String(programs.length),
      label: copy.report.tsmcLabel,
      note: copy.report.tsmcNote,
    },
  ];

  return (
    <>
      <M1StoryVisual />

      <section
        id="m1-origin"
        aria-labelledby="m1-origin-title"
        className="scroll-mt-24 border-t border-line"
      >
        <div className="mx-auto w-full max-w-[1120px] px-5 py-12 sm:px-8 sm:py-14">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
            <div>
              <p className="eyebrow text-rust">{copy.origin.eyebrow}</p>
              <h2
                id="m1-origin-title"
                className="serif-display mt-3 text-3xl text-ink sm:text-[2.35rem]"
              >
                {copy.origin.title}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-[0.95rem]">
                {copy.origin.story}
              </p>

              <ol className="mt-6 space-y-3 border-t border-line pt-5">
                {copy.origin.pivots.map((pivot, idx) => (
                  <li key={pivot.title} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
                    <span className="mt-0.5 font-mono text-[10px] tracking-[0.08em] text-rust">
                      0{idx + 1}
                    </span>
                    <div>
                      <p className="text-sm font-medium text-ink">{pivot.title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-muted">{pivot.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="flex flex-col justify-between border border-ink bg-paper p-5 sm:p-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="eyebrow text-rust">{copy.liveDemo.eyebrow}</p>
                  <span className="border border-line bg-paper-deep/50 px-2 py-0.5 font-mono text-[10px] text-ink">
                    {copy.liveDemo.badge}
                  </span>
                </div>
                <h3 className="mt-3 font-serif text-2xl leading-snug text-ink sm:text-[1.75rem]">
                  {copy.liveDemo.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {copy.liveDemo.body}
                </p>

                <ul className="mt-4 grid gap-2 border-y border-line py-4 sm:grid-cols-2">
                  {copy.liveDemo.highlights.map((item) => (
                    <li key={item} className="flex gap-2 text-xs leading-relaxed text-ink">
                      <span aria-hidden="true" className="mt-1.5 h-1 w-1 flex-none bg-rust" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="/demos/m1-daily-2026-12-21/index.html"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-10 items-center gap-2 bg-ink px-4 py-2.5 text-xs font-medium text-paper transition-colors hover:bg-accent"
                  >
                    {copy.liveDemo.openCta}
                    <ExternalLink size={13} aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setShowInlinePreview((prev) => !prev)}
                    aria-expanded={showInlinePreview}
                    className="inline-flex min-h-10 items-center gap-2 border border-line bg-paper px-3.5 py-2.5 text-xs font-medium text-ink transition-colors hover:border-ink"
                  >
                    <span>
                      {showInlinePreview
                        ? copy.liveDemo.hidePreview
                        : copy.liveDemo.showPreview}
                    </span>
                  </button>
                </div>
                <p className="mt-3 font-mono text-[10px] leading-relaxed text-muted">
                  {copy.liveDemo.note}
                </p>
              </div>
            </div>
          </div>

          {showInlinePreview ? (
            <div className="mt-6 border border-line bg-[#13161b]">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-night-line bg-night px-4 py-2.5 font-mono text-[10px] text-night-muted">
                <span>{copy.liveDemo.iframeLabel}</span>
                <a
                  href="/demos/m1-daily-2026-12-21/index.html"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-night-accent underline underline-offset-2"
                >
                  {copy.liveDemo.openCta}
                  <ExternalLink size={11} aria-hidden="true" />
                </a>
              </div>
              <iframe
                title={copy.liveDemo.iframeTitle}
                src="/demos/m1-daily-2026-12-21/index.html"
                className="h-[580px] w-full border-0 bg-[#13161b]"
              />
            </div>
          ) : null}
        </div>
      </section>

      <section
        id="m1-report"
        aria-labelledby="m1-report-title"
        className="scroll-mt-24 border-t border-line bg-paper-deep/15"
      >
        <div className="mx-auto w-full max-w-[1120px] px-5 py-12 sm:px-8 sm:py-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-[50rem]">
              <p className="eyebrow text-rust">{copy.report.eyebrow}</p>
              <h2
                id="m1-report-title"
                className="serif-display mt-3 text-3xl text-ink sm:text-[2.35rem]"
              >
                {copy.report.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[0.95rem]">
                {copy.report.note}
              </p>
            </div>
            <p className="font-mono text-[10px] tracking-[0.04em] text-muted">
              {copy.report.publicLabel}: {publicVideo.public_episodes} /{" "}
              {publicVideo.checked_episodes} · {copy.report.scaleContext}
            </p>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {reportKpis.map((card) => (
              <article
                key={card.label}
                className="border border-line bg-paper p-4 sm:p-5"
              >
                <p className="font-serif text-4xl leading-none text-ink">
                  {card.value}
                </p>
                <p className="mt-2 text-sm font-medium leading-snug text-ink">
                  {card.label}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  {card.note}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-4 grid gap-3 lg:grid-cols-2">
            <p className="border-l-2 border-line pl-4 text-xs leading-relaxed text-muted">
              {copy.report.scanLimit}
            </p>
            <p className="flex gap-2 border border-line bg-paper p-3 text-xs leading-relaxed text-muted">
              <ShieldCheck
                size={15}
                aria-hidden="true"
                className="mt-0.5 flex-none text-rust"
              />
              <span>{copy.report.reviewNote}</span>
            </p>
          </div>

          <div
            id="m1-tsmc"
            className="mt-10 border border-line bg-paper p-5 sm:p-6"
          >
            <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <h3 className="font-serif text-2xl leading-snug text-ink">
                  {copy.tsmc.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {copy.tsmc.note}
                </p>
              </div>
              <div className="border-l-2 border-rust pl-4 text-xs leading-relaxed text-muted">
                <p className="font-mono text-[10px] tracking-[0.08em] text-ink uppercase">
                  {copy.tsmc.calloutTitle}
                </p>
                <p className="mt-1.5">{copy.tsmc.calloutBody}</p>
              </div>
            </div>

            <div
              className="mt-5 grid gap-2 sm:grid-cols-2"
              role="group"
              aria-label={copy.tsmc.selectorLabel}
            >
              {programs.map((program) => {
                const isSelected =
                  program.source_id === selectedProgram.source_id;
                const programCopy =
                  copy.tsmc.programs[
                    programCopyBySource[program.source_id] ?? "xie"
                  ];
                return (
                  <button
                    key={program.source_id}
                    type="button"
                    onClick={() => setSelectedProgramId(program.source_id)}
                    aria-pressed={isSelected}
                    className={`border p-3 text-left transition-colors ${
                      isSelected
                        ? "border-ink bg-paper-deep"
                        : "border-line bg-paper hover:border-ink"
                    }`}
                  >
                    <span className="block text-sm font-medium text-ink">
                      {program.program}
                    </span>
                    <span className="mt-1 block text-xs leading-snug text-muted">
                      {programCopy.short}
                    </span>
                    <span className="mt-2 inline-block border border-line bg-paper px-1.5 py-0.5 font-mono text-[9px] tracking-[0.04em] text-muted uppercase">
                      {programCopy.badge}
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              className="mt-4 border border-line bg-paper-deep/20 p-4 sm:p-5"
              aria-live="polite"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="eyebrow text-muted">{copy.tsmc.summaryLabel}</p>
                  <h4 className="mt-1 font-serif text-xl text-ink">
                    {selectedProgram.program}
                  </h4>
                </div>
                <span className="border border-line bg-paper px-2 py-1 font-mono text-[10px] tracking-[0.04em] text-ink uppercase">
                  {selectedCopy.badge}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {selectedCopy.summary}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-muted">
                {selectedCopy.evidenceNote}
              </p>
              <p className="mt-2 font-mono text-[10px] tracking-[0.04em] text-muted">
                {copy.tsmc.publishedClausesLabel}:{" "}
                {selectedProgram.article_clauses.join(", ") || copy.tickers.none}
              </p>
              {selectedProgram.source_id === "meelAUQTzzQ" ? (
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  {copy.tsmc.indexRowNote}
                </p>
              ) : null}

              <div className="mt-4 border-t border-line pt-4">
                <p className="eyebrow text-muted">
                  {copy.tsmc.sourceExcerptLabel}
                </p>
                <p
                  lang="zh-Hant"
                  className="mt-2 max-w-[52rem] text-sm leading-relaxed text-ink"
                >
                  {selectedProgram.viewpoint}
                </p>
              </div>

              <details className="mt-4 border-t border-line pt-4">
                <summary className="cursor-pointer font-mono text-[10px] tracking-[0.06em] text-muted uppercase">
                  {copy.tsmc.verificationLabel}
                </summary>
                <p className="mt-3 text-xs leading-relaxed text-muted">
                  {selectedProgram.verification_note
                    .replace(/UNSUPPORTED_PERSON_ATTRIBUTION/g, language === "zh" ? "講者歸因待核對" : "person attribution flag")
                    .replace(/UNSUPPORTED_SECURITY_CODE/g, language === "zh" ? "標的代號待核對" : "security code flag")}
                </p>
                {selectedProgram.editorial_clause_texts.map((clause) => (
                  <div
                    key={clause.clause_id}
                    className="mt-3 border-l-2 border-line pl-3"
                  >
                    <p className="font-mono text-[10px] text-muted">
                      {clause.clause_id} · {clause.section}
                    </p>
                    <p
                      lang="zh-Hant"
                      className="mt-1 text-xs leading-relaxed text-muted"
                    >
                      {clause.text.replace(/。。+/g, "。")}
                    </p>
                  </div>
                ))}
              </details>

              <a
                href={selectedProgram.video_url}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.06em] text-ink uppercase underline decoration-line underline-offset-2 hover:decoration-ink"
              >
                {copy.tsmc.watchSource}
                <ExternalLink size={12} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section
        id="m1-rigor"
        aria-labelledby="m1-rigor-title"
        className="scroll-mt-24 border-t border-line"
      >
        <div className="mx-auto w-full max-w-[1120px] px-5 py-12 sm:px-8 sm:py-14">
          <div className="max-w-[52rem]">
            <p className="eyebrow text-rust">{copy.rigor.eyebrow}</p>
            <h2
              id="m1-rigor-title"
              className="serif-display mt-3 text-3xl text-ink sm:text-[2.35rem]"
            >
              {copy.rigor.title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted sm:text-[0.95rem]">
              {copy.rigor.note}
            </p>
          </div>

          <div className="mt-7 grid gap-4 lg:grid-cols-2">
            <article className="border border-line bg-paper p-4 sm:p-5">
              <p className="font-mono text-[10px] tracking-[0.08em] text-rust uppercase">
                {copy.rigor.attribution.label}
              </p>
              <h3 className="mt-2 font-serif text-2xl text-ink">
                {copy.rigor.attribution.title}
              </h3>
              <div className="mt-4 flex flex-wrap items-end gap-4 border-y border-line py-4">
                <p className="font-serif text-4xl leading-none text-ink">
                  {attribution.index_view_count.before} →{" "}
                  {attribution.index_view_count.after}
                </p>
                <div>
                  <p className="text-xs font-medium text-ink">
                    {copy.rigor.attribution.statLabel}
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] text-muted">
                    {copy.rigor.attribution.statNote}
                  </p>
                </div>
              </div>
              <p className="mt-4 border-l-2 border-rust pl-3 text-sm font-medium text-ink">
                {copy.rigor.attribution.callout}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {copy.rigor.attribution.body}
              </p>

              <div className="mt-4 border-t border-line pt-4">
                <p className="eyebrow text-muted">
                  {copy.rigor.attribution.reviewTitle}
                </p>
                <dl className="mt-3 grid gap-2 sm:grid-cols-3">
                  <div>
                    <dt className="text-xs text-muted">
                      {copy.rigor.attribution.articleBody}
                    </dt>
                    <dd className="mt-0.5 font-mono text-xs text-ink">
                      {attribution.independent_review.article_body.passed}/
                      {attribution.independent_review.article_body.total} (
                      {attribution.independent_review.article_body.pct}%)
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted">
                      {copy.rigor.attribution.editionOverall}
                    </dt>
                    <dd className="mt-0.5 font-mono text-xs text-ink">
                      {attribution.independent_review.edition_overall.passed}/
                      {attribution.independent_review.edition_overall.total} (
                      {attribution.independent_review.edition_overall.pct}%)
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted">
                      {copy.rigor.attribution.invented}
                    </dt>
                    <dd className="mt-0.5 font-mono text-xs text-ink">
                      {attribution.independent_review.invented}
                    </dd>
                  </div>
                </dl>
                <p className="mt-3 text-xs leading-relaxed text-muted">
                  {copy.rigor.attribution.finding}
                </p>
              </div>
            </article>

            <article className="border border-line bg-paper p-4 sm:p-5">
              <p className="font-mono text-[10px] tracking-[0.08em] text-rust uppercase">
                {copy.rigor.fallback.label}
              </p>
              <h3 className="mt-2 font-serif text-2xl text-ink">
                {copy.rigor.fallback.title}
              </h3>
              <div className="mt-4 flex flex-wrap items-end gap-4 border-y border-line py-4">
                <p className="font-serif text-4xl leading-none text-ink">
                  {decoupling.invariants.provider_stage_violations}
                </p>
                <div>
                  <p className="text-xs font-medium text-ink">
                    {copy.rigor.fallback.statLabel}
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] text-muted">
                    {copy.rigor.fallback.statNote}
                  </p>
                </div>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {copy.rigor.fallback.body}
              </p>

              <div className="mt-4 border-t border-line pt-4">
                <p className="eyebrow text-muted">
                  {copy.rigor.fallback.invariantsTitle}
                </p>
                <dl className="mt-3 space-y-2">
                  <div className="flex items-baseline justify-between gap-3">
                    <dt className="text-xs text-muted">
                      {copy.rigor.fallback.invariants.provider}
                    </dt>
                    <dd className="font-mono text-xs text-ink">
                      {decoupling.invariants.provider_stage_violations}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-3">
                    <dt className="text-xs text-muted">
                      {copy.rigor.fallback.invariants.normalized}
                    </dt>
                    <dd className="font-mono text-xs text-ink">
                      {yesNo(
                        decoupling.invariants
                          .normalized_daily_identical_across_real_stored_baseline_candidate,
                      )}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-3">
                    <dt className="text-xs text-muted">
                      {copy.rigor.fallback.invariants.network}
                    </dt>
                    <dd className="font-mono text-xs text-ink">
                      {decoupling.invariants.network_discovery_calls}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-3">
                    <dt className="text-xs text-muted">
                      {copy.rigor.fallback.invariants.frozen}
                    </dt>
                    <dd className="font-mono text-xs text-ink">
                      {yesNo(
                        decoupling.invariants
                          .frozen_inputs_unchanged_after_proof,
                      )}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-4 flex gap-2 border border-line bg-paper p-3 text-xs leading-relaxed text-muted">
                <AlertTriangle
                  size={15}
                  aria-hidden="true"
                  className="mt-0.5 flex-none text-rust"
                />
                <div>
                  <p className="font-mono text-[10px] tracking-[0.06em] text-ink uppercase">
                    {copy.rigor.fallback.sandboxTitle}
                  </p>
                  <p className="mt-1">{copy.rigor.fallback.sandboxBody}</p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <M1Reference
        copy={copy}
        episodes={episodes}
        programOptions={programOptions}
        securityRows={securityRows}
      />

      <section
        id="m1-roadmap"
        aria-labelledby="m1-roadmap-title"
        className="scroll-mt-24 border-t border-line"
      >
        <div className="mx-auto w-full max-w-[1120px] px-5 py-12 sm:px-8 sm:py-14">
          <div className="max-w-[50rem]">
            <p className="eyebrow text-rust">{copy.roadmap.eyebrow}</p>
            <h2
              id="m1-roadmap-title"
              className="serif-display mt-3 text-3xl text-ink sm:text-[2.2rem]"
            >
              {copy.roadmap.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {copy.roadmap.note}
            </p>
          </div>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {copy.roadmap.items.map((item) => (
              <li key={item.title} className="border border-line bg-paper p-5">
                <p className="text-sm font-medium text-ink">{item.title}</p>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  {item.body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
