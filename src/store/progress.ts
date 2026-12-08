import { useSyncExternalStore } from 'react'
import type { ChapterId } from '../problems/types'
import { getProblem } from '../problems'
import { readJSON, writeJSON } from './storage'

export const PROGRESS_EVENT = 'it1110e:progress'

const isStrArray = (v: unknown): v is string[] =>
  Array.isArray(v) && v.every((x) => typeof x === 'string')
const isStrRecord = (v: unknown): v is Record<string, string> =>
  typeof v === 'object' && v !== null && !Array.isArray(v) &&
  Object.values(v).every((x) => typeof x === 'string')
const isStrOrNull = (v: unknown): v is string | null => v === null || typeof v === 'string'

function notify() {
  if (typeof window !== 'undefined' && typeof window.dispatchEvent === 'function') {
    window.dispatchEvent(new Event(PROGRESS_EVENT))
  }
}

export function getDraft(problemId: string): string | null {
  return readJSON<Record<string, string>>('drafts', {}, isStrRecord)[problemId] ?? null
}

export function saveDraft(problemId: string, code: string): void {
  const d = readJSON<Record<string, string>>('drafts', {}, isStrRecord)
  writeJSON('drafts', { ...d, [problemId]: code })
}

function solvedIds(): string[] {
  return readJSON<string[]>('solved', [], isStrArray)
}

export function markSolved(problemId: string): void {
  const s = solvedIds()
  if (s.includes(problemId)) return
  writeJSON('solved', [...s, problemId])
  notify()
}

export function isSolved(problemId: string): boolean {
  return solvedIds().includes(problemId)
}

export function solvedCount(ch: ChapterId): number {
  return solvedIds().filter((id) => getProblem(id)?.chapter === ch).length
}

export function getLastOpened(): string | null {
  return readJSON<string | null>('lastOpened', null, isStrOrNull)
}

export function setLastOpened(id: string): void {
  writeJSON('lastOpened', id)
  notify()
}

export interface ProgressSnapshot {
  solved: string[]
  lastOpened: string | null
}

let cache: { key: string; snap: ProgressSnapshot } | null = null

function getSnapshot(): ProgressSnapshot {
  const snap = { solved: solvedIds(), lastOpened: getLastOpened() }
  const key = JSON.stringify(snap)
  if (!cache || cache.key !== key) cache = { key, snap }
  return cache.snap
}

function subscribe(cb: () => void): () => void {
  if (typeof window === 'undefined') return () => {}
  window.addEventListener(PROGRESS_EVENT, cb)
  window.addEventListener('storage', cb)
  return () => {
    window.removeEventListener(PROGRESS_EVENT, cb)
    window.removeEventListener('storage', cb)
  }
}

export function useProgress(): ProgressSnapshot {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot)
}
