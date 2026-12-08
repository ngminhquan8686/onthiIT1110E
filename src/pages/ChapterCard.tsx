import { Link } from 'react-router-dom'
import type { ChapterMeta } from '../problems/chapters'
import { problemsByChapter } from '../problems'
import { solvedCount } from '../store/progress'
import { ProgressRing } from '../components/ui/ProgressRing'

/** Link-card with progress ring for one chapter. Callers must subscribe to useProgress(). */
export function ChapterCard({ chapter: c }: { chapter: ChapterMeta }) {
  const total = problemsByChapter(c.id).length
  const done = solvedCount(c.id)
  return (
    <Link to={`/chuong/${c.id}`} className="card card--pad-md card--interactive chapter-card">
      <ProgressRing value={total ? done / total : 0} label={`${c.short}: đã giải ${done}/${total} bài`}>
        {`${done}/${total}`}
      </ProgressRing>
      <span className="chapter-card__body">
        <span className="chapter-card__meta">{c.short}</span>
        <span className="chapter-card__title">{c.title}</span>
        <span className="chapter-card__meta">{total ? `Đã giải ${done}/${total} bài` : 'Chưa có bài tập'}</span>
      </span>
    </Link>
  )
}
