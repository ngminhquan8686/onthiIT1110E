import { beforeEach, describe, expect, it } from 'vitest'
import { PREFIX } from './store/storage'
import { THEME_KEY, getStoredTheme, isTheme, resolveTheme, saveTheme } from './theme'

function installMock() {
  const m = new Map<string, string>()
  ;(globalThis as any).localStorage = {
    getItem: (k: string) => (m.has(k) ? m.get(k)! : null),
    setItem: (k: string, v: string) => void m.set(k, String(v)),
    removeItem: (k: string) => void m.delete(k),
    clear: () => m.clear(),
  }
  return m
}

describe('theme', () => {
  let m: Map<string, string>
  beforeEach(() => {
    m = installMock()
  })

  it('validates theme values', () => {
    expect(isTheme('light')).toBe(true)
    expect(isTheme('dark')).toBe(true)
    expect(isTheme('blue')).toBe(false)
    expect(isTheme(null)).toBe(false)
  })

  it('defaults to system preference when nothing stored', () => {
    expect(getStoredTheme()).toBeNull()
    expect(resolveTheme(null, true)).toBe('dark')
    expect(resolveTheme(null, false)).toBe('light')
  })

  it('stored choice wins over system preference', () => {
    saveTheme('light')
    expect(m.get(PREFIX + THEME_KEY)).toBe('"light"')
    expect(resolveTheme(getStoredTheme(), true)).toBe('light')
  })

  it('ignores corrupt stored values', () => {
    m.set(PREFIX + THEME_KEY, '"purple"')
    expect(getStoredTheme()).toBeNull()
  })
})
