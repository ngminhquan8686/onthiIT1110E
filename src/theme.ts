import { readJSON, writeJSON } from './store/storage'

export type Theme = 'light' | 'dark'

/** localStorage key (prefixed by storage.ts). index.html's inline script reads the same key. */
export const THEME_KEY = 'theme'

export const isTheme = (v: unknown): v is Theme => v === 'light' || v === 'dark'

/** Stored explicit choice, or null when the user never picked one. */
export function getStoredTheme(): Theme | null {
  return readJSON<Theme | null>(THEME_KEY, null, (v): v is Theme | null => isTheme(v))
}

export function resolveTheme(stored: Theme | null, prefersDark: boolean): Theme {
  return stored ?? (prefersDark ? 'dark' : 'light')
}

export function systemPrefersDark(): boolean {
  return typeof matchMedia === 'function' && matchMedia('(prefers-color-scheme: dark)').matches
}

/** Sets data-theme on <html>; `animate` crossfades colours briefly (skipped on first paint). */
export function applyTheme(theme: Theme, animate = false): void {
  const root = document.documentElement
  if (animate) {
    root.classList.add('theme-transition')
    window.setTimeout(() => root.classList.remove('theme-transition'), 300)
  }
  root.dataset.theme = theme
  root.style.colorScheme = theme
}

export function saveTheme(theme: Theme): void {
  writeJSON(THEME_KEY, theme)
}
