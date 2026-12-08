import { Route, Routes } from 'react-router-dom'
import { AppShell } from './components/AppShell'
import Dashboard from './pages/Dashboard'
import Chapters from './pages/Chapters'
import ChapterDetail from './pages/ChapterDetail'
import Summary from './pages/Summary'
import Solve from './pages/Solve'
import ExamRoom from './pages/ExamRoom'
import ExamResult from './pages/ExamResult'
import History from './pages/History'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/chuong" element={<Chapters />} />
        <Route path="/chuong/:ch" element={<ChapterDetail />} />
        <Route path="/chuong/:ch/tom-tat" element={<Summary />} />
        <Route path="/bai/:id" element={<Solve />} />
        <Route path="/thi" element={<ExamRoom />} />
        <Route path="/thi/ket-qua/:examId" element={<ExamResult />} />
        <Route path="/lich-su" element={<History />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
