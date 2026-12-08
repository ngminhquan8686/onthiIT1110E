import type { ReactNode } from 'react'
import './ui.css'

type Props = {
  /** 0..1 (clamped). */
  value: number
  size?: number
  stroke?: number
  /** Accessible name, e.g. "Chương 4: đã giải 3/8 bài". */
  label: string
  /** Text inside the ring; defaults to the percentage. */
  children?: ReactNode
  tone?: 'accent' | 'success'
}

export function ProgressRing({ value, size = 56, stroke = 5, label, children, tone = 'accent' }: Props) {
  const v = Number.isFinite(value) ? Math.min(1, Math.max(0, value)) : 0
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const pct = Math.round(v * 100)
  return (
    <div
      className={`ring ring--${tone}`}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={pct}
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
        <circle className="ring__track" cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={stroke} />
        <circle
          className="ring__value"
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - v)}
          opacity={v === 0 ? 0 : 1}
        />
      </svg>
      <span className="ring__label" aria-hidden="true" style={{ fontSize: Math.max(11, size * 0.22) }}>
        {children ?? `${pct}%`}
      </span>
    </div>
  )
}
