import { useEffect, useState } from "react";
import { LANGUAGE_STORAGE_KEY, type Language } from "./language";

export function useSiteLanguage(title: { ko: string; en: string }) {
  const [language] = useState<Language>(() => {
    const match = window.location.pathname.match(/^\/(ko|en)(?:\/|$)/);
    if (match) return match[1] as Language;
    const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (saved === "ko" || saved === "en") return saved;
    return (navigator.languages?.[0] || navigator.language).toLowerCase().startsWith("ko") ? "ko" : "en";
  });
  useEffect(() => { document.documentElement.lang = language; document.title = title[language]; }, [language, title.ko, title.en]);
  const changeLanguage = (next: Language) => {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, next);
    const path = window.location.pathname.replace(/^\/(ko|en)(?=\/|$)/, "");
    window.location.assign(`/${next}${path.startsWith("/") ? path : `/${path}`}${window.location.hash}`);
  };
  return { language, en: language === "en", changeLanguage };
}
