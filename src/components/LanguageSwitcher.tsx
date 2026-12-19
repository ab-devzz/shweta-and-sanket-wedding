"use client";

import { SUPPORTED_LOCALES, getLocalizedContent } from "@/config/wedding";
import { useLanguage } from "./LanguageProvider";

export function LanguageSwitcher() {
  const { locale, content, setLocale } = useLanguage();

  return (
    <nav
      aria-label={content.copy.languageSwitcherLabel}
      className="inline-flex items-center rounded-full border border-border bg-surface/85 p-1 shadow-xs backdrop-blur-sm"
    >
      {SUPPORTED_LOCALES.map((code) => {
        const isActive = locale === code;
        const label = getLocalizedContent(code).languageLabel;

        return (
          <button
            key={code}
            type="button"
            lang={code}
            aria-pressed={isActive}
            onClick={() => setLocale(code)}
            className={`min-h-9 cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
              isActive
                ? "bg-primary text-primary-foreground"
                : "text-muted hover:text-primary"
            }`}
          >
            {label}
          </button>
        );
      })}
    </nav>
  );
}
