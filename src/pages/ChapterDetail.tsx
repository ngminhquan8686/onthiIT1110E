import { useState, type CSSProperties } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getChapter, parseChapterId } from '../problems/chapters'
import { problemsByChapter } from '../problems'
import type { Difficulty } from '../problems/types'
import { useProgress } from '../store/progress'
import { Badge } from '../components/ui/Badge'
import { Card } from '../components/ui/Card'
import { buttonClass } from '../components/ui/Button'
import { ChapterGlyph, CHECK_SPRITE, PixelArt } from '../components/PixelArt'
import { CHAPTER_VI } from './path/chapterNames'
import './pages.css'

const DIFF_LABEL: Record<Difficulty, string> = { easy: 'Dễ', medium: 'Trung bình', hard: 'Khó' }
const DIFF_TONE = { easy: 'success', medium: 'warning', hard: 'danger' } as const

type DiffFilter = Difficulty | 'all'
type StatusFilter = 'all' | 'done' | 'todo'

function Chips<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: T
  options: { value: T; text: string }[]
  onChange: (v: T) => void
}) {
  return (
    <div className="filter-group" role="group" aria-label={label}>
      <span className="filter-group__label">{label}</span>
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          className="chip"
          aria-pressed={value === o.value}
          onClick={() => onChange(o.value)}
        >
          {o.text}
        </button>
      ))}
    </div>
  )
}

export default function ChapterDetail() {
  const { ch } = useParams()
  const id = parseChapterId(ch)
  const { solved } = useProgress()
  const [diff, setDiff] = useState<DiffFilter>('all')
  const [status, setStatus] = useState<StatusFilter>('all')

  if (id === null) {
    return (
      <div className="page">
        <header className="page-header">
          <h1>Không tìm thấy chuyên đề</h1>
        </header>
        <p>
          Chuyên đề "{ch}" không tồn tại. <Link to="/chuong">Xem danh sách chuyên đề</Link>
        </p>
      </div>
    )
  }

  const chapter = getChapter(id)
  const all = problemsByChapter(id)
  const list = all.filter(
    (p) =>
      (diff === 'all' || p.difficulty === diff) &&
      (status === 'all' || (status === 'done') === solved.includes(p.id)),
  )

  const done = all.filter((p) => solved.includes(p.id)).length
  const next = all.find((p) => !solved.includes(p.id))

  return (
    <div className={`page ch-tone ch-tone--${id}`}>
      <header className="page-header chapter-head rise">
        <div className="chapter-head__main">
          <div className="breadcrumb">
            <Link to="/chuong">Chuyên đề</Link> / {chapter.short}
          </div>
          <div className="chapter-head__title">
            <span className="ch-tile ch-tile--lg" aria-hidden="true">
              <ChapterGlyph id={id} px={3.4} />
            </span>
            <div>
              <h1 lang="en">{chapter.title}</h1>
              <p className="chapter-head__vi">{CHAPTER_VI[id]}</p>
            </div>
          </div>
          {all.length > 0 && (
            <div className="chapter-head__progress">
              <span className="bar" style={{ '--v': done / all.length, '--bar-color': 'var(--ch-ink)' } as CSSProperties}>
                <span className="bar__fill" />
              </span>
              <span className="chapter-head__count">
                Đã giải {done}/{all.length}
              </span>
            </div>
          )}
        </div>
        <div className="chapter-head__actions">
          <Link to={`/chuong/${id}/tom-tat`} className={buttonClass('secondary')}>
            Tóm tắt kiến thức
          </Link>
          {next && (
            <Link to={`/bai/${next.id}`} className={buttonClass('primary')}>
              {done === 0 ? 'Bắt đầu' : 'Bài chưa giải tiếp theo'} →
            </Link>
          )}
        </div>
      </header>

      {all.length === 0 ? (
        <Card>
          <p className="empty">Chuyên đề này chưa có bài tập. Bạn có thể đọc phần tóm tắt trước.</p>
        </Card>
      ) : (
        <>
          <div className="filters">
            <Chips<DiffFilter>
              label="Độ khó"
              value={diff}
              onChange={setDiff}
              options={[
                { value: 'all', text: 'Tất cả' },
                { value: 'easy', text: 'Dễ' },
                { value: 'medium', text: 'Trung bình' },
                { value: 'hard', text: 'Khó' },
              ]}
            />
            <Chips<StatusFilter>
              label="Trạng thái"
              value={status}
              onChange={setStatus}
              options={[
                { value: 'all', text: 'Tất cả' },
                { value: 'todo', text: 'Chưa giải' },
                { value: 'done', text: 'Đã giải' },
              ]}
            />
          </div>
          <Card padding="none">
            {list.length === 0 ? (
              <p className="empty" style={{ padding: 'var(--space-6)' }}>
                Không có bài nào khớp bộ lọc.
              </p>
            ) : (
              <ul className="problem-list">
                {list.map((p) => {
                  const ok = solved.includes(p.id)
                  const n = all.indexOf(p) + 1
                  return (
                    <li key={p.id}>
                      <Link to={`/bai/${p.id}`} className={`problem-row${ok ? ' is-solved' : ''}`}>
                        <span className="problem-row__check" aria-hidden="true">
                          {ok && <PixelArt sprite={CHECK_SPRITE} palette={{ '#': 'currentColor' }} px={1.75} />}
                        </span>
                        <span className="problem-row__num" aria-hidden="true">
                          {String(n).padStart(2, '0')}
                        </span>
                        <span className="problem-row__title" lang="en">
                          {p.title}
                        </span>
                        <span className="problem-row__badges">
                          <Badge tone={DIFF_TONE[p.difficulty]} className={`diff-badge diff-badge--${p.difficulty}`}>
                            <span className="diff-bars" aria-hidden="true">
                              <i />
                              <i />
                              <i />
                            </span>
                            {DIFF_LABEL[p.difficulty]}
                          </Badge>
                          <span className={ok ? 'status-text status-text--ok' : 'status-text'}>{ok ? 'Đã giải' : 'Chưa giải'}</span>
                        </span>
                      </Link>
                    </li>
                  )
                })}
              </ul>
            )}
          </Card>
        </>
      )}
    </div>
  )
}
