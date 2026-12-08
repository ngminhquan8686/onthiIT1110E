import type { ChapterId } from './types'

export interface ChapterMeta {
  id: ChapterId
  title: string
  /** Nhãn ngắn cho badge / thanh điều hướng. */
  short: string
}

export const CHAPTERS: ChapterMeta[] = [
  { id: 2, title: 'Control flow', short: 'Ch 2' },
  { id: 3, title: 'Functions', short: 'Ch 3' },
  { id: 4, title: 'Strings', short: 'Ch 4' },
  { id: 5, title: 'Lists, Sets, Dictionaries, Tuples', short: 'Ch 5' },
  { id: 67, title: 'Modules & Files', short: 'Ch 6-7' },
  { id: 8, title: 'OOP & Exceptions', short: 'Ch 8' },
]

/** Parses a route param into a ChapterId, or null if it is not a known chapter. */
export function parseChapterId(param: string | undefined): ChapterId | null {
  if (!param || !/^\d+$/.test(param)) return null
  const n = Number(param)
  return CHAPTERS.some((c) => c.id === n) ? (n as ChapterId) : null
}

export function getChapter(id: ChapterId): ChapterMeta {
  return CHAPTERS.find((c) => c.id === id)!
}
