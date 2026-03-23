import { en, type TranslationKeys } from "./en.js";
import { uz } from "./uz.js";
import { ru } from "./ru.js";

export type Language = "en" | "uz" | "ru";

const translations: Record<Language, Record<TranslationKeys, string>> = {
  en,
  uz,
  ru,
};

export function t(
  lang: Language,
  key: TranslationKeys,
  params?: Record<string, string | number>
): string {
  let text = translations[lang]?.[key] ?? translations.en[key] ?? key;

  if (params) {
    for (const [k, v] of Object.entries(params)) {
      text = text.replaceAll(`{${k}}`, String(v));
    }
  }

  return text;
}

export { type TranslationKeys };
