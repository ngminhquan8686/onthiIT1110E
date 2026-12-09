import type { TestResult } from '../problems/types'
import { allProblems } from '../problems'
import { readJSON, writeJSON } from '../store/storage'
import { buildExam, EXAM_DURATION_MS } from './buildExam'

export interface ExamResult {
  passed: number
  total: number
  score: number
  tests: TestResult[]
}

export interface ExamSession {
  id: string
  problemIds: string[]
  startedAt: number
  codes: Record<string, string>
  submittedAt?: number
  results?: Record<string, ExamResult>
}

const ACTIVE_KEY = 'exam:active'
const HISTORY_KEY = 'exam:history'

function isObj(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v)
}

const VERDICTS = new Set(['AC', 'WA', 'RE', 'TLE'])

function isTestResult(v: unknown): v is TestResult {
  return (
    isObj(v) &&
    typeof v.index === 'number' &&
    typeof v.hidden === 'boolean' &&
    typeof v.verdict === 'string' && VERDICTS.has(v.verdict) &&
    typeof v.stdout === 'string' &&
    (v.error === undefined || typeof v.error === 'string')
  )
}

function isExamResult(v: unknown): v is ExamResult {
  return (
    isObj(v) &&
    typeof v.passed === 'number' &&
    typeof v.total === 'number' &&
    typeof v.score === 'number' &&
    Array.isArray(v.tests) && v.tests.every(isTestResult)
  )
}

function isSession(v: unknown): v is ExamSession {
  if (!isObj(v)) return false
  return (
    typeof v.id === 'string' &&
    Array.isArray(v.problemIds) && v.problemIds.every((x) => typeof x === 'string') &&
    typeof v.startedAt === 'number' &&
    isObj(v.codes) && Object.values(v.codes).every((x) => typeof x === 'string') &&
    (v.submittedAt === undefined || typeof v.submittedAt === 'number') &&
    (v.results === undefined || (isObj(v.results) && Object.values(v.results).every(isExamResult)))
  )
}

const isSessionOrNull = (v: unknown): v is ExamSession | null => v === null || isSession(v)
const isArray = (v: unknown): v is unknown[] => Array.isArray(v)

/** Reads history, keeping every valid entry; one corrupt entry does not wipe the rest. */
export function getHistory(): ExamSession[] {
  return readJSON<unknown[]>(HISTORY_KEY, [], isArray).filter(isSession)
}

export function getActiveExam(): ExamSession | null {
  return readJSON<ExamSession | null>(ACTIVE_KEY, null, isSessionOrNull)
}

export function startExam(): ExamSession {
  const seen = new Set<string>()
  for (const h of getHistory()) h.problemIds.forEach((id) => seen.add(id))
  const s: ExamSession = {
    id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
    problemIds: buildExam(allProblems, seen, Math.random),
    startedAt: Date.now(),
    codes: {},
  }
  writeJSON(ACTIVE_KEY, s)
  return s
}

/** Saves code for a problem of the active exam. */
export function saveExamCode(problemId: string, code: string): void {
  const s = getActiveExam()
  if (!s) return
  writeJSON(ACTIVE_KEY, { ...s, codes: { ...s.codes, [problemId]: code } })
}

export function remainingMs(s: ExamSession, now: number): number {
  return Math.min(EXAM_DURATION_MS, Math.max(0, EXAM_DURATION_MS - (now - s.startedAt)))
}

export function isExpired(s: ExamSession, now: number): boolean {
  return now - s.startedAt >= EXAM_DURATION_MS
}

export function finishExam(s: ExamSession, results: Record<string, ExamResult>): ExamSession {
  const done: ExamSession = { ...s, results, submittedAt: Date.now() }
  writeJSON(HISTORY_KEY, [done, ...getHistory().filter((h) => h.id !== s.id)])
  writeJSON(ACTIVE_KEY, null)
  return done
}
