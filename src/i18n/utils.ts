import { ui, } from "./ui";

export function getLangFromUrl(url: URL): Language {
  const [, lang] = url.pathname.split("/");

  if (lang === "en") return "en";

  return defaultLang;
}

export function useTranslations(lang: Language) {
  return ui[lang];
}

export function getLanguageLabel(lang: Language) {
  return languages[lang];
}


export const languages = {
  "pt-br": "Português",
  en: "English",
} as const;

export type Language = keyof typeof languages;

export const defaultLang: Language = "pt-br";