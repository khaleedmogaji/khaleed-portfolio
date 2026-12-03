import { useCallback, useSyncExternalStore } from "react";

function getInitialTheme() {
  if (typeof window === "undefined") return "light";
  try {
    const saved = window.localStorage.getItem("theme");
    if (saved === "dark" || saved === "light") return saved;
  } catch {}
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

let theme = getInitialTheme();
const listeners = new Set();

function applyTheme(nextTheme) {
  theme = nextTheme;
  if (typeof document !== "undefined") {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  return theme;
}

export function useTheme() {
  const currentTheme = useSyncExternalStore(subscribe, getSnapshot, () => "light");

  const toggleTheme = useCallback(() => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    try {
      window.localStorage.setItem("theme", nextTheme);
    } catch {}
    applyTheme(nextTheme);
  }, []);

  return { theme: currentTheme, toggleTheme };
}

if (typeof window !== "undefined") {
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  media.addEventListener?.("change", (event) => {
    let hasSavedTheme = false;
    try {
      hasSavedTheme = window.localStorage.getItem("theme") !== null;
    } catch {}
    if (!hasSavedTheme) applyTheme(event.matches ? "dark" : "light");
  });
}
