import { useEffect, useState } from 'react'
import { applyTheme, getStoredTheme, isTheme, resolveTheme, saveTheme, systemPrefersDark, type Theme } from '../theme'

function currentTheme(): Theme {
  const t = document.documentElement.dataset.theme
  return isTheme(t) ? t : resolveTheme(getStoredTheme(), systemPrefersDark())
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(currentTheme)

  // Make sure <html> matches (the inline script in index.html normally already did this).
  useEffect(() => {
    applyTheme(theme)
  }, [theme])

  // Follow the OS setting until the user makes an explicit choice.
  useEffect(() => {
    if (typeof matchMedia !== 'function') return
    const mq = matchMedia('(prefers-color-scheme: dark)')
    const onChange = (e: MediaQueryListEvent) => {
      if (getStoredTheme() === null) {
        applyTheme(e.matches ? 'dark' : 'light', true)
        setTheme(e.matches ? 'dark' : 'light')
      }
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const next: Theme = theme === 'dark' ? 'light' : 'dark'
  const label = next === 'dark' ? 'Chuyển sang giao diện tối' : 'Chuyển sang giao diện sáng'

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={() => {
        applyTheme(next, true)
        saveTheme(next)
        setTheme(next)
      }}
      aria-label={label}
      title={label}
    >
      {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
    </button>
  )
}

function MoonIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7Z" />
    </svg>
  )
}

function SunIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4" />
    </svg>
  )
}
