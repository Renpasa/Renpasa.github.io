import { useEffect, useRef } from "react";
import { ChevronDown } from "lucide-react";
import { getRoute, useLocationHref } from "../router";
import AppLink from "./AppLink";
import { useLocaleStore } from "../store/useLocaleStore";
import { useTranslation } from "../store/useTranslation";

export default function SiteHeader() {
  const t = useTranslation();
  const language = useLocaleStore((state) => state.language);
  const setLanguage = useLocaleStore((state) => state.setLanguage);
  const locationHref = useLocationHref();
  const pathname = locationHref.split("#")[0].split("?")[0];
  const route = getRoute(pathname);
  const menuRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    if (menuRef.current) menuRef.current.open = false;
  }, [locationHref]);

  useEffect(() => {
    const closeOnOutside = (event: PointerEvent) => {
      if (!menuRef.current?.open) return;
      if (!menuRef.current.contains(event.target as Node)) {
        menuRef.current.open = false;
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || !menuRef.current?.open) return;
      menuRef.current.open = false;
      menuRef.current.querySelector("summary")?.focus();
    };
    document.addEventListener("pointerdown", closeOnOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  const links = [
    {
      href: "/#work",
      label: t.nav.work,
      caseActive:
        route === "/cases/ae-factory" ||
        route === "/cases/qbridge-m1" ||
        route === "/cases/qbridge-m2" ||
        route === "/cases/factory-testbed",
    },
    {
      href: "/#research",
      label: t.nav.research,
      caseActive: route === "/cases/biomedical-signals",
    },
    { href: "/#contact", label: t.nav.contact, caseActive: false },
  ];

  const closeMenu = () => {
    if (menuRef.current) menuRef.current.open = false;
  };

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 w-full max-w-[1120px] items-center justify-between gap-4 px-5 sm:px-8">
        <AppLink
          href="/"
          aria-label={`${t.hero.name} — ${t.nav.home}`}
          className="font-serif text-[1.35rem] leading-none tracking-[-0.03em] text-ink transition-colors hover:text-rust"
        >
          {t.hero.name}
        </AppLink>

        <div className="flex items-center gap-5 sm:gap-7">
          <nav
            className="hidden items-center gap-6 md:flex"
            aria-label={language === "en" ? "Primary navigation" : "主要導覽"}
          >
            {links.map((link) => (
              <AppLink
                key={link.href}
                href={link.href}
                aria-current={link.caseActive ? "page" : undefined}
                className={`text-[13px] leading-none transition-colors hover:text-ink ${
                  link.caseActive ? "text-ink" : "text-muted"
                }`}
              >
                {link.label}
              </AppLink>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setLanguage(language === "en" ? "zh" : "en")}
            aria-label={language === "en" ? t.nav.switchToZh : t.nav.switchToEn}
            className="inline-flex min-h-9 items-center gap-1.5 font-mono text-[11px] tracking-[0.08em] text-muted transition-colors hover:text-ink"
          >
            <span className={language === "en" ? "text-ink underline decoration-rust decoration-2 underline-offset-4" : ""}>
              EN
            </span>
            <span aria-hidden="true" className="text-line">/</span>
            <span className={language === "zh" ? "text-ink underline decoration-rust decoration-2 underline-offset-4" : ""}>
              中文
            </span>
          </button>

          <details ref={menuRef} className="mobile-menu md:hidden">
            <summary className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 text-[13px] text-muted transition-colors hover:text-ink">
              {t.nav.menu}
              <ChevronDown size={14} aria-hidden="true" className="menu-chevron transition-transform" />
            </summary>
            <nav
              className="absolute top-14 right-4 z-50 w-52 border border-line bg-paper p-2 shadow-[0_18px_40px_rgba(27,28,26,0.12)]"
              aria-label={language === "en" ? "Mobile navigation" : "行動導覽"}
            >
              {links.map((link) => (
                <AppLink
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className="block px-3 py-3 text-sm text-muted transition-colors hover:bg-paper-deep hover:text-ink"
                >
                  {link.label}
                </AppLink>
              ))}
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
