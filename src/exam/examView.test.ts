import { beforeEach, describe, expect, it } from 'vitest'
import type { Problem, TestResult } from '../problems/types'
import { EXAM_DURATION_MS, EXAM_WARN_MS } from './buildExam'
import type { ExamSession } from './session'
import {
  codeFor,
  examQuestionCount,
  examTotals,
  formatClock,
  formatDuration,
  formatScore,
  isEdited,
  resultSplit,
  scoreLabel,
  shouldAutoSubmit,
  timeTaken,
  timerTone,
} from './examView'
import { _resetSubmitGuard, gradeExam, isSubmitting, submitOnce, type RunTests } from './grade'

const session = (over: Partial<ExamSession> = {}): ExamSession => ({
  id: 'e1',
  problemIds: ['a', 'b'],
  startedAt: 1_000_000,
  codes: {},
  ...over,
})

const prob = (id: string, samples: number, hidden: number): Problem => ({
  id,
  chapter: 2,
  title: id,
  difficulty: 'easy',
  statement: '',
  starterCode: `# ${id}`,
  sampleTests: Array.from({ length: samples }, (_, i) => ({ code: `s${i}`, expected: 'ok' })),
  hiddenTests: Array.from({ length: hidden }, (_, i) => ({ code: `h${i}`, expected: 'ok' })),
  solution: '',
})

describe('shouldAutoSubmit (submit request)', () => {
  const now = 1_000_000 + 1000
  it('is true when a submit was already requested', () => {
    expect(shouldAutoSubmit(session({ submitRequestedAt: 1_000_500 }), now)).toBe(true)
  })
  it('is false for a running exam and once submitted', () => {
    expect(shouldAutoSubmit(session(), now)).toBe(false)
    expect(shouldAutoSubmit(null, now)).toBe(false)
    expect(shouldAutoSubmit(session({ submitRequestedAt: 1, submittedAt: 2 }), now)).toBe(false)
  })
  it('is true once time is up', () => {
    expect(shouldAutoSubmit(session(), 1_000_000 + EXAM_DURATION_MS)).toBe(true)
  })
})

describe('formatting', () => {
  it('formatClock gives mm:ss, rounds up, never negative', () => {
    expect(formatClock(EXAM_DURATION_MS)).toBe('90:00')
    expect(formatClock(600_000)).toBe('10:00')
    expect(formatClock(59_001)).toBe('01:00')
    expect(formatClock(500)).toBe('00:01')
    expect(formatClock(0)).toBe('00:00')
    expect(formatClock(-5000)).toBe('00:00')
  })
  it('formatDuration', () => {
    expect(formatDuration(42_000)).toBe('42 giây')
    expect(formatDuration(5 * 60_000)).toBe('5 phút')
    expect(formatDuration(5 * 60_000 + 7_000)).toBe('5 phút 7 giây')
    expect(formatDuration(EXAM_DURATION_MS)).toBe('1 giờ 30 phút')
  })
  it('formatScore trims zeros', () => {
    expect(formatScore(8)).toBe('8')
    expect(formatScore(7.5)).toBe('7.5')
    expect(formatScore(6.666)).toBe('6.67')
    expect(formatScore(0)).toBe('0')
  })
  it('scoreLabel uses /10 for 5 questions, /(2×count) otherwise', () => {
    expect(scoreLabel(7.5, 5)).toBe('7.5/10')
    expect(scoreLabel(3, 2)).toBe('3/4')
    expect(scoreLabel(2, 1)).toBe('2/2')
  })
})

describe('timer', () => {
  it('warns at ≤ 10 minutes', () => {
    expect(timerTone(EXAM_WARN_MS + 1)).toBe('normal')
    expect(timerTone(EXAM_WARN_MS)).toBe('warning')
    expect(timerTone(0)).toBe('warning')
  })
  it('shouldAutoSubmit only for an unsubmitted expired session', () => {
    const s = session()
    expect(shouldAutoSubmit(null, Date.now())).toBe(false)
    expect(shouldAutoSubmit(s, s.startedAt + EXAM_DURATION_MS - 1)).toBe(false)
    expect(shouldAutoSubmit(s, s.startedAt + EXAM_DURATION_MS)).toBe(true)
    expect(shouldAutoSubmit({ ...s, submittedAt: 1 }, s.startedAt + EXAM_DURATION_MS * 2)).toBe(false)
  })
})

describe('totals', () => {
  it('sums results and treats missing results as 0', () => {
    const s = session({
      problemIds: ['a', 'b', 'c'],
      results: {
        a: { passed: 3, total: 3, score: 2, tests: [] },
        b: { passed: 1, total: 3, score: 0.67, tests: [] },
      },
    })
    expect(examTotals(s)).toEqual({ score: 2.67, max: 6, passed: 4, total: 6, questionCount: 3 })
  })
  it('timeTaken caps at the exam length', () => {
    const s = session()
    expect(timeTaken(s)).toBeNull()
    expect(timeTaken({ ...s, submittedAt: s.startedAt + 60_000 })).toBe(60_000)
    expect(timeTaken({ ...s, submittedAt: s.startedAt + EXAM_DURATION_MS * 3 })).toBe(EXAM_DURATION_MS)
  })
  it('examQuestionCount counts non-empty slots', () => {
    expect(examQuestionCount([])).toBe(0)
    expect(examQuestionCount([{ chapter: 2 }, { chapter: 3 }])).toBe(1)
    expect(examQuestionCount([{ chapter: 2 }, { chapter: 4 }, { chapter: 8 }])).toBe(3)
  })
  it('codeFor / isEdited fall back to starter code', () => {
    const p = prob('a', 1, 0)
    expect(codeFor(session(), p)).toBe('# a')
    expect(isEdited(session(), p)).toBe(false)
    expect(isEdited(session({ codes: { a: '# a' } }), p)).toBe(false)
    expect(isEdited(session({ codes: { a: 'x = 1' } }), p)).toBe(true)
    expect(codeFor(session({ codes: { a: 'x = 1' } }), p)).toBe('x = 1')
  })
})

describe('gradeExam', () => {
  const problems: Record<string, Problem> = { a: prob('a', 2, 4), b: prob('b', 1, 2) }
  // passes every test whose code starts with "s" when the user code is "good"
  const fakeRun: RunTests = async (code, tests, _files, onResult) =>
    tests.map(({ test, hidden }, index) => {
      const ok = code === 'good' || test.code.startsWith('s')
      const r: TestResult = { index, hidden, verdict: ok ? 'AC' : 'WA', stdout: '' }
      onResult(r)
      return r
    })

  it('runs samples + hidden per question with saved code and scores them', async () => {
    const progress: string[] = []
    const results = await gradeExam(
      session({ problemIds: ['a', 'b', 'gone'], codes: { b: 'good' } }),
      (id) => problems[id],
      fakeRun,
      (p) => progress.push(`${p.question}/${p.questionCount}:${p.testsDone}/${p.testsTotal}`),
    )
    expect(results.a).toMatchObject({ passed: 2, total: 6, score: 0.67 })
    expect(results.a.tests).toHaveLength(6)
    expect(results.a.tests.filter((t) => t.hidden)).toHaveLength(4)
    expect(results.b).toMatchObject({ passed: 3, total: 3, score: 2 })
    expect(results.gone).toEqual({ passed: 0, total: 0, score: 0, tests: [] })
    expect(progress[0]).toBe('1/3:0/6')
    expect(progress).toContain('1/3:6/6')
    expect(progress.at(-1)).toBe('2/3:3/3')
  })

  it('rejects when the runner fails', async () => {
    const failing: RunTests = async () => {
      throw new Error('Không tải được Python')
    }
    await expect(gradeExam(session(), (id) => problems[id], failing)).rejects.toThrow('Không tải được Python')
  })
})

describe('submitOnce', () => {
  beforeEach(() => _resetSubmitGuard())

  it('runs the submission exactly once for concurrent calls', async () => {
    let calls = 0
    const run = async () => {
      calls++
      await Promise.resolve()
      return session({ submittedAt: 1 })
    }
    const [x, y] = await Promise.all([submitOnce('e1', run), submitOnce('e1', run)])
    await submitOnce('e1', run) // after completion too
    expect(calls).toBe(1)
    expect(x).toBe(y)
  })

  it('forgets a failed attempt so it can be retried', async () => {
    let calls = 0
    await expect(
      submitOnce('e2', async () => {
        calls++
        throw new Error('load')
      }),
    ).rejects.toThrow('load')
    await Promise.resolve()
    expect(isSubmitting('e2')).toBe(false)
    await submitOnce('e2', async () => {
      calls++
      return session({ id: 'e2' })
    })
    expect(calls).toBe(2)
  })
})

describe('resultSplit', () => {
  const t = (hidden: boolean) => ({ hidden })
  it('uses stored hidden flags, not the current bank', () => {
    // graded with 1 sample + 2 hidden; bank now has 3 samples
    const r = resultSplit(['s1', 's2', 's3'], { total: 3, tests: [t(false), t(true), t(true)] })
    expect(r).toEqual({ samples: ['s1'], hiddenCount: 2 })
  })
  it('bank lost samples: extra stored samples become hidden rows', () => {
    const r = resultSplit(['s1'], { total: 4, tests: [t(false), t(false), t(true), t(true)] })
    expect(r).toEqual({ samples: ['s1'], hiddenCount: 3 })
  })
  it('no stored tests falls back to the bank', () => {
    expect(resultSplit(['s1', 's2'], { total: 0, tests: [] })).toEqual({ samples: ['s1', 's2'], hiddenCount: 0 })
  })
})
