import type { ReactNode } from 'react'
import type { BadgeTone } from './ui/Badge'
import { Badge } from './ui/Badge'
import type { DiffLine, HiddenRow, ResultRow, RowStatus, SampleRow } from './testRows'
import { verdictLabel } from './testRows'
import { TEST_TIME_LIMIT_MS } from '../runner/client'
import { PixelBurst } from './Celebration'
import { PixelArt, STAR_SPRITE } from './PixelArt'
import './workspace.css'

function tone(s: RowStatus): BadgeTone {
  if (s === 'AC') return 'success'
  if (s === 'TLE') return 'warning'
  if (s === 'WA' || s === 'RE') return 'danger'
  if (s === 'running') return 'info'
  return 'neutral'
}

function statusText(s: RowStatus): string {
  if (s === 'running') return 'Đang chạy…'
  if (s === 'pending') return 'Đang chờ'
  return verdictLabel(s)
}

function StatusBadge({ status }: { status: RowStatus }) {
  return (
    <Badge tone={tone(status)} className="result-badge">
      {status === 'running' && <span className="result-spinner" aria-hidden="true" />}
      {statusText(status)}
    </Badge>
  )
}

function DiffWell({ diff, side }: { diff: DiffLine[]; side: 'expected' | 'got' }) {
  return (
    <pre className="result-well">
      {diff.length === 0 ? (
        <span className="result-empty">(không có output)</span>
      ) : (
        diff.map((d, i) => {
          const text = side === 'expected' ? d.expected : d.got
          if (text === undefined) {
            return (
              <span key={i} className="diff-line diff-line--missing">
                {side === 'got' ? '(thiếu dòng này)' : '(thừa dòng này)'}
                {'\n'}
              </span>
            )
          }
          const cls = d.same ? 'diff-line' : `diff-line diff-line--${side === 'got' ? 'bad' : 'want'}`
          return (
            <span key={i} className={cls}>
              {!d.same && <span className="visually-hidden">{side === 'got' ? 'Khác: ' : 'Cần: '}</span>}
              {text === '' ? ' ' : text}
              {'\n'}
            </span>
          )
        })
      )}
    </pre>
  )
}

function Well({ children, empty }: { children?: string; empty?: string }) {
  const v = children ?? ''
  return <pre className="result-well">{v === '' ? <span className="result-empty">{empty}</span> : v}</pre>
}

function SampleDetails({ row }: { row: SampleRow }) {
  const firstDiff = row.diff?.findIndex((d) => !d.same) ?? -1
  return (
    <div className="result-detail">
      <div className="result-field">
        <span className="result-field__label">Đầu vào</span>
        {row.code.trim() !== '' && <Well>{row.code}</Well>}
        {row.stdin !== undefined && (
          <>
            <span className="result-field__sub">stdin</span>
            <Well empty="(trống)">{row.stdin}</Well>
          </>
        )}
        {row.code.trim() === '' && row.stdin === undefined && <Well empty="(chỉ chạy code của bạn)" />}
      </div>
      <div className="result-cols">
        <div className="result-field">
          <span className="result-field__label">Mong đợi</span>
          {row.diff ? <DiffWell diff={row.diff} side="expected" /> : <Well empty="(không có output)">{row.expected}</Well>}
        </div>
        {row.got !== undefined && row.status !== 'TLE' && !(row.status === 'RE' && row.got === '') && (
          <div className="result-field">
            <span className="result-field__label">Kết quả của bạn</span>
            {row.diff ? <DiffWell diff={row.diff} side="got" /> : <Well empty="(không có output)">{row.got}</Well>}
          </div>
        )}
      </div>
      {firstDiff >= 0 && <p className="result-note">Khác nhau từ dòng {firstDiff + 1}.</p>}
      {row.error && (
        <div className="result-field">
          <span className="result-field__label">Lỗi</span>
          <pre className="result-well result-well--error">{row.error}</pre>
        </div>
      )}
      {row.status === 'TLE' && (
        <p className="result-note">
          Chạy quá {TEST_TIME_LIMIT_MS / 1000} giây nên bị dừng. Kiểm tra vòng lặp vô hạn hoặc lệnh <code>input()</code>{' '}
          thừa.
        </p>
      )}
    </div>
  )
}

function SampleItem({ row }: { row: SampleRow }) {
  const done = row.status !== 'pending' && row.status !== 'running'
  const title = `Test mẫu ${row.number}${row.name ? ` · ${row.name}` : ''}`
  if (!done) {
    return (
      <li className="result-row">
        <div className="result-head">
          <span className="result-title">{title}</span>
          <StatusBadge status={row.status} />
        </div>
      </li>
    )
  }
  return (
    <li className="result-row">
      {/* key on status: a failing test opens itself, a passing one starts collapsed */}
      <details key={row.status} open={row.status !== 'AC'} className="result-disclosure">
        <summary className="result-head">
          <span className="result-title">{title}</span>
          <StatusBadge status={row.status} />
        </summary>
        <SampleDetails row={row} />
      </details>
    </li>
  )
}

/** Hidden test: number + verdict only. Nothing else about the test or its output is rendered. */
function HiddenItem({ row }: { row: HiddenRow }) {
  const s = row.status
  let text: string
  if (s === 'pending' || s === 'running') text = statusText(s)
  else if (s === 'AC') text = 'Đạt'
  else text = `Không đạt · ${verdictLabel(s)}`
  return (
    <li className="result-row">
      <div className="result-head">
        <span className="result-title">Hidden test #{row.number}</span>
        <Badge tone={tone(s)} className="result-badge">
          {s === 'running' && <span className="result-spinner" aria-hidden="true" />}
          {text}
        </Badge>
      </div>
    </li>
  )
}

export type ResultsSummary = { passed: number; done: number; total: number; allPassed: boolean }

type Props = {
  kind: 'run' | 'submit' | null
  rows: ResultRow[]
  running: boolean
  summary: ResultsSummary | null
  error?: string | null
  /** Shown when nothing has been run yet. */
  emptyHint: ReactNode
  /** Call-to-action shown under the verdict once a run has finished (e.g. open the detailed solution). */
  cta?: ReactNode
  /** Change this number to play the "all tests passed" burst once. */
  celebrateKey?: number
}

/** One square per test, coloured by status. Decorative: the headline carries the numbers. */
function TestStrip({ rows }: { rows: ResultRow[] }) {
  return (
    <span className="test-strip" aria-hidden="true">
      {rows.map((r) => (
        <span key={r.key} className={`test-strip__px test-strip__px--${r.status}`} />
      ))}
    </span>
  )
}

export function TestResults({ kind, rows, running, summary, error, emptyHint, cta, celebrateKey }: Props) {
  let headline: ReactNode = null
  if (summary && kind) {
    const what = kind === 'run' ? 'test mẫu' : 'test'
    if (running) {
      headline = (
        <span className="results__status" role="status">
          Đang chạy {what}: {summary.done}/{summary.total}
        </span>
      )
    } else if (!error) {
      headline = (
        <span
          className={`results__status ${summary.allPassed ? 'results__status--ok' : 'results__status--bad'}`}
          role="status"
        >
          {summary.allPassed
            ? kind === 'submit'
              ? `Chấp nhận — qua ${summary.passed}/${summary.total} test`
              : `Qua cả ${summary.total} test mẫu`
            : `Qua ${summary.passed}/${summary.total} ${what}`}
        </span>
      )
    }
  }

  return (
    <section className="results" aria-label="Kết quả chạy test">
      <header className="panel-bar">
        <h2 className="panel-bar__title">Kết quả</h2>
        {kind && (
          <span className="panel-bar__meta">{kind === 'run' ? 'Chạy thử · test mẫu' : 'Nộp bài · mẫu + ẩn'}</span>
        )}
        {headline}
        {kind && rows.length > 0 && <TestStrip rows={rows} />}
      </header>
      <div className="results__body">
        {celebrateKey ? <PixelBurst key={celebrateKey} /> : null}
        {kind === 'submit' && !running && !error && summary?.allPassed && (
          <div className="results__win" role="presentation">
            <PixelArt sprite={STAR_SPRITE} palette={{ '#': 'var(--color-mark)' }} px={4} className="results__win-star" />
            <div>
              <p className="results__win-title">Chấp nhận! Qua hết {summary.total} test.</p>
              {celebrateKey !== undefined && <p className="results__win-sub">Bài này đã được tính là đã giải.</p>}
            </div>
          </div>
        )}
        {cta && !running && kind && <div className="results__cta">{cta}</div>}
        {error && (
          <div className="results__error" role="alert">
            {error}
          </div>
        )}
        {!kind && !error && <div className="results__empty">{emptyHint}</div>}
        {kind && rows.length > 0 && (
          <ol className="result-list">
            {rows.map((r) => (r.kind === 'sample' ? <SampleItem key={r.key} row={r} /> : <HiddenItem key={r.key} row={r} />))}
          </ol>
        )}
      </div>
    </section>
  )
}
