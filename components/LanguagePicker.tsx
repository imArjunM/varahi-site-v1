"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Globe } from "lucide-react";
import { LANGUAGES } from "@/lib/data";
import { useLanguage } from "@/lib/language";

/** Header language dropdown. */
export function LanguagePicker() {
  const { code, setCode } = useLanguage();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const current = LANGUAGES.find((language) => language.code === code) ?? LANGUAGES[0];

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        const items = Array.from(listRef.current?.querySelectorAll("button") ?? []);
        const index = items.indexOf(document.activeElement as HTMLButtonElement);
        const next = event.key === "ArrowDown" ? (index + 1) % items.length : (index - 1 + items.length) % items.length;
        items[next]?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    listRef.current?.querySelector<HTMLButtonElement>("[aria-selected='true']")?.focus();
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className={`lang-picker ${open ? "is-open" : ""}`} ref={rootRef}>
      <button className="lang-trigger" onClick={() => setOpen(!open)} aria-haspopup="listbox" aria-expanded={open} aria-label={`Language: ${current.label}`}>
        <Globe size={15} strokeWidth={1.6} />
        <span>{current.code.toUpperCase()}</span>
        <ChevronDown size={12} className="lang-chevron" />
      </button>
      {open && (
        <div className="lang-menu">
          <p className="lang-menu-title">Choose your language</p>
          <ul role="listbox" aria-label="Language" ref={listRef}>
            {LANGUAGES.map((language) => (
              <li key={language.code}>
                <button
                  role="option"
                  aria-selected={language.code === code}
                  className={language.code === code ? "active" : ""}
                  onClick={() => {
                    setCode(language.code);
                    setOpen(false);
                  }}
                  lang={language.code}
                >
                  <span className="lang-code">{language.code.toUpperCase()}</span>
                  <span className="lang-names">
                    <strong>{language.native}</strong>
                    {language.native !== language.label && <small>{language.label}</small>}
                  </span>
                  {language.code === code && <Check size={14} className="lang-check" />}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

/** Language chips used inside the mobile menu. */
export function LanguageChips() {
  const { code, setCode } = useLanguage();
  return (
    <div className="lang-chips" role="radiogroup" aria-label="Language">
      {LANGUAGES.map((language) => (
        <button key={language.code} role="radio" aria-checked={language.code === code} className={language.code === code ? "active" : ""} onClick={() => setCode(language.code)} lang={language.code}>
          {language.native}
        </button>
      ))}
    </div>
  );
}
