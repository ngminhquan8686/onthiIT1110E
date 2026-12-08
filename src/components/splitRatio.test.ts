import { afterEach, describe, expect, it } from 'vitest'
import { clampRatio, loadRatio, saveRatio } from './splitRatio'
import { PREFIX } from '../store/storage'

class MemStorage {
  m = new Map<string, string>()
  getItem(k: string) {
    return this.m.get(k) ?? null
  }
  setItem(k: string, v: string) {
    this.m.set(k, v)
  }
  removeItem(k: string) {
    this.m.delete(k)
  }
}

describe('split ratio', () => {
  const g = globalThis as { localStorage?: unknown }
  afterEach(() => {
    delete g.localStorage
  })

  it('clamps into [0.2, 0.8] and handles NaN', () => {
    expect(clampRatio(0.05)).toBe(0.2)
    expect(clampRatio(0.95)).toBe(0.8)
    expect(clampRatio(0.42)).toBe(0.42)
    expect(clampRatio(Number.NaN)).toBe(0.5)
  })

  it('round-trips through storage and falls back on garbage', () => {
    const s = new MemStorage()
    g.localStorage = s
    expect(loadRatio('solve', 0.4)).toBe(0.4)
    saveRatio('solve', 0.61234)
    expect(s.getItem(PREFIX + 'split:solve')).toBe('0.612')
    expect(loadRatio('solve', 0.4)).toBe(0.612)
    s.setItem(PREFIX + 'split:solve', '"wide"')
    expect(loadRatio('solve', 0.4)).toBe(0.4)
    s.setItem(PREFIX + 'split:solve', '5')
    expect(loadRatio('solve', 0.4)).toBe(0.8)
  })
})
