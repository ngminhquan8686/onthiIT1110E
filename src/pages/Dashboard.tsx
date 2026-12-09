import { useEffect, useMemo, useState, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { CHAPTERS } from '../problems/chapters'
import { allProblems, getProblem } from '../problems'
import { useProgress } from '../store/progress'
import { useStreak } from '../store/submitted'
import { getActiveExam, getHistory, isExpired, remainingMs } from '../exam/session'
import { examTotals, formatClock, scoreLabel, shouldAutoSubmit } from '../exam/examView'
import { Card } from '../components/ui/Card'
import { ProgressRing } from '../components/ui/ProgressRing'
import { buttonClass } from '../components/ui/Button'
import { PixelArt, type Sprite } from '../components/PixelArt'
import { ChapterCard } from './ChapterCard'
import { buildStops, currentStopIndex } from './path/pathModel'
import { MountainMini } from './path/MountainMini'
import { CHAPTER_VI } from './path/chapterNames'
import './pages.css'

const FLAME: Sprite = ['..#....', '..##...', '.#+##..', '.#++#.#', '##+o+##', '#++o++#', '.#+++#.']
const CLOCK: Sprite = ['.#####.', '#+++++#', '#++#++#', '#++#++#', '#++##+#', '#+++++#', '.#####.']

function fmtDate(ts: number): string {
  return new Date(ts).toLocaleString('vi-VN', { dateStyle: 'short', timeStyle: 'short' })
}

export default function Dashboard() {
  const { solved, lastOpened } = useProgress()
  const streak = useStreak()
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [])

  const stops = useMemo(() => buildStops(CHAPTERS, allProblems, solved), [solved])
  const cur = currentStopIndex(stops)
  const curStop = stops[cur]
  const total = allProblems.length
  const solvedTotal = solved.filter((id) => getProblem(id)).length

  const active = getActiveExam()
  const running = active && !isExpired(active, now) ? active : null
  const expiredUnsubmitted = shouldAutoSubmit(active, now)
  const last = lastOpened ? getProblem(lastOpened) : undefined
  const recent = getHistory()
    .filter((h) => h.submittedAt !== undefined)
    .slice(0, 5)

  const nextProblem = curStop.kind === 'chapter' ? curStop.next : undefined

  return (
    <div className="page dash">
      <h1 className="visually-hidden">Tổng quan</h1>

      <section className="dash-hero rise" aria-labelledby="hero-h">
        <div className="dash-hero__main">
          <h2 id="hero-h" className="dash-hero__title">
            {solvedTotal === 0
              ? 'Bắt đầu leo từ trại gốc.'
              : curStop.kind === 'chapter'
                ? `Bạn đang ở chặng ${curStop.stage}: ${CHAPTER_VI[curStop.chapter.id]}.`
                : 'Bạn đã tới chân đỉnh. Thi thử thôi!'}
          </h2>
          <div className="dash-hero__stats">
            <ProgressRing
              value={total ? solvedTotal / total : 0}
              size={76}
              stroke={7}
              label={`Đã giải ${solvedTotal}/${total} bài`}
            >
              {`${Math.round((total ? solvedTotal / total : 0) * 100)}%`}
            </ProgressRing>
            <dl className="dash-stats">
              <div>
                <dt>Đã giải</dt>
                <dd>
                  <span className="dash-stats__num">{solvedTotal}</span>/{total} bài
                </dd>
              </div>
              <div>
                <dt>Chuỗi ngày</dt>
                <dd>
                  <PixelArt
                    sprite={FLAME}
                    palette={{ '#': streak > 0 ? '#f08a3c' : 'currentColor', '+': streak > 0 ? '#ffd95a' : 'currentColor', o: '#fff4c2' }}
                    px={2.5}
                    className="dash-stats__flame"
                  />
                  <span className="dash-stats__num">{streak}</span> ngày
                </dd>
              </div>
            </dl>
          </div>
          <div className="dash-hero__actions">
            {nextProblem ? (
              <Link to={`/bai/${nextProblem.id}`} className={buttonClass('primary', 'lg', 'dash-hero__go')}>
                {solvedTotal === 0 ? 'Giải bài đầu tiên' : 'Giải bài tiếp theo'} →
              </Link>
            ) : (
              <Link to="/thi" className={buttonClass('primary', 'lg', 'dash-hero__go')}>
                Vào phòng thi →
              </Link>
            )}
            {nextProblem && (
              <span className="dash-hero__next">
                <span lang="en">{nextProblem.title}</span>
              </span>
            )}
          </div>
        </div>
        <Link to="/lo-trinh" className="dash-hero__path" aria-label="Mở lộ trình leo núi">
          <MountainMini current={cur} done={cur - 1} />
          <span className="dash-hero__path-cta">
            Xem lộ trình <span aria-hidden="true">→</span>
          </span>
        </Link>
      </section>

      <section className="dash-quick" aria-label="Hành động nhanh">
        <Card className={`quick-card rise${running ? ' quick-card--exam' : ''}`} style={{ '--i': 1 } as CSSProperties}>
          <span className="quick-card__icon" aria-hidden="true">
            <PixelArt sprite={CLOCK} palette={{ '#': 'currentColor', '+': 'var(--color-surface)' }} px={3} />
          </span>
          <div className="quick-card__text">
            <h2>{running ? 'Bạn đang có một bài thi dở' : 'Thi thử 90 phút'}</h2>
            <p>
              {running
                ? 'Bài làm được lưu tự động. Quay lại để hoàn thành trước khi hết giờ.'
                : '5 câu theo cấu trúc đề thật, chấm bằng test ẩn ngay trong trình duyệt.'}
            </p>
            {expiredUnsubmitted && (
              <p className="hero-card__note" role="status">
                <Link to="/thi">Bài thi trước đã hết giờ — mở để chấm điểm</Link>
              </p>
            )}
          </div>
          <Link to="/thi" className={buttonClass(running ? 'primary' : 'secondary', 'md')}>
            {running ? `Tiếp tục · còn ${formatClock(remainingMs(running, now))}` : 'Vào phòng thi'}
          </Link>
        </Card>
        <Card className="quick-card rise" style={{ '--i': 2 } as CSSProperties}>
          <span className="quick-card__icon quick-card__icon--code" aria-hidden="true">
            <span>{'>_'}</span>
          </span>
          <div className="quick-card__text">
            <h2>Làm tiếp</h2>
            {last ? (
              <p>
                Bài mở gần nhất: <strong lang="en">{last.title}</strong>
              </p>
            ) : (
              <p>Bạn chưa mở bài nào. Bắt đầu từ chuyên đề đầu tiên.</p>
            )}
          </div>
          <Link to={last ? `/bai/${last.id}` : '/chuong/2'} className={buttonClass('secondary', 'md')}>
            {last ? 'Mở bài gần nhất' : 'Bắt đầu với Control flow'}
          </Link>
        </Card>
      </section>

      <section aria-labelledby="progress-h">
        <div className="section-head">
          <h2 id="progress-h" className="section-title">
            Sáu chặng, sáu chuyên đề
          </h2>
          <Link to="/chuong" className="section-head__link">
            Tất cả chuyên đề
          </Link>
        </div>
        <div className="chapter-grid">
          {CHAPTERS.map((c, i) => (
            <ChapterCard key={c.id} chapter={c} index={i + 3} />
          ))}
        </div>
      </section>

      <section aria-labelledby="history-h">
        <div className="section-head">
          <h2 id="history-h" className="section-title">
            Điểm thi gần nhất
          </h2>
          {recent.length > 0 && (
            <Link to="/lich-su" className="section-head__link">
              Xem toàn bộ lịch sử
            </Link>
          )}
        </div>
        <Card>
          {recent.length === 0 ? (
            <p className="empty">Chưa có bài thi nào. Khi leo tới đỉnh, hãy thử sức với một đề thi thử.</p>
          ) : (
            <ul className="history-list">
              {recent.map((h) => {
                const t = examTotals(h)
                const ratio = t.max ? t.score / t.max : 0
                return (
                  <li key={h.id}>
                    <Link to={`/thi/ket-qua/${h.id}`} className="history-row">
                      <span className="history-row__date">{fmtDate(h.submittedAt!)}</span>
                      <span className="history-row__bar bar" style={{ '--v': ratio } as CSSProperties} aria-hidden="true">
                        <span className="bar__fill" />
                      </span>
                      <span className="history-row__score">{scoreLabel(t.score, h.problemIds.length)}</span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          )}
        </Card>
      </section>
    </div>
  )
}
