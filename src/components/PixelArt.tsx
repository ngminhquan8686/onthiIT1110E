import { memo, type SVGProps } from 'react'
import type { ChapterId } from '../problems/types'

/**
 * Tiny pixel-art renderer. A sprite is a list of equal-length rows; each character
 * picks a colour from the palette ('.' or ' ' = transparent). Horizontal runs of one
 * colour merge into one rect, so a 16×10 sprite is a handful of nodes.
 */
export type Sprite = readonly string[]
export type Palette = Record<string, string>

export type Run = { x: number; y: number; w: number; c: string }

/** Pure: sprite rows → merged horizontal runs (exported for tests). */
export function spriteRuns(rows: Sprite): Run[] {
  const out: Run[] = []
  rows.forEach((row, y) => {
    let x = 0
    while (x < row.length) {
      const c = row[x]
      if (c === '.' || c === ' ') {
        x++
        continue
      }
      let w = 1
      while (x + w < row.length && row[x + w] === c) w++
      out.push({ x, y, w, c })
      x += w
    }
  })
  return out
}

type Props = Omit<SVGProps<SVGSVGElement>, 'children'> & {
  sprite: Sprite
  palette: Palette
  /** Size of one sprite pixel in CSS px. */
  px?: number
  /** Accessible name; omit for decorative art (aria-hidden). */
  title?: string
}

export const PixelArt = memo(function PixelArt({ sprite, palette, px = 3, title, className, ...rest }: Props) {
  const cols = Math.max(...sprite.map((r) => r.length))
  const runs = spriteRuns(sprite)
  return (
    <svg
      className={['pixel', className].filter(Boolean).join(' ')}
      width={cols * px}
      height={sprite.length * px}
      viewBox={`0 0 ${cols} ${sprite.length}`}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
      {...rest}
    >
      {runs.map((r, i) => (
        <rect key={i} x={r.x} y={r.y} width={r.w} height={1} fill={palette[r.c] ?? 'currentColor'} />
      ))}
    </svg>
  )
})

/* ---------------- sprites ---------------- */

const INK: Palette = { '#': 'currentColor', '+': 'var(--px-fill, currentColor)', o: 'var(--px-hi, currentColor)' }

/** One 10×10 glyph per chapter, drawn for this app. */
export const CHAPTER_SPRITES: Record<ChapterId, Sprite> = {
  // decision diamond — if / else, loops
  2: [
    '....##....',
    '...#++#...',
    '..#++++#..',
    '.#++##++#.',
    '#++#..#++#',
    '#++#..#++#',
    '.#++##++#.',
    '..#++++#..',
    '...#++#...',
    '....##....',
  ],
  // λ — functions
  3: [
    '.###......',
    '....#.....',
    '....##....',
    '.....#....',
    '.....##...',
    '....#.#...',
    '...##.##..',
    '..##...#..',
    '.##....##.',
    '##......##',
  ],
  // Aa — strings
  4: [
    '..........',
    '..##......',
    '.#++#.....',
    '#+..+#....',
    '#+..+#.##.',
    '######+..#',
    '#+..+##..#',
    '#+..+#+..#',
    '#+..+#.###',
    '..........',
  ],
  // [··] — collections
  5: [
    '###....###',
    '#........#',
    '#.++..++.#',
    '#.++..++.#',
    '#........#',
    '#.++..++.#',
    '#.++..++.#',
    '#........#',
    '###....###',
    '..........',
  ],
  // folder — modules & files
  67: [
    '..........',
    '.####.....',
    '#++++#....',
    '#++++#####',
    '##########',
    '#oooooooo#',
    '#oooooooo#',
    '#oooooooo#',
    '#oooooooo#',
    '##########',
  ],
  // cube — classes & objects
  8: [
    '....##....',
    '..##oo##..',
    '##oooooo##',
    '#+##oo##.#',
    '#+++##...#',
    '#+++#....#',
    '#+++#....#',
    '#+++#....#',
    '.##+#..##.',
    '...###....',
  ],
}

export function ChapterGlyph({ id, px = 2.4, className }: { id: ChapterId; px?: number; className?: string }) {
  return <PixelArt sprite={CHAPTER_SPRITES[id]} palette={INK} px={px} className={className} />
}

export const CHECK_SPRITE: Sprite = [
  '.......##',
  '......##.',
  '##...##..',
  '.##.##...',
  '..###....',
  '...#.....',
]

export const MOUNTAIN_SPRITE: Sprite = [
  '.......#.....',
  '......###....',
  '.....#+#+#...',
  '....#######..',
  '...###.#####.',
  '..#####..####',
  '.######...###',
  '#############',
]

export const FLAG_SPRITE: Sprite = [
  '#+++++.',
  '#++++++',
  '#+++++.',
  '#+.....',
  '#......',
  '#......',
  '#......',
  '##.....',
]

export const LOCK_SPRITE: Sprite = ['.####.', '##..##', '#....#', '######', '##oo##', '##oo##', '######']

export const STAR_SPRITE: Sprite = ['...#...', '...#...', '..###..', '#######', '..###..', '.##.##.', '.#...#.']

/** The mascot: a small Python snake (blue body, yellow belly, red tongue). Two frames for a wiggle. */
export const SNAKE_FRAMES: readonly Sprite[] = [
  [
    '..........###..',
    '.........##o##.',
    '.........#####r',
    '....###...##...',
    '...##+##..##...',
    '..##...##.##...',
    '.##.....###....',
    '##.............',
  ],
  [
    '..........###..',
    '.........##o##.',
    '.........#####.',
    '...###....##..r',
    '..##+##...##...',
    '.##...##.##....',
    '##.....###.....',
    '...............',
  ],
]

export const SNAKE_PALETTE: Palette = {
  '#': '#3b78c4',
  '+': '#f2c230',
  o: '#fdf6dc',
  r: '#e8504a',
}
