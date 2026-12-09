import { beforeEach, describe, expect, it } from 'vitest'
import type { ChapterId, Difficulty, Problem } from '../problems/types'
import { buildExam, scoreQuestion, EXAM_SLOTS, EXAM_DURATION_MS } from './buildExam'
import { startExam, getActiveExam, saveExamCode, remainingMs, isExpired, finishExam, getHistory, requestSubmit, cancelSubmitRequest, STORED_OUTPUT_MAX } from './session'

function installMock() {
  const m = new Map<string, string>()
  ;(globalThis as any).localStorage = {
    getItem: (k: string) => (m.has(k) ? m.get(k)! : null),
    setItem: (k: string, v: string) => void m.set(k, String(v)),
    removeItem: (k: string) => void m.delete(k),
  }
}

const mk = (chapter: ChapterId, difficulty: Difficulty, n: number): Problem => ({
  id: `c${chapter}-${difficulty}-${n}`, chapter, title: 't', difficulty, statement: '', starterCode: '',
  sampleTests: [], hiddenTests: [], solution: '',
})
const chapters: ChapterId[] = [2, 3, 4, 5, 67, 8]
const pool: Problem[] = chapters.flatMap((c) =>
  (['easy', 'medium', 'hard'] as Difficulty[]).flatMap((d) => [mk(c, d, 1), mk(c, d, 2)]))
const byId = (id: string) => pool.find((p) => p.id === id)!

describe('buildExam', () => {
  it('returns 5 ids, one per slot, with target difficulty', () => {
    const ids = buildExam(pool, new Set(), () => 0)
    expect(ids).toHaveLength(5)
    const diffs = ['easy', 'easy', 'medium', 'medium', 'hard']
    ids.forEach((id, i) => {
      expect(EXAM_SLOTS[i]).toContain(byId(id).chapter)
      expect(byId(id).difficulty).toBe(diffs[i])
    })
    expect(new Set(ids).size).toBe(5)
  })
  it('prefers unseen problems', () => {
    const seen = new Set(pool.filter((p) => p.id.endsWith('-1')).map((p) => p.id))
    for (const r of [0, 0.5, 0.99]) {
      buildExam(pool, seen, () => r).forEach((id) => expect(seen.has(id)).toBe(false))
    }
  })
  it('still returns problems when all are seen', () => {
    const ids = buildExam(pool, new Set(pool.map((p) => p.id)), () => 0.3)
    expect(ids).toHaveLength(5)
  })
  it('falls back to any difficulty when target missing', () => {
    const p = pool.filter((x) => !(x.chapter === 8 && x.difficulty === 'hard'))
    const ids = buildExam(p, new Set(), () => 0)
    expect(byId(ids[4]).chapter).toBe(8)
  })
  it('skips slots with no problems', () => {
    const p = pool.filter((x) => x.chapter !== 4)
    expect(buildExam(p, new Set(), () => 0)).toHaveLength(4)
  })
})

describe('scoreQuestion', () => {
  it('rounds to 2 digits', () => {
    expect(scoreQuestion(7, 10)).toBe(1.4)
    expect(scoreQuestion(0, 8)).toBe(0)
    expect(scoreQuestion(1, 3)).toBe(0.67)
    expect(scoreQuestion(3, 3)).toBe(2)
  })
  it('total 0 gives 0', () => expect(scoreQuestion(0, 0)).toBe(0))
})

describe('session', () => {
  beforeEach(installMock)

  it('remainingMs / isExpired', () => {
    const s = { id: 'a', problemIds: [], startedAt: 1000, codes: {} }
    expect(remainingMs(s, 1000)).toBe(EXAM_DURATION_MS)
    expect(remainingMs(s, 1000 + EXAM_DURATION_MS + 5000)).toBe(0)
    expect(isExpired(s, 1000 + EXAM_DURATION_MS - 1)).toBe(false)
    expect(isExpired(s, 1000 + EXAM_DURATION_MS)).toBe(true)
  })
  it('start, save code, finish', () => {
    expect(getActiveExam()).toBeNull()
    const s = startExam()
    expect(getActiveExam()?.id).toBe(s.id)
    saveExamCode('p1', 'x=1')
    expect(getActiveExam()?.codes.p1).toBe('x=1')
    finishExam(getActiveExam()!, { p1: { passed: 1, total: 2, score: 1, tests: [] } })
    expect(getActiveExam()).toBeNull()
    const h = getHistory()
    expect(h[0].id).toBe(s.id)
    expect(h[0].submittedAt).toBeTypeOf('number')
  })
  it('history is newest first; corrupt active returns null', () => {
    const a = startExam(); finishExam(a, {})
    const b = { ...startExam(), id: 'second' }; finishExam(b, {})
    expect(getHistory().map((x) => x.id)[0]).toBe('second')
    ;(globalThis as any).localStorage.setItem('it1110e:v1:exam:active', '{bad')
    expect(getActiveExam()).toBeNull()
  })

  it('remainingMs never exceeds the exam duration (clock skew / future startedAt)', () => {
    const s = { id: 'a', problemIds: [], startedAt: 10_000, codes: {} }
    expect(remainingMs(s, 0)).toBe(EXAM_DURATION_MS)
  })
  it('rejects an active session whose results are malformed', () => {
    const base = { id: 'x', problemIds: ['p1'], startedAt: 1, codes: {} }
    const set = (v: unknown) => (globalThis as any).localStorage.setItem('it1110e:v1:exam:active', JSON.stringify(v))
    set({ ...base, results: { p1: { passed: 1, total: 2, score: 1, tests: [] } } })
    expect(getActiveExam()?.id).toBe('x')
    set({ ...base, results: { p1: { passed: '1', total: 2, score: 1, tests: [] } } })
    expect(getActiveExam()).toBeNull()
    set({ ...base, results: { p1: { passed: 1, total: 2, score: 1 } } })
    expect(getActiveExam()).toBeNull()
    set({ ...base, results: { p1: 'oops' } })
    expect(getActiveExam()).toBeNull()
    set({ ...base, results: { p1: { passed: 1, total: 2, score: 1, tests: [{ index: 0, hidden: 'no', verdict: 'AC', stdout: '' }] } } })
    expect(getActiveExam()).toBeNull()
  })
  it('finishExam keeps the active exam and throws when the history write fails', () => {
    const s = startExam()
    const ls = (globalThis as any).localStorage
    const realSet = ls.setItem
    ls.setItem = (k: string, v: string) => {
      if (k.endsWith('exam:history')) throw new Error('QuotaExceededError')
      realSet(k, v)
    }
    expect(() => finishExam(getActiveExam()!, {})).toThrow(/bộ nhớ/)
    expect(getActiveExam()?.id).toBe(s.id)
    expect(getHistory()).toEqual([])
    ls.setItem = realSet
    finishExam(getActiveExam()!, {})
    expect(getActiveExam()).toBeNull()
    expect(getHistory()).toHaveLength(1)
  })
  it('stores no output for hidden or passed tests and caps the rest', () => {
    startExam()
    const big = 'x'.repeat(STORED_OUTPUT_MAX + 500)
    finishExam(getActiveExam()!, {
      p1: {
        passed: 1, total: 4, score: 0.5,
        tests: [
          { index: 0, hidden: false, verdict: 'AC', stdout: 'ok\n' },
          { index: 1, hidden: false, verdict: 'WA', stdout: big },
          { index: 2, hidden: false, verdict: 'RE', stdout: 'a', error: big },
          { index: 3, hidden: true, verdict: 'WA', stdout: 'secret', error: 'secret' },
        ],
      },
    })
    const t = getHistory()[0].results!.p1.tests
    expect(t[0]).toEqual({ index: 0, hidden: false, verdict: 'AC', stdout: '' })
    expect(t[1].stdout.length).toBe(STORED_OUTPUT_MAX + '…(đã cắt bớt)'.length)
    expect(t[1].stdout.endsWith('…(đã cắt bớt)')).toBe(true)
    expect(t[2].error!.endsWith('…(đã cắt bớt)')).toBe(true)
    expect(t[2].stdout).toBe('a')
    expect(t[3]).toEqual({ index: 3, hidden: true, verdict: 'WA', stdout: '' })
  })
  it('persists the submit request and clears it on cancel', () => {
    startExam()
    requestSubmit()
    expect(getActiveExam()?.submitRequestedAt).toBeTypeOf('number')
    cancelSubmitRequest()
    expect(getActiveExam()?.submitRequestedAt).toBeUndefined()
    requestSubmit()
    const done = finishExam(getActiveExam()!, {})
    expect(done.submitRequestedAt).toBeUndefined()
  })
  it('history keeps valid entries when one entry is corrupt', () => {
    const good = { id: 'g', problemIds: [], startedAt: 1, codes: {}, submittedAt: 2, results: {} }
    const bad = { id: 'b', problemIds: 'nope', startedAt: 1, codes: {} }
    ;(globalThis as any).localStorage.setItem('it1110e:v1:exam:history', JSON.stringify([bad, good, 42]))
    expect(getHistory().map((h) => h.id)).toEqual(['g'])
    ;(globalThis as any).localStorage.setItem('it1110e:v1:exam:history', '{"not":"array"}')
    expect(getHistory()).toEqual([])
  })
})
