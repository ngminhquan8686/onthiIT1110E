import { Component, type ErrorInfo, type ReactNode } from 'react'
import { Button } from './ui/Button'
import { Card } from './ui/Card'
import '../pages/pages.css'

type Props = { children: ReactNode }
type State = { failed: boolean }

/** Catches render / lazy-chunk errors in the routed page so the shell stays usable. */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { failed: false }

  static getDerivedStateFromError(): State {
    return { failed: true }
  }

  componentDidCatch(error: unknown, info: ErrorInfo): void {
    console.error(error, info.componentStack)
  }

  render() {
    if (!this.state.failed) return this.props.children
    return (
      <div className="page">
        <Card>
          <h1>Không tải được trang</h1>
          <p role="alert">Trang này gặp lỗi khi tải. Bài làm và tiến độ đã lưu vẫn được giữ nguyên.</p>
          <div>
            <Button variant="primary" onClick={() => location.reload()}>
              Tải lại trang
            </Button>
          </div>
        </Card>
      </div>
    )
  }
}