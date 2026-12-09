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
  /** Set when the student confirmed Nộp bài; a reopened tab then goes straight to grading. */
  submitRequestedAt?: number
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
    (v.submitRequestedAt === undefined || typeof v.submitRequestedAt === 'number') &&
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

/** Max characters of stdout / error kept per stored test result. */
export const STORED_OUTPUT_MAX = 4096
const TRUNCATED_NOTE = '…(đã cắt bớt)'

function clip(s: string): string {
  return s.length > STORED_OUTPUT_MAX ? s.slice(0, STORED_OUTPUT_MAX) + TRUNCATED_NOTE : s
}

/**
 * Shrinks results before they go to localStorage: hidden and passed tests keep only their verdict
 * (their output is never shown), the rest keep at most STORED_OUTPUT_MAX characters of output.
 */
export function compactResults(results: Record<string, ExamResult>): Record<string, ExamResult> {
  const out: Record<string, ExamResult> = {}
  for (const [id, r] of Object.entries(results)) {
    out[id] = {
      ...r,
      tests: r.tests.map((t) => {
        if (t.hidden || t.verdict === 'AC') return { index: t.index, hidden: t.hidden, verdict: t.verdict, stdout: '' }
        return {
          index: t.index,
          hidden: t.hidden,
          verdict: t.verdict,
          stdout: clip(t.stdout),
          ...(t.error !== undefined ? { error: clip(t.error) } : {}),
        }
      }),
    }
  }
  return out
}

/** Records that the student asked to submit, so a reload resumes grading instead of the exam. */
export function requestSubmit(): void {
  const s = getActiveExam()
  if (s && s.submitRequestedAt === undefined) writeJSON(ACTIVE_KEY, { ...s, submitRequestedAt: Date.now() })
}

/** Student went back to the exam from the grading screen. */
export function cancelSubmitRequest(): void {
  const s = getActiveExam()
  if (!s || s.submitRequestedAt === undefined) return
  const { submitRequestedAt: _drop, ...rest } = s
  writeJSON(ACTIVE_KEY, rest)
}

/**
 * Moves the session to history and clears the active exam. Throws (leaving the active exam
 * untouched, so grading can be retried) when the history cannot be written, e.g. storage is full.
 */
export function finishExam(s: ExamSession, results: Record<string, ExamResult>): ExamSession {
  const { submitRequestedAt: _req, ...base } = s
  const done: ExamSession = { ...base, results: compactResults(results), submittedAt: Date.now() }
  const ok = writeJSON(HISTORY_KEY, [done, ...getHistory().filter((h) => h.id !== s.id)])
  if (!ok) {
    throw new Error(
      'Không lưu được kết quả vì bộ nhớ trình duyệt đã đầy. Bài làm vẫn được giữ nguyên; hãy giải phóng dung lượng rồi bấm Chấm lại.',
    )
  }
  writeJSON(ACTIVE_KEY, null)
  return done
}