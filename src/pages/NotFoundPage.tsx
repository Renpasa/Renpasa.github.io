import { ArrowLeft } from "lucide-react";
import AppLink from "../components/AppLink";
import { useTranslation } from "../store/useTranslation";

export default function NotFoundPage() {
  const t = useTranslation();

  return (
    <div className="mx-auto w-full max-w-[1120px] px-5 py-24 sm:px-8 sm:py-32">
      <p className="eyebrow text-rust">{t.page.notFoundEyebrow}</p>
      <h1
        id="page-title"
        tabIndex={-1}
        className="mt-5 max-w-[18ch] font-serif text-[clamp(2.4rem,5.5vw,4rem)] leading-[1.1] tracking-[-0.03em] text-ink focus:outline-none"
      >
        {t.page.notFoundTitle}
      </h1>
      <p className="mt-5 max-w-[34rem] text-[1rem] leading-[1.8] text-muted">
        {t.page.notFoundBody}
      </p>
      <AppLink
        href="/"
        className="group mt-8 inline-flex min-h-11 items-center gap-2 border-b border-line pb-1 text-sm font-medium text-ink transition-colors hover:border-rust hover:text-rust"
      >
        <ArrowLeft size={14} aria-hidden="true" />
        {t.page.notFoundCta}
      </AppLink>
    </div>
  );
}
