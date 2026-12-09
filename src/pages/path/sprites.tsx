import { spriteRuns, type Palette, type Sprite } from '../../components/PixelArt'

/** Sprite drawn into the scene's own SVG (user units = CSS px), anchored bottom-centre at (x, y). */
export function SpriteG({
  sprite,
  palette,
  x,
  y,
  px,
  className,
}: {
  sprite: Sprite
  palette: Palette
  x: number
  y: number
  px: number
  className?: string
}) {
  const cols = Math.max(...sprite.map((r) => r.length))
  const ox = x - Math.floor(cols / 2) * px
  const oy = y - sprite.length * px
  return (
    <g className={className} transform={`translate(${ox} ${oy})`}>
      {spriteRuns(sprite).map((r, i) => (
        <rect key={i} x={r.x * px} y={r.y * px} width={r.w * px} height={px} fill={palette[r.c] ?? 'currentColor'} />
      ))}
    </g>
  )
}

export const TENT: Sprite = [
  '.....#.....',
  '....###....',
  '...##+##...',
  '..##+++##..',
  '.##++o++##.',
  '##++ooo++##',
  '#++ooooo++#',
]

export const FLAG_A: Sprite = [
  '|ffffff.',
  '|fffffff',
  '|ffffff.',
  '|.......',
  '|.......',
  '|.......',
  '|.......',
  '|.......',
  '||......',
]
export const FLAG_B: Sprite = [
  '|.fffff.',
  '|fffffff',
  '|ffffff.',
  '|f......',
  '|.......',
  '|.......',
  '|.......',
  '|.......',
  '||......',
]

export const FIRE_A: Sprite = ['..f..', '.fyf.', '.fyf.', 'w.w.w', '.www.']
export const FIRE_B: Sprite = ['.f...', '..ff.', '.fyf.', 'w.w.w', '.www.']

export const SUMMIT_STAR: Sprite = ['...y...', '...y...', '..yyy..', 'yyyyyyy', '..yyy..', '.yy.yy.', '.y...y.']

export const TENT_PALETTE: Palette = { '#': '#6d4b3a', '+': '#d9c08f', o: '#3a2a24' }
export const FIRE_PALETTE: Palette = { f: '#f08a3c', y: '#ffd95a', w: '#7a5236' }
