import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { CHAPTERS } from '../problems/chapters'
import { getProblem } from '../problems'
import { useProgress } from '../store/progress'
import { getActiveExam, getHistory, isExpired, remainingMs } from '../exam/session'
import { examTotals, formatClock, scoreLabel, shouldAutoSubmit } from '../exam/examView'
import { Card } from '../components/ui/Card'
import { ChapterCard } from './ChapterCard'
import { buttonClass } from '../components/ui/Button'
import './pages.css'


function fmtDate(ts: number): string {
  return new Date(ts).toLocaleString('vi-VN', { dateStyle: 'short', timeStyle: 'short' })
}

export default function Dashboard() {
  const { lastOpened } = useProgress()
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [])

  const active = getActiveExam()
  const running = active && !isExpired(active, now) ? active : null
  const expiredUnsubmitted = shouldAutoSubmit(active, now)
  const last = lastOpened ? getProblem(lastOpened) : undefined
  const recent = getHistory()
    .filter((h) => h.submittedAt !== undefined)
    .slice(0, 5)

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h1>Tổng quan</h1>
          <p>Ôn thi cuối kỳ IT1110E: luyện bài theo chuyên đề, rồi thi thử 90 phút.</p>
        </div>
      </header>

      <div className="stack">
        <section className="hero-actions" aria-label="Hành động nhanh">
          <Card className={running ? 'hero-card hero-card--exam' : 'hero-card'}>
            <h2>{running ? 'Bạn đang có một bài thi dở' : 'Thi thử 90 phút'}</h2>
            <p>
              {running
                ? 'Bài làm được lưu tự động. Quay lại để hoàn thành trước khi hết giờ.'
                : '5 câu theo cấu trúc đề thi thật, chấm tự động ngay trong trình duyệt.'}
            </p>
            <Link to="/thi" className={buttonClass('primary', 'lg')}>
              {running ? `Tiếp tục bài thi · còn ${formatClock(remainingMs(running, now))}` : 'Thi thử 90 phút'}
            </Link>
            {expiredUnsubmitted && (
              <p className="hero-card__note" role="status">
                <Link to="/thi">Bài thi trước đã hết giờ — mở để chấm điểm</Link>
              </p>
            )}
          </Card>
          <Card className="hero-card">
            <h2>Làm tiếp</h2>
            {last ? (
              <>
                <p>{last.title}</p>
                <Link to={`/bai/${last.id}`} className={buttonClass('secondary', 'lg')}>
                  Mở bài gần nhất
                </Link>
              </>
            ) : (
              <>
                <p>Bạn chưa mở bài nào. Bắt đầu từ chuyên đề đầu tiên.</p>
                <Link to="/chuong/2" className={buttonClass('secondary', 'lg')}>
                  Bắt đầu với Control flow
                </Link>
              </>
            )}
          </Card>
        </section>

        <section aria-labelledby="progress-h">
          <h2 id="progress-h" className="section-title">
            Tiến độ theo chuyên đề
          </h2>
          <div className="chapter-grid">
            {CHAPTERS.map((c) => (
          <ChapterCard key={c.id} chapter={c} />
        ))}
          </div>
        </section>

        <section aria-labelledby="history-h">
          <h2 id="history-h" className="section-title">
            Điểm thi gần nhất
          </h2>
          <Card>
            {recent.length === 0 ? (
              <p className="empty">Chưa có bài thi nào. Hãy thử sức với một đề thi thử.</p>
            ) : (
              <>
                <ul className="history-list">
                  {recent.map((h) => (
                    <li key={h.id}>
                      <Link to={`/thi/ket-qua/${h.id}`} className="history-row" style={{ textDecoration: 'none', color: 'inherit' }}>
                        <span className="history-row__date">{fmtDate(h.submittedAt!)}</span>
                        <span className="history-row__score">{scoreLabel(examTotals(h).score, h.problemIds.length)}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <p style={{ marginTop: 'var(--space-3)' }}>
                  <Link to="/lich-su">Xem toàn bộ lịch sử</Link>
                </p>
              </>
            )}
          </Card>
        </section>
      </div>
    </div>
  )
}
