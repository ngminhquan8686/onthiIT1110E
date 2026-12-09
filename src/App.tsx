import { lazy, Suspense, type ReactNode } from 'react'
import { Route, Routes } from 'react-router-dom'
import { AppShell } from './components/AppShell'
import Dashboard from './pages/Dashboard'
import Chapters from './pages/Chapters'
import ChapterDetail from './pages/ChapterDetail'
import History from './pages/History'
import NotFound from './pages/NotFound'

// Heavy routes (code editor, Markdown renderer) load on demand so the first screen stays light.
const Summary = lazy(() => import('./pages/Summary'))
const Solve = lazy(() => import('./pages/Solve'))
const ExamRoom = lazy(() => import('./pages/ExamRoom'))
const ExamResult = lazy(() => import('./pages/ExamResult'))
const LearningPath = lazy(() => import('./pages/path/LearningPath'))

function PageLoading() {
  return (
    <div className="page">
      <p className="empty page-loading" role="status">
        Đang tải trang…
      </p>
    </div>
  )
}

const lazyPage = (node: ReactNode) => <Suspense fallback={<PageLoading />}>{node}</Suspense>

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/lo-trinh" element={lazyPage(<LearningPath />)} />
        <Route path="/chuong" element={<Chapters />} />
        <Route path="/chuong/:ch" element={<ChapterDetail />} />
        <Route path="/chuong/:ch/tom-tat" element={lazyPage(<Summary />)} />
        <Route path="/bai/:id" element={lazyPage(<Solve />)} />
        <Route path="/thi" element={lazyPage(<ExamRoom />)} />
        <Route path="/thi/ket-qua/:examId" element={lazyPage(<ExamResult />)} />
        <Route path="/lich-su" element={<History />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
