export const THEME_STORAGE_KEY = "figures-theme"
export type Theme = "light" | "dark"

export function getStoredTheme(): Theme | null {
  const value = localStorage.getItem(THEME_STORAGE_KEY)
  return value === "light" || value === "dark" ? value : null
}

export function getEffectiveTheme(): Theme {
  const stored = getStoredTheme()
  if (stored) return stored
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
}

export function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme
  localStorage.setItem(THEME_STORAGE_KEY, theme)
}

export function initTheme() {
  const stored = getStoredTheme()
  if (stored) applyTheme(stored)
}
