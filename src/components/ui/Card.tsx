import type { ElementType, HTMLAttributes } from 'react'
import './ui.css'

type Props = HTMLAttributes<HTMLElement> & {
  as?: ElementType
  padding?: 'none' | 'sm' | 'md'
  /** Hover lift for cards that are themselves a link/button target. */
  interactive?: boolean
}

export function Card({ as: Tag = 'div', padding = 'md', interactive, className, ...rest }: Props) {
  const cls = ['card', `card--pad-${padding}`, interactive && 'card--interactive', className].filter(Boolean).join(' ')
  return <Tag className={cls} {...rest} />
}
