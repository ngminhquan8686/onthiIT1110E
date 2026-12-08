import { useParams } from 'react-router-dom'

export default function Solve() {
  const { id } = useParams()
  return (
    <div className="page">
      <header className="page-header">
        <h1>Bài {id}</h1>
      </header>
    </div>
  )
}
