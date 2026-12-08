import { readJSON, writeJSON } from '../store/storage'

export const MIN_RATIO = 0.2
export const MAX_RATIO = 0.8

export function clampRatio(r: number, min = MIN_RATIO, max = MAX_RATIO): number {
  if (!Number.isFinite(r)) return (min + max) / 2
  return Math.min(max, Math.max(min, r))
}

const isRatio = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v)

export function loadRatio(key: string, fallback: number): number {
  return clampRatio(readJSON<number>(`split:${key}`, fallback, isRatio))
}

export function saveRatio(key: string, ratio: number): void {
  writeJSON(`split:${key}`, Math.round(clampRatio(ratio) * 1000) / 1000)
}
