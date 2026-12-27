import type { Copy } from "../content";
import { en, zh } from "../content";
import type { DemoCopy } from "../demoCopy";
import { demoEn, demoZh } from "../demoCopy";
import { useLocaleStore } from "./useLocaleStore";

export function useTranslation(): Copy {
  const language = useLocaleStore((state) => state.language);
  return language === "en" ? en : zh;
}

export function useDemoTranslation(): DemoCopy {
  const language = useLocaleStore((state) => state.language);
  return language === "en" ? demoEn : demoZh;
}
