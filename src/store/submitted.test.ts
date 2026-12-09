import { beforeEach, describe, expect, it } from 'vitest'
import { PREFIX } from './storage'
import { activityDays, computeStreak, currentStreak, dayKey, hasSubmitted, markSubmitted } from './submitted'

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

const at = (y: number, mo: number, d: number, h = 10) => new Date(y, mo - 1, d, h).getTime()

describe('submitted', () => {
  let m: Map<string, string>
  beforeEach(() => {
    m = installMock()
  })

  it('starts locked and unlocks after the first submit', () => {
    expect(hasSubmitted('ch2-a')).toBe(false)
    markSubmitted('ch2-a', at(2026, 12, 9))
    expect(hasSubmitted('ch2-a')).toBe(true)
    expect(hasSubmitted('ch2-b')).toBe(false)
  })

  it('ignores corrupt or wrongly shaped storage', () => {
    m.set(PREFIX + 'submitted', '["ch2-a"]')
    expect(hasSubmitted('ch2-a')).toBe(false)
    m.set(PREFIX + 'submitted', '{"ch2-a":"yes"}')
    expect(hasSubmitted('ch2-a')).toBe(false)
    m.set(PREFIX + 'activity', '["not-a-day"]')
    expect(activityDays()).toEqual([])
  })

  it('records one activity day per calendar day', () => {
    markSubmitted('a', at(2026, 12, 8, 9))
    markSubmitted('b', at(2026, 12, 8, 22))
    markSubmitted('c', at(2026, 12, 9))
    expect(activityDays()).toEqual(['2026-12-08', '2026-12-09'])
    expect(currentStreak(at(2026, 12, 9, 23))).toBe(2)
  })
})

describe('computeStreak', () => {
  it('counts consecutive days ending today', () => {
    expect(computeStreak(['2026-12-07', '2026-12-08', '2026-12-09'], '2026-12-09')).toBe(3)
  })
  it('still counts when today has no activity yet', () => {
    expect(computeStreak(['2026-12-07', '2026-12-08'], '2026-12-09')).toBe(2)
  })
  it('breaks on a gap', () => {
    expect(computeStreak(['2026-12-05', '2026-12-08', '2026-12-09'], '2026-12-09')).toBe(2)
    expect(computeStreak(['2026-12-06'], '2026-12-09')).toBe(0)
  })
  it('crosses month and year boundaries', () => {
    expect(computeStreak(['2026-12-31', '2027-01-01'], '2027-01-01')).toBe(2)
    expect(computeStreak(['2026-11-30', '2026-12-01'], '2026-12-01')).toBe(2)
  })
  it('dayKey pads month and day', () => {
    expect(dayKey(at(2026, 3, 4))).toBe('2026-03-04')
  })
})
