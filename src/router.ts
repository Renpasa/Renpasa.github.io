import { useSyncExternalStore } from "react";

const LOCATION_EVENT = "portfolio:locationchange";

function subscribe(callback: () => void) {
  window.addEventListener("popstate", callback);
  window.addEventListener(LOCATION_EVENT, callback);
  return () => {
    window.removeEventListener("popstate", callback);
    window.removeEventListener(LOCATION_EVENT, callback);
  };
}

function getSnapshot() {
  return `${window.location.pathname}${window.location.search}${window.location.hash}`;
}

function getServerSnapshot() {
  return "/";
}

export function useLocationHref() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function normalizePath(pathname: string) {
  const withoutIndex = pathname.replace(/\/index\.html$/i, "");
  const withoutHtml = withoutIndex.replace(/\.html$/i, "");
  const trimmed = withoutHtml.replace(/\/+$/, "");
  return trimmed === "" ? "/" : trimmed;
}

export type Route =
  | "/"
  | "/cases/ae-factory"
  | "/cases/qbridge-m1"
  | "/cases/qbridge-m2"
  | "/cases/factory-testbed"
  | "/cases/biomedical-signals"
  | "not-found";

export function getRoute(pathname: string): Route {
  const path = normalizePath(pathname);
  if (path === "/") return "/";
  if (path === "/cases/ae-factory") return "/cases/ae-factory";
  if (path === "/cases/qbridge-m1") return "/cases/qbridge-m1";
  if (path === "/cases/qbridge-m2") return "/cases/qbridge-m2";
  if (path === "/cases/factory-testbed") return "/cases/factory-testbed";
  if (path === "/cases/biomedical-signals") return "/cases/biomedical-signals";
  return "not-found";
}

export function navigate(to: string) {
  if (typeof window === "undefined") return;
  window.history.pushState({}, "", to);
  window.dispatchEvent(new Event(LOCATION_EVENT));
}

export function isInternalHref(href: string) {
  return href.startsWith("/") && !href.startsWith("//");
}
