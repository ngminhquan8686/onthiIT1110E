import type { Problem, TestCase, TestResult } from '../problems/types'
import { scoreQuestion } from './buildExam'
import { codeFor } from './examView'
import type { ExamResult, ExamSession } from './session'

export interface GradeProgress {
  /** 1-based index of the question being graded. */
  question: number
  questionCount: number
  testsDone: number
  testsTotal: number
}

export type RunTests = (
  userCode: string,
  tests: { test: TestCase; hidden: boolean }[],
  files: Record<string, string> | undefined,
  onResult: (r: TestResult) => void,
) => Promise<TestResult[]>

/**
 * Runs every sample + hidden test of every question with the session's saved code.
 * Questions whose problem is no longer in the bank score 0. Rejects if the runner rejects
 * (e.g. Pyodide failed to load) — nothing is saved in that case.
 */
export async function gradeExam(
  s: ExamSession,
  getProblem: (id: string) => Problem | undefined,
  runTests: RunTests,
  onProgress?: (p: GradeProgress) => void,
): Promise<Record<string, ExamResult>> {
  const results: Record<string, ExamResult> = {}
  const n = s.problemIds.length
  for (let i = 0; i < n; i++) {
    const id = s.problemIds[i]
    const p = getProblem(id)
    if (!p) {
      results[id] = { passed: 0, total: 0, score: 0, tests: [] }
      continue
    }
    const tests = [
      ...p.sampleTests.map((test) => ({ test, hidden: false })),
      ...p.hiddenTests.map((test) => ({ test, hidden: true })),
    ]
    let done = 0
    onProgress?.({ question: i + 1, questionCount: n, testsDone: 0, testsTotal: tests.length })
    const out = await runTests(codeFor(s, p), tests, p.files, () => {
      done++
      onProgress?.({ question: i + 1, questionCount: n, testsDone: done, testsTotal: tests.length })
    })
    const passed = out.filter((r) => r.verdict === 'AC').length
    results[id] = { passed, total: tests.length, score: scoreQuestion(passed, tests.length), tests: out }
  }
  return results
}

const inFlight = new Map<string, Promise<ExamSession>>()

/**
 * Submits a session exactly once: concurrent calls for the same session id (timer hitting 0
 * while the user confirms, StrictMode double effects) share one promise, so `finish` runs once.
 * A failed attempt is forgotten so the student can retry.
 */
export function submitOnce(
  sessionId: string,
  run: () => Promise<ExamSession>,
): Promise<ExamSession> {
  const existing = inFlight.get(sessionId)
  if (existing) return existing
  const p = run()
  inFlight.set(sessionId, p)
  p.catch(() => {
    if (inFlight.get(sessionId) === p) inFlight.delete(sessionId)
  })
  return p
}

export function isSubmitting(sessionId: string): boolean {
  return inFlight.has(sessionId)
}

/* Grading progress lives outside React so a remounted exam room still sees it. */
let progress: GradeProgress | null = null
const listeners = new Set<() => void>()

export function reportProgress(p: GradeProgress | null): void {
  progress = p
  listeners.forEach((l) => l())
}
export function getProgress(): GradeProgress | null {
  return progress
}
export function subscribeProgress(l: () => void): () => void {
  listeners.add(l)
  return () => {
    listeners.delete(l)
  }
}

/** Test helper. */
export function _resetSubmitGuard(): void {
  inFlight.clear()
  progress = null
}
