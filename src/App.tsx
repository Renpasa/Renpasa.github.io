import { useEffect, useLayoutEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import ErrorBoundary from "./components/ErrorBoundary";
import Footer from "./components/Footer";
import SiteHeader from "./components/SiteHeader";
import CasePage from "./pages/CasePage";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import { getRoute, normalizePath, useLocationHref } from "./router";
import { useLocaleStore } from "./store/useLocaleStore";
import { useTranslation } from "./store/useTranslation";

export default function App() {
  const t = useTranslation();
  const language = useLocaleStore((state) => state.language);
  const locationHref = useLocationHref();
  const shouldReduceMotion = Boolean(useReducedMotion());
  const [pathPart, hashPart = ""] = locationHref.split("#");
  const [rawPathname] = pathPart.split("?");
  const pathname = normalizePath(rawPathname);
  const route = getRoute(rawPathname);
  const previousPath = useRef(pathname);

  const pageTitle =
    route === "/"
      ? t.page.titles.home
      : route === "/cases/ae-factory"
        ? t.page.titles.ae
        : route === "/cases/qbridge-m1"
          ? t.page.titles.m1
          : route === "/cases/qbridge-m2"
            ? t.page.titles.m2
            : route === "/cases/factory-testbed"
              ? t.page.titles.testbed
              : route === "/cases/biomedical-signals"
                ? t.page.titles.bio
                : t.page.titles.notFound;

  useEffect(() => {
    document.documentElement.lang = language === "zh" ? "zh-Hant" : "en";
    document.title = pageTitle;
  }, [language, pageTitle]);

  useLayoutEffect(() => {
    const targetId = hashPart.replace(/^#/, "");
    if (targetId) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [hashPart, pathPart]);

  useEffect(() => {
    const targetId = hashPart.replace(/^#/, "");
    let cancelled = false;

    if (!targetId) {
      const raf = window.requestAnimationFrame(() => {
        if (cancelled) return;
        window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
      });
      return () => {
        cancelled = true;
        window.cancelAnimationFrame(raf);
      };
    }

    const scrollToTarget = () => {
      if (cancelled) return false;
      const target = document.getElementById(targetId);
      if (!target) return false;
      target.scrollIntoView({
        behavior: shouldReduceMotion ? "auto" : "smooth",
        block: "start",
      });
      return true;
    };

    if (scrollToTarget()) return;

    let attempts = 0;
    const timer = window.setInterval(() => {
      attempts += 1;
      if (scrollToTarget() || attempts > 12) window.clearInterval(timer);
    }, 50);

    return () => {
      cancelled = true;
      window.clearInterval(timer);
    };
  }, [hashPart, pathPart, shouldReduceMotion]);

  useEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    document.getElementById("main")?.focus({ preventScroll: true });
  }, [pathname]);

  const page =
    route === "/" ? (
      <HomePage />
    ) : route === "/cases/ae-factory" ? (
      <CasePage kind="ae" />
    ) : route === "/cases/qbridge-m1" ? (
      <CasePage kind="m1" />
    ) : route === "/cases/qbridge-m2" ? (
      <CasePage kind="m2" />
    ) : route === "/cases/factory-testbed" ? (
      <CasePage kind="testbed" />
    ) : route === "/cases/biomedical-signals" ? (
      <CasePage kind="bio" />
    ) : (
      <NotFoundPage />
    );

  return (
    <div className="min-h-screen bg-paper text-ink">
      <a href="#main" className="skip-link">
        {t.nav.skip}
      </a>
      <SiteHeader />
      <ErrorBoundary key={route}>
        <main id="main" tabIndex={-1} className="focus:outline-none">
          <div key={route}>{page}</div>
        </main>
      </ErrorBoundary>
      <Footer />
    </div>
  );
}
