import { useParams } from 'react-router-dom'

export default function ChapterDetail() {
  const { ch } = useParams()
  return (
    <div className="page">
      <header className="page-header">
        <h1>Chương {ch}</h1>
      </header>
    </div>
  )
}
