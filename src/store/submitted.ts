import { useSyncExternalStore } from 'react'
import { readJSON, writeJSON } from './storage'

/**
 * "Has this problem been submitted at least once?" — unlocks the detailed solution —
 * plus the set of days with at least one submit (for the dashboard streak).
 * Keys: it1110e:v1:submitted (problemId → last submit time), it1110e:v1:activity (YYYY-MM-DD[]).
 */

export const SUBMITTED_EVENT = 'it1110e:progress' // same channel as progress: one subscription refreshes both
const MAX_DAYS = 120

const isTsRecord = (v: unknown): v is Record<string, number> =>
  typeof v === 'object' &&
  v !== null &&
  !Array.isArray(v) &&
  Object.values(v).every((x) => typeof x === 'number' && Number.isFinite(x))

const DAY_RE = /^\d{4}-\d{2}-\d{2}$/
const isDayArray = (v: unknown): v is string[] =>
  Array.isArray(v) && v.every((x) => typeof x === 'string' && DAY_RE.test(x))

/** Local calendar day of a timestamp, e.g. "2026-12-09". */
export function dayKey(ts: number): string {
  const d = new Date(ts)
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${m}-${day}`
}

function prevDay(key: string): string {
  const [y, m, d] = key.split('-').map(Number)
  return dayKey(new Date(y, m - 1, d - 1, 12).getTime())
}

/**
 * Consecutive active days ending today — or ending yesterday, so the streak doesn't
 * read 0 in the morning before the first submit of the day.
 */
export function computeStreak(days: readonly string[], today: string): number {
  const set = new Set(days)
  let cur = set.has(today) ? today : prevDay(today)
  let n = 0
  while (set.has(cur)) {
    n++
    cur = prevDay(cur)
  }
  return n
}

function submittedMap(): Record<string, number> {
  return readJSON<Record<string, number>>('submitted', {}, isTsRecord)
}

export function hasSubmitted(problemId: string): boolean {
  return problemId in submittedMap()
}

export function activityDays(): string[] {
  return readJSON<string[]>('activity', [], isDayArray)
}

export function markSubmitted(problemId: string, now: number = Date.now()): void {
  writeJSON('submitted', { ...submittedMap(), [problemId]: now })
  const today = dayKey(now)
  const days = activityDays()
  if (!days.includes(today)) writeJSON('activity', [...days, today].sort().slice(-MAX_DAYS))
  if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function') {
    window.dispatchEvent(new Event(SUBMITTED_EVENT))
  }
}

export function currentStreak(now: number = Date.now()): number {
  return computeStreak(activityDays(), dayKey(now))
}

function subscribe(cb: () => void): () => void {
  if (typeof window === 'undefined') return () => {}
  window.addEventListener(SUBMITTED_EVENT, cb)
  window.addEventListener('storage', cb)
  return () => {
    window.removeEventListener(SUBMITTED_EVENT, cb)
    window.removeEventListener('storage', cb)
  }
}

/** Live "submitted at least once" flag for one problem. */
export function useHasSubmitted(problemId: string): boolean {
  const get = () => hasSubmitted(problemId)
  return useSyncExternalStore(subscribe, get, get)
}

/** Live streak (consecutive days with a submit). */
export function useStreak(): number {
  const get = () => currentStreak()
  return useSyncExternalStore(subscribe, get, get)
}
