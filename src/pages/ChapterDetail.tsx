import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getChapter, parseChapterId } from '../problems/chapters'
import { problemsByChapter } from '../problems'
import type { Difficulty } from '../problems/types'
import { useProgress } from '../store/progress'
import { Badge } from '../components/ui/Badge'
import { Card } from '../components/ui/Card'
import { buttonClass } from '../components/ui/Button'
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

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <div className="breadcrumb">
            <Link to="/chuong">Chuyên đề</Link> / {chapter.short}
          </div>
          <h1>{chapter.title}</h1>
        </div>
        <Link to={`/chuong/${id}/tom-tat`} className={buttonClass('secondary')}>
          Tóm tắt kiến thức
        </Link>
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
                {list.map((p) => (
                  <li key={p.id}>
                    <Link to={`/bai/${p.id}`} className="problem-row">
                      <span className="problem-row__title">{p.title}</span>
                      <span className="problem-row__badges">
                        <Badge tone={DIFF_TONE[p.difficulty]}>{DIFF_LABEL[p.difficulty]}</Badge>
                        {solved.includes(p.id) ? (
                          <Badge tone="success">Đã giải</Badge>
                        ) : (
                          <Badge>Chưa giải</Badge>
                        )}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </>
      )}
    </div>
  )
}
