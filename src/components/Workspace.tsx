import { useEffect, useId, useRef, useState, useSyncExternalStore, type KeyboardEvent, type ReactNode, type Ref } from 'react'
import { Link } from 'react-router-dom'
import type { Difficulty, Problem, TestResult } from '../problems/types'
import { getChapter } from '../problems/chapters'
import { getRunner, LOAD_ERROR_MESSAGE } from '../runner/client'
import { isSolved, markSolved, useProgress } from '../store/progress'
import { markSubmitted, useHasSubmitted } from '../store/submitted'
import { Badge } from './ui/Badge'
import { Button } from './ui/Button'
import { ConfirmDialog } from './ui/ConfirmDialog'
import { SplitPane } from './SplitPane'
import { CodeEditor } from './CodeEditor'
import { ProblemStatement } from './ProblemStatement'
import { TestResults } from './TestResults'
import { buildRows, summarize } from './testRows'
import { SolutionView } from './SolutionView'
import { ChapterGlyph, LOCK_SPRITE, PixelArt } from './PixelArt'
import '../pages/pages.css'
import './workspace.css'

export type WorkspaceMode = 'practice' | 'exam'

export type WorkspaceProps = {
  problem: Problem
  /** The parent owns the code (practice: Solve page with drafts; exam: the exam session). */
  code: string
  onCodeChange: (code: string) => void
  /** exam: hides Submit, Solution and Hint; never touches drafts / solved state. */
  mode: WorkspaceMode
  /** Called after a Submit finishes (practice only — exam has no Submit). */
  onSubmitResult?: (results: TestResult[], allPassed: boolean) => void
}

const DIFF_LABEL: Record<Difficulty, string> = { easy: 'Dễ', medium: 'Trung bình', hard: 'Khó' }
const DIFF_TONE = { easy: 'success', medium: 'warning', hard: 'danger' } as const

const MOD = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/i.test(navigator.platform) ? '⌘' : 'Ctrl'

type Tab = 'statement' | 'hint' | 'solution'
type RunState = {
  kind: 'run' | 'submit'
  hiddenCount: number
  results: TestResult[]
  running: boolean
  error: string | null
}

const runner = getRunner()
const subscribeStatus = (cb: () => void) => runner.onStatus(cb)
const getStatus = () => runner.status

/** LeetCode-style workspace: statement left, editor + test results right. */
export function Workspace(props: WorkspaceProps) {
  // Remount per problem so tabs, results and in-flight runs never bleed between problems.
  return <WorkspaceInner key={props.problem.id} {...props} />
}

function WorkspaceInner({ problem, code, onCodeChange, mode, onSubmitResult }: WorkspaceProps) {
  const practice = mode === 'practice'
  const status = useSyncExternalStore(subscribeStatus, getStatus, getStatus)
  const { solved } = useProgress()
  const [tab, setTab] = useState<Tab>('statement')
  const [solutionShown, setSolutionShown] = useState(false)
  const [confirm, setConfirm] = useState<null | 'reset' | 'solution'>(null)
  const [run, setRun] = useState<RunState | null>(null)
  const [celebrateKey, setCelebrateKey] = useState(0)
  const submitted = useHasSubmitted(problem.id)
  const tabsRef = useRef<HTMLDivElement>(null)
  const tokenRef = useRef(0)
  const codeRef = useRef(code)
  codeRef.current = code

  useEffect(() => {
    runner.preload().catch(() => {})
    return () => {
      tokenRef.current++ // drop results of a run that outlives this problem
    }
  }, [])

  const running = run?.running === true
  const loading = status === 'loading' && !running
  const canRun = !running && status !== 'loading'

  async function execute(kind: 'run' | 'submit') {
    if (!canRun) return
    if (kind === 'submit' && !practice) return
    const hidden = kind === 'submit' ? problem.hiddenTests : []
    const tests = [
      ...problem.sampleTests.map((test) => ({ test, hidden: false })),
      ...hidden.map((test) => ({ test, hidden: true })),
    ]
    const token = ++tokenRef.current
    const live = () => token === tokenRef.current
    setRun({ kind, hiddenCount: hidden.length, results: [], running: true, error: null })
    try {
      const results = await runner.runTests(codeRef.current, tests, problem.files, (r) => {
        if (live()) setRun((prev) => (prev ? { ...prev, results: [...prev.results, r] } : prev))
      })
      // Progress is persisted even if the student has already left this problem.
      const allPassed = kind === 'submit' && summarize(results, tests.length).allPassed
      if (practice && allPassed) markSolved(problem.id)
      // Any finished submit (pass or fail) unlocks the detailed solution for this problem.
      if (practice && kind === 'submit') markSubmitted(problem.id)
      if (!live()) return
      setRun((prev) => (prev ? { ...prev, results, running: false } : prev))
      if (kind === 'submit') {
        // Unlock for this view even if persisting the submit failed (e.g. storage full).
        if (practice) setSolutionShown(true)
        if (practice && allPassed) {
          setTab('solution')
          setCelebrateKey((k) => k + 1)
        }
        onSubmitResult?.(results, allPassed)
      }
    } catch (e) {
      if (!live()) return
      const msg = e instanceof Error && e.message ? e.message : LOAD_ERROR_MESSAGE
      setRun((prev) => (prev ? { ...prev, running: false, error: msg } : prev))
    }
  }

  const doRun = () => void execute('run')
  const doSubmit = practice ? () => void execute('submit') : undefined

  // Shortcuts when focus is elsewhere in the workspace (the editor handles its own and
  // calls preventDefault, so those events are skipped here).
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.defaultPrevented || confirm || e.key !== 'Enter' || !(e.ctrlKey || e.metaKey)) return
    e.preventDefault()
    if (e.shiftKey) doSubmit?.()
    else doRun()
  }

  const total = run ? problem.sampleTests.length + run.hiddenCount : 0
  const rows = run ? buildRows(problem.sampleTests, run.hiddenCount, run.results, run.running) : []
  const summary = run ? summarize(run.results, total) : null
  const loadError = run?.error ?? (status === 'error' ? LOAD_ERROR_MESSAGE : null)

  const revealSolution = () => {
    if (isSolved(problem.id)) setSolutionShown(true)
    else setConfirm('solution')
  }

  const isDone = practice && solved.includes(problem.id)
  const chapter = getChapter(problem.chapter)
  const unlocked = practice && (submitted || solutionShown || isDone)

  const openSolution = () => {
    setTab('solution')
    // On narrow screens the statement panel sits above the editor: bring the tab into view.
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    tabsRef.current?.scrollIntoView({ block: 'nearest', behavior: reduce ? 'auto' : 'smooth' })
    tabsRef.current?.querySelector<HTMLButtonElement>('[aria-selected="true"]')?.focus({ preventScroll: true })
  }

  const tabs: { id: Tab; label: ReactNode }[] = practice
    ? [
        { id: 'statement', label: 'Đề bài' },
        { id: 'hint', label: 'Gợi ý' },
        {
          id: 'solution',
          label: (
            <>
              {!unlocked && (
                <PixelArt sprite={LOCK_SPRITE} palette={{ '#': 'currentColor', o: 'currentColor' }} px={2} className="ws-tab__lock" />
              )}
              Lời giải chi tiết
              {!unlocked && <span className="visually-hidden"> (chưa mở)</span>}
            </>
          ),
        },
      ]
    : []

  const left = (
    <section className="ws-panel ws-left" aria-label="Đề bài">
      <header className="ws-problem-head">
        {practice && (
          <div className="breadcrumb ws-breadcrumb">
            <span className={`ws-chip ch-tone ch-tone--${problem.chapter}`} aria-hidden="true">
              <ChapterGlyph id={problem.chapter} px={1.6} />
            </span>
            <Link to={`/chuong/${problem.chapter}`}>
              {chapter.short} · {chapter.title}
            </Link>
          </div>
        )}
        <h1 className="ws-title" lang="en">
          {problem.title}
        </h1>
        <div className="ws-badges">
          <Badge tone={DIFF_TONE[problem.difficulty]}>{DIFF_LABEL[problem.difficulty]}</Badge>
          {practice && (isDone ? <Badge tone="success">Đã giải</Badge> : <Badge>Chưa giải</Badge>)}
        </div>
      </header>
      {practice ? (
        <Tabs tabs={tabs} value={tab} onChange={setTab} listRef={tabsRef}>
          {tab === 'statement' && <ProblemStatement markdown={problem.statement} />}
          {tab === 'hint' &&
            (problem.hint ? (
              <div className="ws-tabtext">
                <p lang="en">{problem.hint}</p>
              </div>
            ) : (
              <p className="ws-tabtext empty">Bài này chưa có gợi ý.</p>
            ))}
          {tab === 'solution' &&
            (unlocked ? (
              <SolutionView
                problem={problem}
                lead={
                  isDone ? (
                    <p className="solution-lead solution-lead--ok">
                      Bạn đã giải được bài này. Đối chiếu cách làm của bạn với lời giải dưới đây.
                    </p>
                  ) : submitted ? (
                    <p className="solution-lead">
                      Bạn đã nộp bài này. Đọc lời giải, rồi thử sửa code và nộp lại cho tới khi qua hết test.
                    </p>
                  ) : null
                }
              />
            ) : (
              <div className="ws-tabtext ws-solution-locked">
                <PixelArt
                  sprite={LOCK_SPRITE}
                  palette={{ '#': 'var(--color-border-strong)', o: 'var(--color-mark)' }}
                  px={6}
                  className="ws-lock-art"
                />
                <h2 className="ws-locked-title">Tự làm trước đã</h2>
                <p>
                  Lời giải chi tiết (ý tưởng, từng bước, lỗi hay gặp, độ phức tạp) tự mở sau <strong>lần nộp bài đầu tiên</strong>{' '}
                  của bạn — đúng hay sai đều được.
                </p>
                <Button variant="ghost" onClick={revealSolution}>
                  Xem lời giải
                </Button>
              </div>
            ))}
        </Tabs>
      ) : (
        <div className="ws-scroll">
          <ProblemStatement markdown={problem.statement} />
        </div>
      )}
    </section>
  )

  const editor = (
    <section className="ws-panel ws-editor" aria-label="Code">
      <header className="panel-bar">
        <h2 className="panel-bar__title">Python 3</h2>
        <Button variant="ghost" size="sm" onClick={() => setConfirm('reset')} disabled={running}>
          Đặt lại code
        </Button>
        <div className="panel-bar__actions">
          {loading && (
            <span className="ws-loading" role="status">
              <span className="result-spinner" aria-hidden="true" />
              Đang tải Python…
            </span>
          )}
          <Button
            size="sm"
            onClick={doRun}
            disabled={!canRun}
            loading={running && run?.kind === 'run'}
            aria-keyshortcuts="Control+Enter Meta+Enter"
            title={`Chạy test mẫu (${MOD}+Enter)`}
          >
            Chạy thử
          </Button>
          {practice && (
            <Button
              size="sm"
              variant="primary"
              onClick={doSubmit}
              disabled={!canRun}
              loading={running && run?.kind === 'submit'}
              aria-keyshortcuts="Control+Shift+Enter Meta+Shift+Enter"
              title={`Chạy test mẫu và test ẩn (${MOD}+Shift+Enter)`}
            >
              Nộp bài
            </Button>
          )}
        </div>
      </header>
      <div className="ws-editor__body">
        <CodeEditor value={code} onChange={onCodeChange} onRun={doRun} onSubmit={doSubmit} />
      </div>
    </section>
  )

  const emptyHint: ReactNode = (
    <>
      <p>
        <strong>Chạy thử</strong> (<kbd>{MOD}</kbd>+<kbd>Enter</kbd>) chạy các test mẫu và cho xem đầu vào, kết quả mong
        đợi, kết quả của bạn.
      </p>
      {practice && (
        <p>
          <strong>Nộp bài</strong> (<kbd>{MOD}</kbd>+<kbd>Shift</kbd>+<kbd>Enter</kbd>) chạy thêm các test ẩn; qua hết
          là bài được tính đã giải.
        </p>
      )}
      <p className="results__tip">
        Trong trình soạn thảo, <kbd>Tab</kbd> dùng để thụt lề; nhấn <kbd>Esc</kbd> rồi <kbd>Tab</kbd> để rời khỏi đó.
      </p>
    </>
  )

  const showCta = practice && run?.kind === 'submit' && !run.running && !run.error
  const results = (
    <TestResults
      kind={run?.kind ?? null}
      rows={rows}
      running={running}
      summary={summary}
      error={loadError}
      emptyHint={emptyHint}
      celebrateKey={celebrateKey}
      cta={
        showCta ? (
          <button type="button" className="results-cta" onClick={openSolution}>
            <span>
              <strong>Xem lời giải chi tiết</strong>
              <span className="results-cta__sub">
                {summary?.allPassed ? 'So cách làm của bạn với lời giải mẫu' : 'Ý tưởng, từng bước và những lỗi hay gặp'}
              </span>
            </span>
            <span aria-hidden="true" className="results-cta__arrow">
              →
            </span>
          </button>
        ) : undefined
      }
    />
  )

  return (
    <div className={`workspace workspace--${mode}`} onKeyDown={onKeyDown}>
      <SplitPane direction="horizontal" storageKey="workspace" defaultRatio={0.42} label="Đổi độ rộng phần đề bài">
        {left}
        <SplitPane direction="vertical" storageKey="workspace-right" defaultRatio={0.62} label="Đổi chiều cao trình soạn thảo">
          {editor}
          <div className="ws-panel ws-results">{results}</div>
        </SplitPane>
      </SplitPane>

      <ConfirmDialog
        open={confirm === 'reset'}
        title="Đặt lại code?"
        confirmLabel="Đặt lại"
        confirmVariant="danger"
        onCancel={() => setConfirm(null)}
        onConfirm={() => {
          setConfirm(null)
          onCodeChange(problem.starterCode)
        }}
      >
        Code hiện tại sẽ bị thay bằng khung code ban đầu của bài. Không hoàn tác được.
      </ConfirmDialog>
      {practice && (
        <ConfirmDialog
          open={confirm === 'solution'}
          title="Xem lời giải?"
          confirmLabel="Xem lời giải"
          onCancel={() => setConfirm(null)}
          onConfirm={() => {
            setConfirm(null)
            setSolutionShown(true)
          }}
        >
          Bạn chưa giải được bài này. Xem lời giải bây giờ sẽ bỏ lỡ cơ hội tự luyện — bạn vẫn có thể nộp bài sau đó.
        </ConfirmDialog>
      )}
    </div>
  )
}

function Tabs({
  tabs,
  value,
  onChange,
  children,
  listRef,
}: {
  tabs: { id: Tab; label: ReactNode }[]
  value: Tab
  onChange: (t: Tab) => void
  children: ReactNode
  listRef?: Ref<HTMLDivElement>
}) {
  const base = useId()
  const refs = useRef<Record<string, HTMLButtonElement | null>>({})
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const i = tabs.findIndex((t) => t.id === value)
    let j = -1
    if (e.key === 'ArrowRight') j = (i + 1) % tabs.length
    else if (e.key === 'ArrowLeft') j = (i - 1 + tabs.length) % tabs.length
    else if (e.key === 'Home') j = 0
    else if (e.key === 'End') j = tabs.length - 1
    if (j < 0) return
    e.preventDefault()
    onChange(tabs[j].id)
    refs.current[tabs[j].id]?.focus()
  }
  return (
    <>
      <div className="ws-tabs" role="tablist" aria-label="Nội dung bài" onKeyDown={onKey} ref={listRef}>
        {tabs.map((t) => (
          <button
            key={t.id}
            ref={(el) => {
              refs.current[t.id] = el
            }}
            type="button"
            role="tab"
            id={`${base}-${t.id}`}
            aria-controls={`${base}-panel`}
            aria-selected={value === t.id}
            tabIndex={value === t.id ? 0 : -1}
            className="ws-tab"
            onClick={() => onChange(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="ws-scroll" role="tabpanel" id={`${base}-panel`} aria-labelledby={`${base}-${value}`} tabIndex={0}>
        {children}
      </div>
    </>
  )
}
