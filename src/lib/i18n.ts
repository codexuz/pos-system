import { type Language, t, type TranslationKeys } from "../../i18n";

export { t, type Language, type TranslationKeys };

export function getLanguageFromHeaders(acceptLanguage: string): Language {
  const lang = acceptLanguage.split(",")[0]?.split("-")[0]?.toLowerCase();
  if (lang === "ru") return "ru";
  if (lang === "uz") return "uz";
  return "en";
}
