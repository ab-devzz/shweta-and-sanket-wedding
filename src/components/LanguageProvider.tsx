"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  DEFAULT_LOCALE,
  getLocalizedContent,
  isSupportedLocale,
  type LocalizedWeddingContent,
  type SupportedLocale,
} from "@/config/wedding";

const LOCALE_STORAGE_KEY = "shanket-wedding-locale";

type Listener = () => void;
const listeners = new Set<Listener>();
let memoryLocale: SupportedLocale | null = null;

function notifyListeners() {
  for (const listener of listeners) {
    listener();
  }
}

function readClientLocale(): SupportedLocale {
  if (typeof window === "undefined") {
    return DEFAULT_LOCALE;
  }

  if (memoryLocale) {
    return memoryLocale;
  }

  const queryLang = new URLSearchParams(window.location.search).get("lang");
  if (isSupportedLocale(queryLang)) {
    memoryLocale = queryLang;
    return queryLang;
  }

  try {
    const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (isSupportedLocale(stored)) {
      memoryLocale = stored;
      return stored;
    }
  } catch {
    // Ignore storage access errors in restricted webviews.
  }

  memoryLocale = DEFAULT_LOCALE;
  return DEFAULT_LOCALE;
}

function subscribe(listener: Listener): () => void {
  listeners.add(listener);

  function handleStorage(event: StorageEvent) {
    if (event.key === LOCALE_STORAGE_KEY && isSupportedLocale(event.newValue)) {
      memoryLocale = event.newValue;
      notifyListeners();
    }
  }

  window.addEventListener("storage", handleStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", handleStorage);
  };
}

interface LanguageContextValue {
  locale: SupportedLocale;
  content: LocalizedWeddingContent;
  setLocale: (nextLocale: SupportedLocale) => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore(
    subscribe,
    readClientLocale,
    () => DEFAULT_LOCALE
  );

  const setLocale = useCallback((nextLocale: SupportedLocale) => {
    if (!isSupportedLocale(nextLocale)) return;
    memoryLocale = nextLocale;

    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, nextLocale);
    } catch {
      // Ignore storage access errors in restricted webviews.
    }

    const url = new URL(window.location.href);
    if (nextLocale === DEFAULT_LOCALE) {
      url.searchParams.delete("lang");
    } else {
      url.searchParams.set("lang", nextLocale);
    }
    window.history.replaceState({}, "", url.toString());

    notifyListeners();
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <LanguageContext.Provider
      value={{
        locale,
        content: getLocalizedContent(locale),
        setLocale,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
