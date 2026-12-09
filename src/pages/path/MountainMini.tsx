import { spriteRuns } from '../../components/PixelArt'

/**
 * A small pixel mountain for the dashboard teaser: six camp flags on a switchback,
 * the summit star, and the snake at the current camp. Decorative (aria-hidden);
 * the surrounding link carries the text.
 */
const W = 96
const H = 60

// camp positions (grid units), base → summit
const CAMPS: [number, number][] = [
  [30, 55],
  [64, 48],
  [34, 41],
  [60, 34],
  [40, 27],
  [56, 20],
  [47, 13],
]
const SUMMIT: [number, number] = [48, 6]

function mountainRows() {
  const out: { x: number; y: number; w: number; f: string }[] = []
  for (let y = 4; y < H; y++) {
    const t = (y - 4) / (H - 4)
    const half = Math.max(1, Math.round(44 * Math.pow(t, 0.62)))
    const l = 48 - half
    const r = 48 + half
    const ridge = 48 + Math.round(Math.sin(y / 6) * 3 * t)
    const zone = t < 0.22 ? 'snow' : t < 0.55 ? 'rock' : 'forest'
    out.push({ x: l, y, w: ridge - l, f: `var(--scene-${zone})` })
    out.push({ x: ridge, y, w: r - ridge, f: `var(--scene-${zone}-shade)` })
  }
  return out
}
const ROWS = mountainRows()

const STARS: [number, number][] = [
  [6, 4],
  [14, 10],
  [22, 3],
  [78, 5],
  [88, 12],
  [70, 2],
  [9, 18],
  [84, 22],
]

const SNAKE = ['..##', '.##.', '##..']

export function MountainMini({ current, done }: { current: number; done: number }) {
  // trail: straight pixel steps between camps
  const trail: [number, number][] = []
  const pts = [...CAMPS, SUMMIT]
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i]
    const [x1, y1] = pts[i + 1]
    const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))
    for (let k = 0; k < n; k += 3) trail.push([Math.round(x0 + ((x1 - x0) * k) / n), Math.round(y0 + ((y1 - y0) * k) / n)])
  }
  const doneUntil = pts[Math.min(current, pts.length - 1)][1]
  const [sx, sy] = pts[Math.min(current, pts.length - 1)]
  return (
    <svg className="pixel mountain-mini" viewBox={`0 0 ${W} ${H}`} aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMax meet">
      <rect width={W} height={H} fill="var(--scene-sky-1)" />
      <rect y={H * 0.55} width={W} height={H * 0.25} fill="var(--scene-sky-4)" />
      <rect y={H * 0.8} width={W} height={H * 0.2} fill="var(--scene-sky-6)" />
      {STARS.map(([x, y], i) => (
        <rect key={i} x={x} y={y} width={1} height={1} fill="var(--scene-star)" className={i % 3 === 0 ? 'scene-twinkle' : undefined} />
      ))}
      <rect x={80} y={6} width={4} height={4} fill="var(--scene-moon)" />
      <rect x={82} y={6} width={2} height={2} fill="var(--scene-sky-1)" />
      {ROWS.map((r, i) => (
        <rect key={i} x={r.x} y={r.y} width={r.w} height={1} fill={r.f} />
      ))}
      {trail.map(([x, y], i) => (
        <rect key={i} x={x} y={y} width={1} height={1} fill={y >= doneUntil ? 'var(--scene-trail-done)' : 'var(--scene-trail)'} opacity={y >= doneUntil ? 1 : 0.7} />
      ))}
      {CAMPS.slice(1).map(([x, y], i) => {
        const idx = i + 1
        const color = idx <= done ? 'var(--scene-trail-done)' : idx === current ? '#ff7a59' : '#8b86b5'
        return (
          <g key={idx}>
            <rect x={x + 2} y={y - 5} width={1} height={5} fill="#d8d2f0" />
            <rect x={x + 3} y={y - 5} width={3} height={2} fill={color} />
          </g>
        )
      })}
      <rect x={SUMMIT[0] - 1} y={SUMMIT[1] - 5} width={1} height={5} fill="#d8d2f0" />
      <rect x={SUMMIT[0]} y={SUMMIT[1] - 5} width={4} height={2} fill="var(--scene-trail-done)" />
      <g transform={`translate(${sx - 2} ${sy - 3})`} className="mountain-mini__snake">
        {spriteRuns(SNAKE).map((r, i) => (
          <rect key={i} x={r.x} y={r.y} width={r.w} height={1} fill="#4a8ad8" />
        ))}
        <rect x={3} y={0} width={1} height={1} fill="#f2c230" />
      </g>
    </svg>
  )
}
