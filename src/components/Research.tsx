import { ArrowRight } from "lucide-react";
import AppLink from "./AppLink";
import { useTranslation } from "../store/useTranslation";

export default function Research() {
  const t = useTranslation();
  const research = t.research;

  return (
    <section
      id="research"
      aria-labelledby="research-heading"
      className="border-t border-line py-14 sm:py-20"
    >
      <div className="grid gap-7 md:grid-cols-[9.5rem_minmax(0,1fr)] md:gap-10">
        <div>
          <h2 id="research-heading" className="eyebrow text-muted">
            {research.label}
          </h2>
          <p className="mt-2 font-mono text-[10px] tracking-[0.04em] text-rust">
            {research.badge}
          </p>
        </div>

        <div className="min-w-0">
          {research.items.map((item, index) => (
            <article
              key={item.title}
              className={`${index === 0 ? "" : "mt-8 border-t border-line pt-8"}`}
            >
              <p className="font-mono text-[10px] leading-relaxed tracking-[0.08em] text-rust uppercase">
                {item.tag}
              </p>
              <h3 className="mt-2.5 font-serif text-[1.45rem] leading-snug tracking-[-0.015em] text-ink">
                {item.href ? (
                  <AppLink
                    href={item.href}
                    className="transition-colors hover:text-rust"
                  >
                    {item.title}
                  </AppLink>
                ) : (
                  item.title
                )}
              </h3>
              <p className="mt-2 max-w-[40rem] text-[0.95rem] leading-[1.8] text-muted">
                {item.body}
              </p>
              {item.href && item.cta ? (
                <AppLink
                  href={item.href}
                  className="group mt-4 inline-flex min-h-9 items-center gap-1.5 border-b border-line pb-0.5 text-[13px] font-medium text-rust transition-colors hover:border-rust"
                >
                  {item.cta}
                  <ArrowRight
                    size={13}
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </AppLink>
              ) : null}
            </article>
          ))}

          <p className="mt-8 max-w-[40rem] border-l-2 border-line pl-4 text-xs leading-relaxed text-muted">
            {research.disclaimer}
          </p>
        </div>
      </div>
    </section>
  );
}
