import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="page">
      <header className="page-header">
        <h1>Không tìm thấy trang</h1>
      </header>
      <p>
        Đường dẫn này không tồn tại. <Link to="/">Về trang Tổng quan</Link>
      </p>
    </div>
  )
}
