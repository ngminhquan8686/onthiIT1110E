import { CHAPTERS } from '../problems/chapters'
import { useProgress } from '../store/progress'
import { ChapterCard } from './ChapterCard'
import { Link } from 'react-router-dom'
import { buttonClass } from '../components/ui/Button'
import './pages.css'

export default function Chapters() {
  useProgress()
  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h1>Chuyên đề</h1>
          <p>Sáu chuyên đề của môn Nhập môn lập trình. Chọn một chuyên đề để xem tóm tắt và luyện bài.</p>
        </div>
        <Link to="/lo-trinh" className={buttonClass('secondary')}>
          Xem dạng lộ trình leo núi →
        </Link>
      </header>
      <div className="chapter-grid">
        {CHAPTERS.map((c, i) => (
          <ChapterCard key={c.id} chapter={c} index={i} />
        ))}
      </div>
    </div>
  )
}
