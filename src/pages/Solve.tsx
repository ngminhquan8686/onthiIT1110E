import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getProblem } from '../problems'
import type { Problem } from '../problems/types'
import { getDraft, saveDraft, setLastOpened } from '../store/progress'
import { Workspace } from '../components/Workspace'
import './pages.css'

export const DRAFT_DEBOUNCE_MS = 500

export default function Solve() {
  const { id = '' } = useParams()
  const problem = getProblem(id)

  if (!problem) {
    return (
      <div className="page">
        <header className="page-header">
          <h1>Không tìm thấy bài</h1>
        </header>
        <p>
          Bài "{id}" không tồn tại hoặc đã bị đổi tên. <Link to="/chuong">Xem danh sách chuyên đề</Link>
        </p>
      </div>
    )
  }
  // key: fresh code state + draft timer per problem
  return <SolveProblem key={problem.id} problem={problem} />
}

function SolveProblem({ problem }: { problem: Problem }) {
  const [code, setCode] = useState(() => getDraft(problem.id) ?? problem.starterCode)
  const latest = useRef(code)
  const dirty = useRef(false)

  useEffect(() => {
    setLastOpened(problem.id)
  }, [problem.id])

  useEffect(() => {
    const prev = document.title
    document.title = `${problem.title} · Ôn thi IT1110E`
    return () => {
      document.title = prev
    }
  }, [problem.title])

  // Autosave, debounced.
  useEffect(() => {
    if (!dirty.current) return
    const t = window.setTimeout(() => {
      saveDraft(problem.id, latest.current)
      dirty.current = false
    }, DRAFT_DEBOUNCE_MS)
    return () => window.clearTimeout(t)
  }, [code, problem.id])

  // Flush a pending save when leaving the page or closing the tab.
  useEffect(() => {
    const flush = () => {
      if (!dirty.current) return
      saveDraft(problem.id, latest.current)
      dirty.current = false
    }
    window.addEventListener('pagehide', flush)
    return () => {
      window.removeEventListener('pagehide', flush)
      flush()
    }
  }, [problem.id])

  const onCodeChange = useCallback((v: string) => {
    latest.current = v
    dirty.current = true
    setCode(v)
  }, [])

  return (
    <div className="ws-fill">
      <Workspace problem={problem} code={code} onCodeChange={onCodeChange} mode="practice" />
    </div>
  )
}
