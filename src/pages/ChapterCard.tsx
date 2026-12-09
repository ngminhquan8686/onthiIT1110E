import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import type { ChapterMeta } from '../problems/chapters'
import { problemsByChapter } from '../problems'
import { solvedCount } from '../store/progress'
import { ChapterGlyph, CHECK_SPRITE, PixelArt } from '../components/PixelArt'
import { CHAPTER_VI } from './path/chapterNames'

/** Link-card for one chapter: pixel glyph tile, titles, stepped progress bar. Callers must subscribe to useProgress(). */
export function ChapterCard({ chapter: c, index = 0 }: { chapter: ChapterMeta; index?: number }) {
  const problems = problemsByChapter(c.id)
  const total = problems.length
  const done = solvedCount(c.id)
  const complete = total > 0 && done === total
  const counts = { easy: 0, medium: 0, hard: 0 }
  for (const p of problems) counts[p.difficulty]++
  return (
    <Link
      to={`/chuong/${c.id}`}
      className={`card card--interactive chapter-card ch-tone ch-tone--${c.id} rise`}
      style={{ '--i': index } as CSSProperties}
      aria-label={`${c.short}: ${c.title}. Đã giải ${done}/${total} bài`}
    >
      <span className="chapter-card__top">
        <span className="ch-tile" aria-hidden="true">
          <ChapterGlyph id={c.id} px={2.6} />
        </span>
        <span className="chapter-card__short">{c.short}</span>
        {complete && (
          <span className="chapter-card__done">
            <PixelArt sprite={CHECK_SPRITE} palette={{ '#': 'currentColor' }} px={1.5} />
            Xong
          </span>
        )}
      </span>
      <span className="chapter-card__body">
        <span className="chapter-card__title" lang="en">
          {c.title}
        </span>
        <span className="chapter-card__vi">{CHAPTER_VI[c.id]}</span>
      </span>
      <span className="chapter-card__foot">
        <span className="bar" style={{ '--v': total ? done / total : 0, '--bar-color': 'var(--ch-ink)' } as CSSProperties}>
          <span className="bar__fill" />
        </span>
        <span className="chapter-card__meta">
          <span className="chapter-card__count">
            {done}/{total}
          </span>
          <span className="chapter-card__diff" aria-hidden="true">
            {counts.easy} dễ · {counts.medium} TB · {counts.hard} khó
          </span>
        </span>
      </span>
    </Link>
  )
}
