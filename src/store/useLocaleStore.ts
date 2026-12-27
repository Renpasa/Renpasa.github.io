import { create } from "zustand";
import type { Locale } from "../content";

interface LocaleState {
  language: Locale;
  setLanguage: (language: Locale) => void;
  toggleLanguage: () => void;
}

const STORAGE_KEY = "portfolio-language";

function initialLanguage(): Locale {
  if (typeof window === "undefined") return "en";
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "zh" ? "zh" : "en";
  } catch {
    return "en";
  }
}

export const useLocaleStore = create<LocaleState>((set, get) => ({
  language: initialLanguage(),
  setLanguage: (language) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Storage can be unavailable; language still changes for this session.
    }
    document.documentElement.lang = language === "zh" ? "zh-Hant" : "en";
    set({ language });
  },
  toggleLanguage: () => {
    const next = get().language === "en" ? "zh" : "en";
    get().setLanguage(next);
  },
}));
