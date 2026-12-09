import { useEffect, useState, type CSSProperties } from 'react'

const COLORS = ['var(--color-mark)', 'var(--color-success)', 'var(--color-accent)', 'var(--ch3-ink)', 'var(--ch8-ink)']

/** Deterministic pseudo-random so the burst looks the same in tests / re-renders. */
function rand(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 233280
  return x - Math.floor(x)
}

/**
 * A short burst of pixel squares from the centre of its positioned parent.
 * Purely decorative (aria-hidden). Renders nothing when the user prefers reduced motion,
 * and removes itself after the animation.
 */
export function PixelBurst({ count = 22 }: { count?: number }) {
  const [alive, setAlive] = useState(true)
  const reduce =
    typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches === true
  useEffect(() => {
    const t = window.setTimeout(() => setAlive(false), 1300)
    return () => window.clearTimeout(t)
  }, [])
  if (!alive || reduce) return null
  return (
    <span className="burst" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => {
        const a = (i / count) * Math.PI * 2 + rand(i) * 0.5
        const d = 60 + rand(i + 50) * 90
        const style = {
          '--dx': `${Math.round(Math.cos(a) * d)}px`,
          '--dy': `${Math.round(Math.sin(a) * d * 0.7 - 30)}px`,
          '--s': `${4 + Math.round(rand(i + 99) * 2) * 2}px`,
          '--delay': `${Math.round(rand(i + 7) * 90)}ms`,
          background: COLORS[i % COLORS.length],
        } as CSSProperties
        return <span key={i} className="burst__px" style={style} />
      })}
    </span>
  )
}
