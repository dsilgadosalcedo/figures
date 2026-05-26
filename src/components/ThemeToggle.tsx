import { useEffect, useState } from "react"
import {
  applyTheme,
  getEffectiveTheme,
  getStoredTheme,
  type Theme
} from "../lib/theme"

const sunIcon = (
  <svg
    className="theme-toggle-icon theme-toggle-icon--sun"
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2" />
    <path d="M12 20v2" />
    <path d="m4.93 4.93 1.41 1.41" />
    <path d="m17.66 17.66 1.41 1.41" />
    <path d="M2 12h2" />
    <path d="M20 12h2" />
    <path d="m6.34 17.66-1.41 1.41" />
    <path d="m19.07 4.93-1.41 1.41" />
  </svg>
)

const moonIcon = (
  <svg
    className="theme-toggle-icon theme-toggle-icon--moon"
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
  </svg>
)

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(() => getEffectiveTheme())

  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)")
    const onChange = () => {
      if (getStoredTheme()) return
      document.documentElement.removeAttribute("data-theme")
      setTheme(getEffectiveTheme())
    }
    mq.addEventListener("change", onChange)
    return () => mq.removeEventListener("change", onChange)
  }, [])

  const toggle = () => {
    const next: Theme = getEffectiveTheme() === "light" ? "dark" : "light"
    applyTheme(next)
    setTheme(next)
  }

  const next: Theme = theme === "light" ? "dark" : "light"

  return (
    <button
      type="button"
      className="theme-toggle"
      data-theme={theme}
      onClick={toggle}
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
    >
      {sunIcon}
      {moonIcon}
    </button>
  )
}
