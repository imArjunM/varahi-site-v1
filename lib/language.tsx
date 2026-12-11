"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { LANGUAGES, type LanguageCode } from "./data";

type LanguageContextValue = { code: LanguageCode; setCode: (code: LanguageCode) => void };
const LanguageContext = createContext<LanguageContextValue | null>(null);
const KEY = "varahi-language";

/** Remembers the visitor's preferred language and sets <html lang>. */
export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [code, setCodeState] = useState<LanguageCode>("en");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY);
      if (LANGUAGES.some((language) => language.code === saved)) setCodeState(saved as LanguageCode);
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.lang = code;
  }, [code]);

  const setCode = (next: LanguageCode) => {
    setCodeState(next);
    try {
      localStorage.setItem(KEY, next);
    } catch {}
  };

  return <LanguageContext.Provider value={{ code, setCode }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used inside LanguageProvider");
  return context;
}
