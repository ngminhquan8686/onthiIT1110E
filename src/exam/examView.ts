import type { ChapterId, Problem } from '../problems/types'
import { EXAM_DURATION_MS, EXAM_SLOTS, EXAM_WARN_MS } from './buildExam'
import { isExpired, type ExamSession } from './session'

/** Pure helpers for the exam room, result and history pages. */

/** Points per question. */
export const POINTS_PER_QUESTION = 2

/** "mm:ss" (minutes may exceed 59, e.g. "90:00"). Rounds up so 0 only shows when time is really up. */
export function formatClock(ms: number): string {
  const s = Math.max(0, Math.ceil(ms / 1000))
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`
}

/** Human duration, e.g. "42 phút 5 giây", "1 giờ 30 phút". */
export function formatDuration(ms: number): string {
  const total = Math.max(0, Math.round(ms / 1000))
  const h = Math.floor(total / 3600)
  const m = Math.floor((total % 3600) / 60)
  const s = total % 60
  if (h > 0) return m > 0 ? `${h} giờ ${m} phút` : `${h} giờ`
  if (m > 0) return s > 0 ? `${m} phút ${s} giây` : `${m} phút`
  return `${s} giây`
}

/** Score without trailing zeros: 7.5 → "7.5", 8 → "8", 6.67 → "6.67". */
export function formatScore(n: number): string {
  return (Math.round(n * 100) / 100).toFixed(2).replace(/\.?0+$/, '')
}

export function maxScore(questionCount: number): number {
  return POINTS_PER_QUESTION * questionCount
}

/** "x/10" for a full exam, "x/(2×count)" otherwise. */
export function scoreLabel(score: number, questionCount: number): string {
  return `${formatScore(score)}/${maxScore(questionCount)}`
}

export interface ExamTotals {
  score: number
  max: number
  passed: number
  total: number
  questionCount: number
}

/** Sum of per-question results; questions without a result count as 0. */
export function examTotals(s: ExamSession): ExamTotals {
  let score = 0
  let passed = 0
  let total = 0
  for (const id of s.problemIds) {
    const r = s.results?.[id]
    if (!r) continue
    score += r.score
    passed += r.passed
    total += r.total
  }
  return {
    score: Math.round(score * 100) / 100,
    max: maxScore(s.problemIds.length),
    passed,
    total,
    questionCount: s.problemIds.length,
  }
}

/** Time spent: submit − start, capped at the exam length (a late auto-submit counts as 90 min). */
export function timeTaken(s: ExamSession): number | null {
  if (s.submittedAt === undefined) return null
  return Math.min(EXAM_DURATION_MS, Math.max(0, s.submittedAt - s.startedAt))
}

export type TimerTone = 'normal' | 'warning'

export function timerTone(remaining: number): TimerTone {
  return remaining <= EXAM_WARN_MS ? 'warning' : 'normal'
}

/** An unsubmitted session whose time is up, or whose submit was already confirmed, must be graded right away with its saved code. */
export function shouldAutoSubmit(s: ExamSession | null, now: number): boolean {
  return s !== null && s.submittedAt === undefined && (s.submitRequestedAt !== undefined || isExpired(s, now))
}

/** Number of questions a new exam would have with this bank (one per non-empty slot). */
export function examQuestionCount(pool: Pick<Problem, 'chapter'>[]): number {
  return EXAM_SLOTS.filter((chs: ChapterId[]) => pool.some((p) => chs.includes(p.chapter))).length
}

/** Code for a question: what the student saved, else the starter code. */
export function codeFor(s: ExamSession, problem: Pick<Problem, 'id' | 'starterCode'>): string {
  return s.codes[problem.id] ?? problem.starterCode
}

/** Whether the student has changed a question's code from the starter. */
export function isEdited(s: ExamSession, problem: Pick<Problem, 'id' | 'starterCode'>): boolean {
  const c = s.codes[problem.id]
  return c !== undefined && c !== problem.starterCode
}

/**
 * How to split a stored question result into sample / hidden rows. The split comes from the
 * `hidden` flags saved at grading time, not from the current bank, so editing a problem later
 * cannot shift a hidden test into a "sample" row (which would reveal its content).
 */
export function resultSplit<T>(
  bankSamples: T[],
  result: { total: number; tests: { hidden: boolean }[] },
): { samples: T[]; hiddenCount: number } {
  const storedSamples = result.tests.length > 0 ? result.tests.filter((t) => !t.hidden).length : bankSamples.length
  const samples = bankSamples.slice(0, Math.min(storedSamples, bankSamples.length))
  return { samples, hiddenCount: Math.max(0, result.total - samples.length) }
}
