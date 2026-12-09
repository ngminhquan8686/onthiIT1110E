import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { allProblems, getProblem } from '../problems'
import { getRunner, LOAD_ERROR_MESSAGE } from '../runner/client'
import { cancelSubmitRequest, finishExam, getActiveExam, isExpired, requestSubmit, saveExamCode, startExam, type ExamSession } from '../exam/session'
import { EXAM_DURATION_MS, EXAM_WARN_MS } from '../exam/buildExam'
import { codeFor, examQuestionCount, isEdited, maxScore, POINTS_PER_QUESTION, shouldAutoSubmit } from '../exam/examView'
import { getProgress, gradeExam, type RunTests, isSubmitting, reportProgress, submitOnce, subscribeProgress } from '../exam/grade'
import { Workspace } from '../components/Workspace'
import { ExamTimer } from '../components/ExamTimer'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { ConfirmDialog } from '../components/ui/ConfirmDialog'
import './pages.css'
import './exam.css'

type Phase = 'exam' | 'grading'

const runTests: RunTests = (code, tests, files, onResult) => getRunner().runTests(code, tests, files, onResult)

export default function ExamRoom() {
  const navigate = useNavigate()
  const [session, setSession] = useState<ExamSession | null>(() => getActiveExam())
  const [phase, setPhase] = useState<Phase>(() => {
    const s = getActiveExam()
    return s && (shouldAutoSubmit(s, Date.now()) || isSubmitting(s.id)) ? 'grading' : 'exam'
  })
  const [error, setError] = useState<string | null>(null)
  const mounted = useRef(false)

  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
    }
  }, [])

  useEffect(() => {
    const prev = document.title
    document.title = 'Thi thử · Ôn thi IT1110E'
    return () => {
      document.title = prev
    }
  }, [])

  const submit = useCallback(() => {
    const s = getActiveExam()
    if (!s) {
      navigate('/lich-su')
      return
    }
    requestSubmit()
    setPhase('grading')
    setError(null)
    submitOnce(s.id, async () => {
      reportProgress(null)
      // re-read: the latest saved code is what gets graded
      const latest = getActiveExam() ?? s
      const results = await gradeExam(latest, getProblem, runTests, reportProgress)
      return finishExam(latest, results)
    }).then(
      (done) => {
        if (mounted.current) navigate(`/thi/ket-qua/${done.id}`, { replace: true })
      },
      (e: unknown) => {
        if (!mounted.current) return
        setError(e instanceof Error && e.message ? e.message : LOAD_ERROR_MESSAGE)
      },
    )
  }, [navigate])

  // Opening /thi (or reloading) after the time ran out: grade the saved code right away.
  useEffect(() => {
    const s = getActiveExam()
    if (s && (shouldAutoSubmit(s, Date.now()) || isSubmitting(s.id))) submit()
  }, [submit])

  if (!session) return <ExamIntro onStart={() => setSession(getActiveExam() ?? startExam())} />

  if (phase === 'grading') {
    return (
      <GradingScreen
        session={session}
        error={error}
        onRetry={submit}
        onBack={isExpired(session, Date.now()) ? undefined : () => {
          cancelSubmitRequest()
          setError(null)
          setPhase('exam')
        }}
      />
    )
  }

  return <ExamDesk session={session} setSession={setSession} onSubmit={submit} />
}

function ExamIntro({ onStart }: { onStart: () => void }) {
  const count = examQuestionCount(allProblems)
  // A double-click fires twice before React re-renders; only the first click may start an exam.
  const started = useRef(false)
  const [starting, setStarting] = useState(false)
  const start = () => {
    if (started.current) return
    started.current = true
    setStarting(true)
    onStart()
  }
  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h1>Thi thử</h1>
          <p>Mô phỏng đề thi cuối kỳ IT1110E: làm bài và chấm tự động ngay trong trình duyệt.</p>
        </div>
      </header>
      <Card className="exam-intro">
        {count === 0 ? (
          <p role="alert">
            Ngân hàng đề chưa có bài nào để tạo đề thi. Hãy quay lại sau khi đã có bài trong các chuyên đề.{' '}
            <Link to="/chuong">Xem chuyên đề</Link>
          </p>
        ) : (
          <>
            <dl className="exam-facts">
              <div>
                <dt>Thời gian</dt>
                <dd>{EXAM_DURATION_MS / 60000} phút</dd>
              </div>
              <div>
                <dt>Số câu</dt>
                <dd>{count} câu</dd>
              </div>
              <div>
                <dt>Thang điểm</dt>
                <dd>
                  {POINTS_PER_QUESTION} điểm/câu · tối đa {maxScore(count)}
                </dd>
              </div>
            </dl>
            {count < 5 && (
              <p className="exam-note">
                Ngân hàng đề hiện mới đủ cho {count}/5 câu, nên đề lần này ngắn hơn đề thật.
              </p>
            )}
            <h2 className="exam-intro__title">Quy tắc</h2>
            <ul className="exam-rules">
              <li>Mỗi câu chấm bằng test mẫu và test ẩn; điểm câu = {POINTS_PER_QUESTION} × số test đạt / tổng số test.</li>
              <li>Bạn chỉ chạy được test mẫu trong lúc thi. Test ẩn chỉ chạy khi nộp bài.</li>
              <li>Code được lưu tự động — tải lại trang hay đóng tab vẫn giữ bài và đồng hồ vẫn chạy.</li>
              <li>Khi còn {EXAM_WARN_MS / 60000} phút đồng hồ chuyển màu cảnh báo. Hết giờ bài được nộp tự động.</li>
              <li>Không có gợi ý hay lời giải trong lúc thi; xem lời giải chi tiết của từng câu ở trang kết quả.</li>
            </ul>
            <div>
              <Button variant="primary" size="lg" onClick={start} disabled={starting}>
                Bắt đầu làm bài
              </Button>
            </div>
          </>
        )}
      </Card>
    </div>
  )
}

function ExamDesk({
  session,
  setSession,
  onSubmit,
}: {
  session: ExamSession
  setSession: (f: (s: ExamSession | null) => ExamSession | null) => void
  onSubmit: () => void
}) {
  const [current, setCurrent] = useState(0)
  const [confirm, setConfirm] = useState(false)
  const ids = session.problemIds
  const idx = Math.min(current, Math.max(0, ids.length - 1))
  const problem = getProblem(ids[idx])

  const onCodeChange = useCallback(
    (code: string) => {
      if (!problem) return
      saveExamCode(problem.id, code)
      setSession((s) => (s ? { ...s, codes: { ...s.codes, [problem.id]: code } } : s))
    },
    [problem, setSession],
  )

  const edited = ids.filter((id) => {
    const p = getProblem(id)
    return p ? isEdited(session, p) : false
  }).length

  return (
    <div className="ws-fill exam-room">
      <div className="exam-bar">
        <ExamTimer session={session} onExpire={onSubmit} />
        <nav className="exam-qtabs" aria-label="Câu hỏi">
          {ids.map((id, i) => {
            const p = getProblem(id)
            const changed = p ? isEdited(session, p) : false
            return (
              <button
                key={id}
                type="button"
                className="exam-qtab"
                aria-current={i === idx ? 'true' : undefined}
                onClick={() => setCurrent(i)}
              >
                Câu {i + 1}
                {changed && (
                  <>
                    <span className="exam-qtab__dot" aria-hidden="true" />
                    <span className="visually-hidden"> (đã sửa code)</span>
                  </>
                )}
              </button>
            )
          })}
        </nav>
        <Button variant="primary" className="exam-bar__submit" onClick={() => setConfirm(true)}>
          Nộp bài
        </Button>
      </div>

      {problem ? (
        <Workspace problem={problem} code={codeFor(session, problem)} onCodeChange={onCodeChange} mode="exam" />
      ) : (
        <div className="page">
          <p className="empty">Câu này không còn trong ngân hàng đề; khi nộp sẽ được 0 điểm.</p>
        </div>
      )}

      <ConfirmDialog
        open={confirm}
        title="Nộp bài?"
        confirmLabel="Nộp bài"
        onCancel={() => setConfirm(false)}
        onConfirm={() => {
          setConfirm(false)
          onSubmit()
        }}
      >
        Bạn đã sửa code {edited}/{ids.length} câu. Sau khi nộp không thể sửa nữa; bài sẽ được chấm bằng toàn bộ test mẫu
        và test ẩn.
      </ConfirmDialog>
    </div>
  )
}

function GradingScreen({
  session,
  error,
  onRetry,
  onBack,
}: {
  session: ExamSession
  error: string | null
  onRetry: () => void
  onBack?: () => void
}) {
  const p = useSyncExternalStore(subscribeProgress, getProgress, getProgress)
  const n = session.problemIds.length
  const q = p?.question ?? 1
  const testsDone = p?.testsDone ?? 0
  const testsTotal = p?.testsTotal ?? 0
  // overall fraction: finished questions + share of the current one
  const value = n === 0 ? 0 : (q - 1 + (testsTotal > 0 ? testsDone / testsTotal : 0)) / n

  return (
    <div className="page">
      <Card className="exam-grading">
        {error ? (
          <>
            <h1 className="exam-grading__title">Chưa chấm được bài</h1>
            <p className="results__error" role="alert">
              {error}
            </p>
            <p className="exam-note">Bài làm vẫn được giữ nguyên. Thử chấm lại khi Python đã tải được.</p>
            <div className="exam-grading__actions">
              <Button variant="primary" onClick={onRetry}>
                Chấm lại
              </Button>
              {onBack && <Button onClick={onBack}>Quay lại làm bài</Button>}
            </div>
          </>
        ) : (
          <>
            <h1 className="exam-grading__title">Đang chấm…</h1>
            <progress className="exam-progress" max={1} value={value} aria-label="Tiến độ chấm bài" />
            <p className="exam-grading__status" role="status">
              Câu {q}/{n}
              {testsTotal > 0 && ` · ${testsDone}/${testsTotal} test`}
            </p>
            <p className="exam-note">Đang chạy toàn bộ test mẫu và test ẩn. Đừng đóng trang.</p>
          </>
        )}
      </Card>
    </div>
  )
}
