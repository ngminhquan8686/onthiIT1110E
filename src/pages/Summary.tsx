import { Link, useParams } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { CHAPTERS, getChapter, parseChapterId } from '../problems/chapters'
import type { ChapterId } from '../problems/types'
import ch2 from '../problems/summaries/ch2.md?raw'
import ch3 from '../problems/summaries/ch3.md?raw'
import ch4 from '../problems/summaries/ch4.md?raw'
import ch5 from '../problems/summaries/ch5.md?raw'
import ch67 from '../problems/summaries/ch67.md?raw'
import ch8 from '../problems/summaries/ch8.md?raw'
import { buttonClass } from '../components/ui/Button'
import './pages.css'

const SUMMARIES: Record<ChapterId, string> = { 2: ch2, 3: ch3, 4: ch4, 5: ch5, 67: ch67, 8: ch8 }

export default function Summary() {
  const { ch } = useParams()
  const id = parseChapterId(ch)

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
  // The page header already shows the chapter title, so drop the file's own H1.
  const body = SUMMARIES[id].replace(/\r\n?/g, '\n').replace(/^# .*\n/, '')
  const idx = CHAPTERS.findIndex((c) => c.id === id)
  const prev = CHAPTERS[idx - 1]
  const next = CHAPTERS[idx + 1]

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <div className="breadcrumb">
            <Link to="/chuong">Chuyên đề</Link> / <Link to={`/chuong/${id}`}>{chapter.short}</Link> / Tóm tắt
          </div>
          <h1>Tóm tắt · {chapter.title}</h1>
        </div>
        <Link to={`/chuong/${id}`} className={buttonClass('secondary')}>
          Làm bài tập
        </Link>
      </header>
      <article className="md">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{body}</ReactMarkdown>
      </article>
      <nav className="summary-nav" aria-label="Chuyển tóm tắt">
        {prev && (
          <Link to={`/chuong/${prev.id}/tom-tat`} className={buttonClass('ghost')}>
            ← {prev.short}: {prev.title}
          </Link>
        )}
        {next && (
          <Link to={`/chuong/${next.id}/tom-tat`} className={buttonClass('ghost')}>
            {next.short}: {next.title} →
          </Link>
        )}
      </nav>
    </div>
  )
}
