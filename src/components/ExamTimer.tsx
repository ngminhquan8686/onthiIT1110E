import { useEffect, useRef, useState } from 'react'
import { remainingMs, type ExamSession } from '../exam/session'
import { formatClock, timerTone } from '../exam/examView'
import '../pages/exam.css'

type Props = {
  session: ExamSession
  /** Called once when the time runs out. */
  onExpire: () => void
}

/** Countdown from the session's start time; turns to the warning style at ≤ 10 minutes. */
export function ExamTimer({ session, onExpire }: Props) {
  const [now, setNow] = useState(() => Date.now())
  const fired = useRef(false)
  const onExpireRef = useRef(onExpire)
  onExpireRef.current = onExpire

  useEffect(() => {
    const t = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(t)
  }, [])

  const left = remainingMs(session, now)
  const tone = timerTone(left)

  useEffect(() => {
    if (left <= 0 && !fired.current) {
      fired.current = true
      onExpireRef.current()
    }
  }, [left])

  return (
    <div className={`exam-timer exam-timer--${tone}`}>
      <span className="exam-timer__label">Còn lại</span>
      <span className="exam-timer__clock" role="timer" aria-label={`Thời gian còn lại ${formatClock(left)}`}>
        {formatClock(left)}
      </span>
      {/* one polite announcement when the warning starts, not every second */}
      <span className="visually-hidden" aria-live="polite">
        {tone === 'warning' ? 'Còn dưới 10 phút. Hết giờ bài sẽ được nộp tự động.' : ''}
      </span>
    </div>
  )
}
