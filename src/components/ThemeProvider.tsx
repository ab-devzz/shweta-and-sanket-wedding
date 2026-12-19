"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type ThemeMode = "light" | "dark";

const THEME_STORAGE_KEY = "shanket-wedding-theme";

type Listener = () => void;
const listeners = new Set<Listener>();
let memoryTheme: ThemeMode | null = null;

function isThemeMode(value: unknown): value is ThemeMode {
  return value === "light" || value === "dark";
}

function notifyListeners() {
  for (const listener of listeners) {
    listener();
  }
}

function readClientTheme(): ThemeMode {
  if (typeof window === "undefined") {
    return "dark";
  }

  if (memoryTheme) {
    return memoryTheme;
  }

  const domTheme = document.documentElement.dataset.theme;
  if (isThemeMode(domTheme)) {
    memoryTheme = domTheme;
    return domTheme;
  }

  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (isThemeMode(stored)) {
      memoryTheme = stored;
      return stored;
    }
  } catch {
    // Ignore storage access errors in restricted webviews.
  }

  const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
  memoryTheme = prefersLight ? "light" : "dark";
  return memoryTheme;
}

function subscribe(listener: Listener): () => void {
  listeners.add(listener);

  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

  function handleMediaChange(event: MediaQueryListEvent) {
    try {
      const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (isThemeMode(stored)) return;
    } catch {
      // Ignore storage access errors.
    }
    memoryTheme = event.matches ? "dark" : "light";
    notifyListeners();
  }

  function handleStorage(event: StorageEvent) {
    if (event.key === THEME_STORAGE_KEY && isThemeMode(event.newValue)) {
      memoryTheme = event.newValue;
      notifyListeners();
    }
  }

  mediaQuery.addEventListener("change", handleMediaChange);
  window.addEventListener("storage", handleStorage);

  return () => {
    listeners.delete(listener);
    mediaQuery.removeEventListener("change", handleMediaChange);
    window.removeEventListener("storage", handleStorage);
  };
}

interface ThemeContextValue {
  theme: ThemeMode;
  setTheme: (nextTheme: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const theme = useSyncExternalStore(
    subscribe,
    readClientTheme,
    () => "dark" as ThemeMode
  );

  const setTheme = useCallback((nextTheme: ThemeMode) => {
    if (!isThemeMode(nextTheme)) return;
    memoryTheme = nextTheme;

    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch {
      // Ignore storage access errors in restricted webviews.
    }

    document.documentElement.dataset.theme = nextTheme;
    notifyListeners();
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
