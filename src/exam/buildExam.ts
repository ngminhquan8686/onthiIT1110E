import type { ChapterId, Difficulty, Problem } from '../problems/types'

export const EXAM_SLOTS: ChapterId[][] = [[2, 3], [4], [5], [67], [8]]
export const EXAM_DURATION_MS = 90 * 60 * 1000
export const EXAM_WARN_MS = 10 * 60 * 1000
const SLOT_DIFFICULTY: Difficulty[] = ['easy', 'easy', 'medium', 'medium', 'hard']

function pick<T>(arr: T[], rng: () => number): T {
  return arr[Math.min(arr.length - 1, Math.floor(rng() * arr.length))]
}

/** Pure: one problem per slot; prefers unseen, then target difficulty. Slots with no problems are skipped. */
export function buildExam(pool: Problem[], seen: Set<string>, rng: () => number): string[] {
  const ids: string[] = []
  EXAM_SLOTS.forEach((chapters, i) => {
    const inSlot = pool.filter((p) => chapters.includes(p.chapter) && !ids.includes(p.id))
    if (inSlot.length === 0) return
    const unseen = inSlot.filter((p) => !seen.has(p.id))
    const base = unseen.length > 0 ? unseen : inSlot
    const target = base.filter((p) => p.difficulty === SLOT_DIFFICULTY[i])
    ids.push(pick(target.length > 0 ? target : base, rng).id)
  })
  return ids
}

export function scoreQuestion(passed: number, total: number): number {
  if (total <= 0) return 0
  return Math.round(((2 * passed) / total) * 100) / 100
}
