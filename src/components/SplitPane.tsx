import { useCallback, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react'
import { clampRatio, loadRatio, saveRatio } from './splitRatio'
import './workspace.css'

type Props = {
  /** horizontal = panes side by side (draggable vertical bar); vertical = stacked panes. */
  direction: 'horizontal' | 'vertical'
  /** localStorage key for the ratio (prefixed `split:`). */
  storageKey: string
  /** Size of the first pane as a fraction of the container (0.2..0.8). */
  defaultRatio?: number
  /** Accessible name for the drag handle. */
  label: string
  className?: string
  children: [ReactNode, ReactNode]
}

const STEP = 0.02

/**
 * Two panes with a draggable, keyboard-operable divider. The ratio is saved per storageKey.
 * Under 900px both directions stack vertically (CSS) and the divider is hidden.
 */
export function SplitPane({ direction, storageKey, defaultRatio = 0.5, label, className, children }: Props) {
  const [ratio, setRatio] = useState(() => loadRatio(storageKey, defaultRatio))
  const [dragging, setDragging] = useState(false)
  const boxRef = useRef<HTMLDivElement>(null)
  const ratioRef = useRef(ratio)
  ratioRef.current = ratio

  const horizontal = direction === 'horizontal'

  const update = useCallback(
    (r: number, persist: boolean) => {
      const c = clampRatio(r)
      setRatio(c)
      if (persist) saveRatio(storageKey, c)
    },
    [storageKey],
  )

  const fromPointer = (e: PointerEvent) => {
    const box = boxRef.current?.getBoundingClientRect()
    if (!box) return ratioRef.current
    return horizontal ? (e.clientX - box.left) / box.width : (e.clientY - box.top) / box.height
  }

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return
    e.preventDefault()
    e.currentTarget.setPointerCapture(e.pointerId)
    setDragging(true)
  }
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragging) return
    update(fromPointer(e), false)
  }
  const endDrag = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragging) return
    setDragging(false)
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId)
    saveRatio(storageKey, ratioRef.current)
  }

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const less = horizontal ? 'ArrowLeft' : 'ArrowUp'
    const more = horizontal ? 'ArrowRight' : 'ArrowDown'
    let next: number | null = null
    if (e.key === less) next = ratio - STEP
    else if (e.key === more) next = ratio + STEP
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = 1
    if (next !== null) {
      e.preventDefault()
      update(next, true)
    }
  }

  const style = { '--split': `${(ratio * 100).toFixed(2)}%` } as CSSProperties
  const cls = ['split', `split--${direction}`, dragging && 'is-dragging', className].filter(Boolean).join(' ')

  return (
    <div ref={boxRef} className={cls} style={style}>
      <div className="split__pane split__pane--first">{children[0]}</div>
      <div
        className="split__gutter"
        role="separator"
        aria-label={label}
        aria-orientation={horizontal ? 'vertical' : 'horizontal'}
        aria-valuemin={20}
        aria-valuemax={80}
        aria-valuenow={Math.round(ratio * 100)}
        tabIndex={0}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onDoubleClick={() => update(defaultRatio, true)}
        onKeyDown={onKeyDown}
        title="Kéo để đổi kích thước · nháy đúp để đặt lại"
      />
      <div className="split__pane split__pane--second">{children[1]}</div>
    </div>
  )
}
