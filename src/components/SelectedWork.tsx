import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import AppLink from "./AppLink";
import { useTranslation } from "../store/useTranslation";

export default function SelectedWork() {
  const t = useTranslation();
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="work" aria-labelledby="work-heading" className="py-14 sm:py-20">
      <div className="flex items-baseline justify-between gap-4">
        <h2 id="work-heading" className="eyebrow text-muted">
          {t.work.label}
        </h2>
        <span className="font-mono text-[10px] tracking-[0.08em] text-muted">
          01 — {String(t.work.cards.length).padStart(2, "0")}
        </span>
      </div>

      <div className="mt-7 border-t border-line">
        {t.work.cards.map((card, index) => (
          <motion.article
            key={card.href}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
            whileInView={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1], delay: index * 0.06 }}
            className="grid gap-3 border-b border-line py-8 last:border-b-0 sm:py-10 md:grid-cols-[9.5rem_minmax(0,1fr)] md:gap-10"
          >
            <div className="font-mono text-[10px] leading-[1.7] tracking-[0.09em] text-muted uppercase">
              <p className="text-rust">{card.index}</p>
              <p className="mt-1.5 max-w-[9rem]">{card.label}</p>
            </div>

            <div className="min-w-0">
              <h3 className="max-w-[40rem] font-serif text-[1.55rem] leading-[1.24] tracking-[-0.02em] text-balance text-ink sm:text-[1.8rem]">
                <AppLink
                  href={card.href}
                  className="transition-colors hover:text-rust"
                >
                  {card.title}
                </AppLink>
              </h3>
              <p className="mt-3 max-w-[38rem] text-[0.95rem] leading-[1.75] text-muted">
                {card.summary}
              </p>
              <p className="mt-4 font-mono text-[10px] leading-[1.6] tracking-[0.03em] text-muted">
                {card.evidence}
              </p>
              <AppLink
                href={card.href}
                className="group mt-5 inline-flex items-center gap-1.5 border-b border-line pb-0.5 text-[13px] text-rust transition-colors hover:border-rust"
              >
                {card.cta}
                <ArrowRight
                  size={13}
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </AppLink>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
