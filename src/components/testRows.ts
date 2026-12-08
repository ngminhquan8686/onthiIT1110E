import type { TestCase, TestResult, Verdict } from '../problems/types'
import { normalizeOutput } from '../runner/compare'

/**
 * Pure mapping from runner results to what the results panel may render.
 * HARD RULE: a hidden row carries only its number and status — never the test's
 * code / stdin / expected, nor the program's stdout / error (they can embed test values).
 */

export type RowStatus = 'pending' | 'running' | Verdict

export interface DiffLine {
  expected?: string
  got?: string
  same: boolean
}

export interface SampleRow {
  kind: 'sample'
  key: string
  number: number
  name?: string
  status: RowStatus
  code: string
  stdin?: string
  expected: string
  got?: string
  error?: string
  diff?: DiffLine[]
}

export interface HiddenRow {
  kind: 'hidden'
  key: string
  number: number
  status: RowStatus
}

export type ResultRow = SampleRow | HiddenRow

const LABELS: Record<Verdict, string> = {
  AC: 'Đạt',
  WA: 'Sai kết quả',
  RE: 'Lỗi chạy',
  TLE: 'Quá thời gian',
}

export function verdictLabel(v: Verdict): string {
  return LABELS[v]
}

function lines(s: string): string[] {
  const n = normalizeOutput(s)
  return n === '' ? [] : n.split('\n')
}

/** Line-by-line comparison after the same normalisation the grader uses. */
export function diffLines(expected: string, got: string): DiffLine[] {
  const e = lines(expected)
  const g = lines(got)
  const out: DiffLine[] = []
  for (let i = 0; i < Math.max(e.length, g.length); i++) {
    out.push({ expected: e[i], got: g[i], same: e[i] !== undefined && e[i] === g[i] })
  }
  return out
}

/**
 * @param samples   the sample tests (shown in full)
 * @param hiddenCount how many hidden tests were part of this run (0 for Run)
 * @param results   results received so far; result.index is the position in [samples..., hidden...]
 * @param running   whether the run is still in progress
 */
export function buildRows(
  samples: TestCase[],
  hiddenCount: number,
  results: TestResult[],
  running: boolean,
): ResultRow[] {
  const byIndex = new Map(results.map((r) => [r.index, r]))
  const total = samples.length + hiddenCount
  let firstOpen = -1
  if (running) {
    for (let i = 0; i < total; i++) {
      if (!byIndex.has(i)) {
        firstOpen = i
        break
      }
    }
  }
  const rows: ResultRow[] = []
  for (let i = 0; i < total; i++) {
    const r = byIndex.get(i)
    const status: RowStatus = r ? r.verdict : i === firstOpen ? 'running' : 'pending'
    const isHidden = i >= samples.length || r?.hidden === true
    if (isHidden) {
      const number = i >= samples.length ? i - samples.length + 1 : i + 1
      rows.push({ kind: 'hidden', key: `h${number}`, number, status })
      continue
    }
    const t = samples[i]
    const row: SampleRow = { kind: 'sample', key: `s${i + 1}`, number: i + 1, status, code: t.code, expected: t.expected }
    if (t.name) row.name = t.name
    if (t.stdin !== undefined) row.stdin = t.stdin
    if (r) {
      row.got = r.stdout
      if (r.error) row.error = r.error
      if (r.verdict === 'WA') row.diff = diffLines(t.expected, r.stdout)
    }
    rows.push(row)
  }
  return rows
}

export function summarize(results: TestResult[], total: number) {
  const passed = results.filter((r) => r.verdict === 'AC').length
  return { passed, done: results.length, total, allPassed: total > 0 && passed === total }
}
