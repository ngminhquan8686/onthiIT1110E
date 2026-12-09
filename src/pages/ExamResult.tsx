import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getProblem } from '../problems'
import { getHistory, type ExamResult as QuestionResult, type ExamSession } from '../exam/session'
import { examTotals, formatDuration, formatScore, POINTS_PER_QUESTION, resultSplit, scoreLabel, timeTaken } from '../exam/examView'
import { TestResults } from '../components/TestResults'
import { buildRows, summarize } from '../components/testRows'
import { Badge } from '../components/ui/Badge'
import { Card } from '../components/ui/Card'
import { buttonClass } from '../components/ui/Button'
import { ProgressRing } from '../components/ui/ProgressRing'
import { SolutionView } from '../components/SolutionView'
import { CodeBlock } from '../components/CodeBlock'
import './pages.css'
import './exam.css'

function fmtDate(ts: number): string {
  return new Date(ts).toLocaleString('vi-VN', { dateStyle: 'short', timeStyle: 'short' })
}

export default function ExamResult() {
  const { examId = '' } = useParams()
  const exam = getHistory().find((h) => h.id === examId)

  useEffect(() => {
    const prev = document.title
    document.title = 'Kết quả bài thi · Ôn thi IT1110E'
    return () => {
      document.title = prev
    }
  }, [])

  if (!exam || exam.submittedAt === undefined) {
    return (
      <div className="page">
        <header className="page-header">
          <h1>Không tìm thấy bài thi</h1>
        </header>
        <p>
          Bài thi này không có trong lịch sử trên trình duyệt này. <Link to="/lich-su">Xem lịch sử thi</Link>
        </p>
      </div>
    )
  }

  return <ResultView exam={exam} />
}

function ResultView({ exam }: { exam: ExamSession }) {
  const t = examTotals(exam)
  const taken = timeTaken(exam)
  return (
    <div className="page">
      <header className="page-header">
        <div>
          <div className="breadcrumb">
            <Link to="/lich-su">Lịch sử thi</Link>
          </div>
          <h1>Kết quả bài thi</h1>
          <p>
            Nộp lúc {fmtDate(exam.submittedAt!)}
            {taken !== null && ` · làm trong ${formatDuration(taken)}`}
          </p>
        </div>
        <div className="exam-actions">
          <Link to="/thi" className={buttonClass('primary')}>
            Thi đề mới
          </Link>
        </div>
      </header>

      <div className="stack">
        <Card className="exam-total">
          <div className="exam-total__head">
            <ProgressRing
              value={t.questionCount ? t.score / (t.questionCount * POINTS_PER_QUESTION) : 0}
              size={88}
              stroke={8}
              label={`Tổng điểm ${scoreLabel(t.score, t.questionCount)}`}
              tone={t.questionCount && t.score === t.questionCount * POINTS_PER_QUESTION ? 'success' : 'accent'}
            />
            <div>
              <span className="exam-total__label">Tổng điểm</span>
              <span className="exam-total__score">{scoreLabel(t.score, t.questionCount)}</span>
            </div>
          </div>
          <p className="exam-total__meta">
            {t.questionCount} câu · qua {t.passed}/{t.total} test
          </p>
          <ol className="exam-summary">
            {exam.problemIds.map((id, i) => {
              const r = exam.results?.[id]
              return (
                <li key={id}>
                  <a href={`#cau-${i + 1}`}>
                    Câu {i + 1}: {getProblem(id)?.title ?? id}
                  </a>
                  <span className="exam-summary__score">
                    {formatScore(r?.score ?? 0)}/{POINTS_PER_QUESTION}
                  </span>
                </li>
              )
            })}
          </ol>
        </Card>

        {exam.problemIds.map((id, i) => (
          <QuestionBlock key={id} number={i + 1} problemId={id} code={exam.codes[id]} result={exam.results?.[id]} />
        ))}
      </div>
    </div>
  )
}

function QuestionBlock({
  number,
  problemId,
  code,
  result,
}: {
  number: number
  problemId: string
  code: string | undefined
  result: QuestionResult | undefined
}) {
  const p = getProblem(problemId)
  const r = result ?? { passed: 0, total: 0, score: 0, tests: [] }
  const tone = r.total > 0 && r.passed === r.total ? 'success' : r.passed > 0 ? 'warning' : 'danger'

  // Hidden tests are rendered by buildRows as number + verdict only; the split comes from the stored flags.
  const { samples, hiddenCount } = resultSplit(p?.sampleTests ?? [], r)
  const rows = p ? buildRows(samples, hiddenCount, r.tests, false) : []
  const submitted = code ?? p?.starterCode ?? ''

  return (
    <section className="exam-q" id={`cau-${number}`} aria-labelledby={`cau-${number}-h`}>
      <header className="exam-q__head">
        <h2 id={`cau-${number}-h`}>
          Câu {number}: <span lang="en">{p?.title ?? problemId}</span>
        </h2>
        <Badge tone={tone} mono>
          {formatScore(r.score)}/{POINTS_PER_QUESTION} điểm
        </Badge>
        <span className="exam-q__meta">
          Qua {r.passed}/{r.total} test
        </span>
        {p && (
          <Link to={`/bai/${p.id}`} className="exam-q__link">
            Luyện lại bài này
          </Link>
        )}
      </header>

      {!p ? (
        <p className="empty">Bài này không còn trong ngân hàng đề nên không hiển thị được chi tiết.</p>
      ) : (
        <>
          <div className="exam-q__results">
            <TestResults
              kind="submit"
              rows={rows}
              running={false}
              summary={summarize(r.tests, r.total)}
              emptyHint={<p>Không có test nào được chạy.</p>}
            />
          </div>
          <details className="exam-q__code">
            <summary>Code bạn đã nộp</summary>
            <CodeBlock code={submitted} label="Bài làm của bạn" />
          </details>
          <details className="exam-q__code exam-q__solution">
            <summary>Lời giải chi tiết</summary>
            <div className="exam-q__solution-body">
              <SolutionView problem={p} />
            </div>
          </details>
        </>
      )}
    </section>
  )
}
