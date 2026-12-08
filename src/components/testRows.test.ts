import { describe, expect, it } from 'vitest'
import type { TestCase, TestResult } from '../problems/types'
import { buildRows, diffLines, summarize, verdictLabel } from './testRows'

const samples: TestCase[] = [
  { code: 'print(f(1))', expected: '2' },
  { name: 'stdin case', code: '', stdin: '3\n4\n', expected: '7\n1.5' },
]
const hidden: TestCase[] = [
  { code: 'print(f(SECRET_ARG_123))', stdin: 'SECRET_STDIN_456', expected: 'SECRET_EXPECTED_789' },
  { code: 'print(f(SECRET_ARG_ABC))', expected: 'SECRET_EXPECTED_DEF' },
  { code: 'print(f(SECRET_ARG_XYZ))', expected: 'SECRET_EXPECTED_UVW' },
]

describe('buildRows', () => {
  it('before any run: sample rows pending, hidden rows only when requested', () => {
    const rows = buildRows(samples, 0, [], false)
    expect(rows).toHaveLength(2)
    expect(rows.every((r) => r.status === 'pending')).toBe(true)
  })

  it('marks the first unfinished test as running while a run is in progress', () => {
    const results: TestResult[] = [{ index: 0, hidden: false, verdict: 'AC', stdout: '2\n' }]
    const rows = buildRows(samples, 3, results, true)
    expect(rows.map((r) => r.status)).toEqual(['AC', 'running', 'pending', 'pending', 'pending'])
  })

  it('sample rows carry input, expected, got and error', () => {
    const results: TestResult[] = [
      { index: 0, hidden: false, verdict: 'WA', stdout: '3\n' },
      { index: 1, hidden: false, verdict: 'RE', stdout: '', error: 'Traceback...\nValueError: bad' },
    ]
    const [a, b] = buildRows(samples, 0, results, false)
    expect(a).toMatchObject({ kind: 'sample', number: 1, code: 'print(f(1))', expected: '2', got: '3\n', status: 'WA' })
    expect(a.kind === 'sample' && a.diff).toEqual([{ expected: '2', got: '3', same: false }])
    expect(b).toMatchObject({ kind: 'sample', number: 2, name: 'stdin case', stdin: '3\n4\n', error: 'Traceback...\nValueError: bad' })
  })

  it('hidden rows never carry code, stdin, expected, stdout or error', () => {
    const results: TestResult[] = [
      { index: 0, hidden: false, verdict: 'AC', stdout: '2' },
      { index: 1, hidden: false, verdict: 'AC', stdout: '7\n1.5' },
      { index: 2, hidden: true, verdict: 'WA', stdout: 'SECRET_EXPECTED_789_wrong' },
      { index: 3, hidden: true, verdict: 'RE', stdout: 'partial SECRET', error: 'NameError: SECRET_ARG_ABC' },
      { index: 4, hidden: true, verdict: 'TLE', stdout: '' },
    ]
    const rows = buildRows(samples, hidden.length, results, false)
    const hiddenRows = rows.filter((r) => r.kind === 'hidden')
    expect(hiddenRows).toEqual([
      { kind: 'hidden', key: 'h1', number: 1, status: 'WA' },
      { kind: 'hidden', key: 'h2', number: 2, status: 'RE' },
      { kind: 'hidden', key: 'h3', number: 3, status: 'TLE' },
    ])
    const json = JSON.stringify(hiddenRows)
    expect(json).not.toMatch(/SECRET|NameError|partial/)
  })

  it('a result flagged hidden never leaks even if it sits at a sample index', () => {
    const results: TestResult[] = [{ index: 0, hidden: true, verdict: 'RE', stdout: 'SECRET', error: 'SECRET' }]
    const rows = buildRows(samples, 0, results, false)
    expect(JSON.stringify(rows[0])).not.toContain('SECRET')
    expect(rows[0]).toEqual({ kind: 'hidden', key: 'h1', number: 1, status: 'RE' })
  })
})

describe('diffLines', () => {
  it('aligns lines after normalisation and flags mismatches', () => {
    expect(diffLines('7\n2.33\n', '7  \n2.3')).toEqual([
      { expected: '7', got: '7', same: true },
      { expected: '2.33', got: '2.3', same: false },
    ])
  })
  it('reports missing and extra lines', () => {
    expect(diffLines('a\nb', 'a')).toEqual([
      { expected: 'a', got: 'a', same: true },
      { expected: 'b', got: undefined, same: false },
    ])
    expect(diffLines('a', 'a\nz')).toEqual([
      { expected: 'a', got: 'a', same: true },
      { expected: undefined, got: 'z', same: false },
    ])
  })
  it('empty output is zero lines', () => {
    expect(diffLines('', '')).toEqual([])
  })
})

describe('summarize / verdictLabel', () => {
  it('counts passed tests', () => {
    const results: TestResult[] = [
      { index: 0, hidden: false, verdict: 'AC', stdout: '' },
      { index: 1, hidden: true, verdict: 'TLE', stdout: '' },
    ]
    expect(summarize(results, 3)).toEqual({ passed: 1, done: 2, total: 3, allPassed: false })
    expect(summarize([results[0]], 1).allPassed).toBe(true)
    expect(summarize([], 0).allPassed).toBe(false)
  })
  it('has Vietnamese labels', () => {
    expect(verdictLabel('AC')).toBe('Đạt')
    expect(verdictLabel('WA')).toBe('Sai kết quả')
    expect(verdictLabel('RE')).toBe('Lỗi chạy')
    expect(verdictLabel('TLE')).toBe('Quá thời gian')
  })
})
