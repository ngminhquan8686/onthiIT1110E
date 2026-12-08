import { beforeEach, describe, expect, it } from 'vitest'
import { readJSON, writeJSON, PREFIX } from './storage'
import { getDraft, saveDraft, markSolved, isSolved, solvedCount, getLastOpened, setLastOpened } from './progress'

function installMock() {
  const m = new Map<string, string>()
  ;(globalThis as any).localStorage = {
    getItem: (k: string) => (m.has(k) ? m.get(k)! : null),
    setItem: (k: string, v: string) => void m.set(k, String(v)),
    removeItem: (k: string) => void m.delete(k),
    clear: () => m.clear(),
  }
  return m
}

const isNum = (v: unknown): v is number => typeof v === 'number'

describe('storage', () => {
  let m: Map<string, string>
  beforeEach(() => { m = installMock() })

  it('round-trips with prefix', () => {
    writeJSON('x', 5)
    expect(m.get(PREFIX + 'x')).toBe('5')
    expect(readJSON('x', 0, isNum)).toBe(5)
  })
  it('corrupt JSON returns fallback', () => {
    m.set(PREFIX + 'x', '{oops')
    expect(readJSON('x', 7, isNum)).toBe(7)
  })
  it('wrong schema returns fallback', () => {
    m.set(PREFIX + 'x', '"str"')
    expect(readJSON('x', 7, isNum)).toBe(7)
  })
  it('missing localStorage is safe', () => {
    delete (globalThis as any).localStorage
    expect(readJSON('x', 3, isNum)).toBe(3)
    expect(() => writeJSON('x', 1)).not.toThrow()
  })
})

describe('progress', () => {
  beforeEach(() => { installMock() })

  it('drafts', () => {
    expect(getDraft('a')).toBeNull()
    saveDraft('a', 'print(1)')
    expect(getDraft('a')).toBe('print(1)')
  })
  it('markSolved / isSolved', () => {
    expect(isSolved('ch2-01')).toBe(false)
    markSolved('ch2-01')
    markSolved('ch2-01')
    expect(isSolved('ch2-01')).toBe(true)
  })
  it('solvedCount per chapter', async () => {
    const { problemsByChapter } = await import('../problems')
    const ps = problemsByChapter(2)
    expect(solvedCount(2)).toBe(0)
    markSolved(ps[0].id)
    expect(solvedCount(2)).toBe(1)
    expect(solvedCount(3)).toBe(0)
  })
  it('lastOpened', () => {
    expect(getLastOpened()).toBeNull()
    setLastOpened('z')
    expect(getLastOpened()).toBe('z')
  })
})
