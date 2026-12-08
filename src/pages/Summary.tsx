import { useParams } from 'react-router-dom'

export default function Summary() {
  const { ch } = useParams()
  return (
    <div className="page">
      <header className="page-header">
        <h1>Tóm tắt chương {ch}</h1>
      </header>
    </div>
  )
}
