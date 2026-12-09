import { Link } from 'react-router-dom'
import { getHistory } from '../exam/session'
import { examTotals, formatDuration, scoreLabel, timeTaken } from '../exam/examView'
import { Card } from '../components/ui/Card'
import { buttonClass } from '../components/ui/Button'
import './pages.css'
import './exam.css'

function fmtDate(ts: number): string {
  return new Date(ts).toLocaleString('vi-VN', { dateStyle: 'short', timeStyle: 'short' })
}

export default function History() {
  const exams = getHistory().filter((h) => h.submittedAt !== undefined)

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h1>Lịch sử thi</h1>
          <p>Các lần thi thử đã nộp, mới nhất ở trên. Dữ liệu chỉ lưu trên trình duyệt này.</p>
        </div>
        <Link to="/thi" className={buttonClass('primary')}>
          Thi thử
        </Link>
      </header>

      <Card padding={exams.length === 0 ? 'md' : 'none'}>
        {exams.length === 0 ? (
          <p className="empty">Chưa có bài thi nào. Hãy thử sức với một đề thi thử 90 phút.</p>
        ) : (
          <div className="history-table-wrap">
            <table className="history-table">
              <thead>
                <tr>
                  <th scope="col">Ngày nộp</th>
                  <th scope="col">Điểm</th>
                  <th scope="col">Số câu</th>
                  <th scope="col">Thời gian làm</th>
                  <th scope="col">
                    <span className="visually-hidden">Chi tiết</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {exams.map((h) => {
                  const t = examTotals(h)
                  const taken = timeTaken(h)
                  return (
                    <tr key={h.id}>
                      <td>{fmtDate(h.submittedAt!)}</td>
                      <td className="history-table__num">{scoreLabel(t.score, t.questionCount)}</td>
                      <td className="history-table__num">{t.questionCount}</td>
                      <td>{taken !== null ? formatDuration(taken) : '—'}</td>
                      <td className="history-table__link">
                        <Link to={`/thi/ket-qua/${h.id}`}>Xem kết quả</Link>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  )
}
