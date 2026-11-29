import hu from "./hu";
import en from "./en";

export const translations = {
  hu,
  en,
};

export type Lang = keyof typeof translations;

export function getLang(): Lang {
  // SSR fallback
  if (typeof window === "undefined") return "hu";

  const saved = localStorage.getItem("lang");
  if (saved === "hu" || saved === "en") return saved;

  return "hu";
}

export function getCopy(lang: Lang) {
  return translations[lang];
}
