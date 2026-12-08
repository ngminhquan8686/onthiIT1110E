import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import '../pages/pages.css'
import './workspace.css'

/** Problem statement (English markdown). Fenced code lands in <pre>, i.e. the doctest well. */
export function ProblemStatement({ markdown }: { markdown: string }) {
  return (
    <div className="statement md" lang="en">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{markdown}</ReactMarkdown>
    </div>
  )
}
