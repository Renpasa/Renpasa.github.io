import { useTranslation } from "../store/useTranslation";

export default function Footer() {
  const t = useTranslation();

  return (
    <footer className="border-t border-line bg-paper">
      <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-2 px-5 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="font-mono text-[10px] tracking-[0.08em] text-muted uppercase">
          {t.footer.copyright}
        </p>
        <p className="font-mono text-[10px] tracking-[0.04em] text-muted">
          {t.footer.note}
        </p>
      </div>
    </footer>
  );
}
