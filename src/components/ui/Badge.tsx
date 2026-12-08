import type { HTMLAttributes, ReactNode } from 'react'
import './ui.css'

export type BadgeTone = 'neutral' | 'accent' | 'success' | 'danger' | 'warning' | 'info'

type Props = HTMLAttributes<HTMLSpanElement> & {
  tone?: BadgeTone
  /** Monospace figures, e.g. "3/5" or "Ch 4". */
  mono?: boolean
  icon?: ReactNode
}

/** Small status label. Colour is never the only signal: always pass text. */
export function Badge({ tone = 'neutral', mono, icon, className, children, ...rest }: Props) {
  const cls = ['badge', `badge--${tone}`, mono && 'badge--mono', className].filter(Boolean).join(' ')
  return (
    <span className={cls} {...rest}>
      {icon}
      {children}
    </span>
  )
}
