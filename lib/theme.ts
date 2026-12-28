export type Theme = "light" | "dark";

export const THEME_STORAGE_KEY = "theme";
export const DEFAULT_THEME: Theme = "dark";

export function applyThemeClass(theme: Theme) {
  document.documentElement.classList.toggle("dark", theme === "dark");
}

export function readStoredTheme(): Theme {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === "light" || stored === "dark") return stored;
  } catch {
    // Storage can be blocked in private browsing.
  }
  return DEFAULT_THEME;
}

// Inline script that runs in <head> before first paint.
export function getThemeInitScript(): string {
  const key = JSON.stringify(THEME_STORAGE_KEY);
  const isDarkDefault = JSON.stringify(DEFAULT_THEME === "dark");
  return `(function(){var d=document.documentElement;try{var t=localStorage.getItem(${key});if(t==='light'){d.classList.remove('dark');}else if(t==='dark'){d.classList.add('dark');}else{d.classList.toggle('dark',${isDarkDefault});}}catch(e){d.classList.toggle('dark',${isDarkDefault});}})();`;
}
