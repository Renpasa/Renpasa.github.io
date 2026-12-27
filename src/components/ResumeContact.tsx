import { useRef, useState } from "react";
import { ArrowUpRight, Copy, FileText, Github, Mail } from "lucide-react";
import { useTranslation } from "../store/useTranslation";

const EMAIL = "mystical.yes@gmail.com";
const GITHUB = "https://github.com/Renpasa";

export default function ResumeContact() {
  const t = useTranslation();
  const contact = t.contact;
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">("idle");

  const openResumeStatus = () => {
    dialogRef.current?.showModal();
  };

  const copyEmail = async () => {
    try {
      if (!navigator.clipboard) {
        setCopyStatus("failed");
        return;
      }
      await navigator.clipboard.writeText(EMAIL);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("failed");
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-line py-14 sm:py-20"
    >
      <div className="grid gap-7 md:grid-cols-[9.5rem_minmax(0,1fr)] md:gap-10">
        <h2 id="contact-heading" className="eyebrow text-muted">
          {contact.label}
        </h2>

        <div className="min-w-0">
          <p className="max-w-[35rem] text-[1rem] leading-[1.8] text-muted">
            {contact.body}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-2">
            <a
              href={`mailto:${EMAIL}?subject=${encodeURIComponent(contact.mailSubject)}`}
              className="inline-flex min-h-11 items-center gap-2 border-b border-line pb-0.5 text-sm text-rust transition-colors hover:border-rust"
            >
              <Mail size={15} aria-hidden="true" />
              {EMAIL}
            </a>
            <a
              href={GITHUB}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-2 border-b border-transparent pb-0.5 text-sm text-ink transition-colors hover:border-line"
            >
              <Github size={15} aria-hidden="true" />
              {contact.githubLabel}
              <ArrowUpRight size={13} aria-hidden="true" className="text-muted" />
            </a>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex min-h-11 items-center gap-2 border-b border-transparent pb-0.5 text-sm text-muted transition-colors hover:border-line hover:text-ink"
            >
              <Copy size={14} aria-hidden="true" />
              {contact.copyEmail}
            </button>
            <button
              type="button"
              onClick={openResumeStatus}
              className="inline-flex min-h-11 items-center gap-2 border-b border-transparent pb-0.5 text-sm text-muted transition-colors hover:border-line hover:text-ink"
            >
              <FileText size={14} aria-hidden="true" />
              {contact.resumeButton}
            </button>
          </div>

          <p className="min-h-5 text-xs text-muted" aria-live="polite">
            {copyStatus === "copied" ? contact.copied : null}
            {copyStatus === "failed" ? contact.copyFailed : null}
          </p>

          <p className="mt-2 font-mono text-[10px] tracking-[0.04em] text-muted">
            {contact.status}
          </p>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="portfolio-dialog w-full max-w-[28rem]"
        aria-labelledby="resume-dialog-title"
      >
        <div className="p-6 sm:p-8">
          <p className="eyebrow text-rust">{contact.dialogEyebrow}</p>
          <h2 id="resume-dialog-title" className="mt-3 font-serif text-3xl text-ink">
            {contact.dialogTitle}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted">{contact.dialogBody}</p>
          <p className="mt-4 border-l-2 border-line pl-3 font-mono text-[10px] leading-relaxed tracking-[0.03em] text-muted">
            {contact.dialogNote}
          </p>
          <form method="dialog" className="mt-6">
            <button
              type="submit"
              autoFocus
              className="min-h-11 bg-ink px-4 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-accent"
            >
              {contact.close}
            </button>
          </form>
        </div>
      </dialog>
    </section>
  );
}
