import { FLANK_EXP, FLANK_MAX, prng, type Sample, type SceneLayout } from './pathModel'

/**
 * Procedural pixel-art for the climb.
 *
 * The static landscape is painted cell by cell onto a tiny canvas (one canvas pixel per
 * art pixel, e.g. 160×512) and scaled up with `image-rendering: pixelated`, so it stays
 * crisp and cheap however tall the scene is. Things that move (twinkling stars, clouds)
 * are returned as rects for an SVG overlay. Colours are the --scene-* custom properties,
 * which do not change with the light/dark theme.
 */

export interface R {
  x: number
  y: number
  w: number
  h: number
  f: string
  c?: string
  d?: number
  o?: number
}

/** Sky bands from zenith (top) to dusk (bottom); stops are fractions of the scene height. */
export const SKY_STOPS = [0, 0.2, 0.34, 0.46, 0.57, 0.68, 0.79, 0.9, 1]
export const SKY_COLORS = ['sky-0', 'sky-1', 'sky-2', 'sky-3', 'sky-4', 'sky-5', 'sky-6', 'sky-7']

const PALETTE_KEYS = [
  ...SKY_COLORS,
  'star',
  'moon',
  'far',
  'far-shade',
  'forest',
  'forest-hi',
  'forest-shade',
  'rock',
  'rock-hi',
  'rock-shade',
  'snow',
  'snow-shade',
  'rim',
  'tree',
  'tree-hi',
  'trail',
  'trail-done',
  'trail-shadow',
  'cloud',
] as const
type Key = (typeof PALETTE_KEYS)[number]
export type ScenePalette = Record<Key, string>

export function readPalette(el: Element = document.documentElement): ScenePalette {
  const cs = getComputedStyle(el)
  const out = {} as ScenePalette
  for (const k of PALETTE_KEYS) out[k] = cs.getPropertyValue(`--scene-${k}`).trim() || '#000'
  return out
}

/** Cheap integer hash → [0, 1). */
function hash(a: number, b: number, seed: number): number {
  let h = (a * 374761393 + b * 668265263 + seed * 982451653) | 0
  h = Math.imul(h ^ (h >>> 13), 1274126177)
  h ^= h >>> 16
  return (h >>> 0) / 4294967296
}

export interface Overlay {
  twinkles: R[]
  clouds: R[]
}

/**
 * Paint the landscape onto `ctx` (size cols × rows, one unit per art pixel) and return
 * the animated overlay rects in CSS px.
 */
export function paintScene(
  sky: CanvasRenderingContext2D,
  land: CanvasRenderingContext2D,
  L: SceneLayout,
  samples: readonly Sample[],
  doneArc: number,
  P: ScenePalette,
  seed = 1110,
): Overlay {
  const { width: W, height: H, px, cx, peakY } = L
  const cols = Math.ceil(W / px)
  const rows = Math.ceil(H / px)
  const rnd = prng(seed)
  // sky (behind the overlay: twinkles, clouds) and land (in front) are separate canvases
  let ctx = sky
  const put = (c: number, r: number, color: string, w = 1, h = 1) => {
    ctx.fillStyle = color
    ctx.fillRect(c, r, w, h)
  }

  /* ---------- sky bands with dithered seams ---------- */
  const bandRow = SKY_STOPS.map((s) => Math.round((s * H) / px))
  for (let i = 0; i < SKY_COLORS.length; i++) {
    put(0, bandRow[i], P[SKY_COLORS[i] as Key], cols, bandRow[i + 1] - bandRow[i])
  }
  for (let i = 1; i < SKY_COLORS.length; i++) {
    const lower = P[SKY_COLORS[i] as Key]
    const b = bandRow[i]
    for (let r = b - 6; r < b; r++) {
      const depth = b - r // 1..6
      for (let c = 0; c < cols; c++) {
        const on =
          depth <= 2 ? (c + r) % 2 === 0 : depth <= 4 ? (c + r) % 4 === 0 && r % 2 === 0 : c % 6 === (r * 3) % 6 && r % 2 === 0
        if (on) put(c, r, lower)
      }
    }
  }

  /* ---------- stars + moon ---------- */
  const twinkles: R[] = []
  const starRows = Math.round(rows * 0.62)
  const nStars = Math.round((cols * starRows) / 140)
  for (let i = 0; i < nStars; i++) {
    const c = Math.floor(rnd() * cols)
    const t = Math.pow(rnd(), 1.6)
    const r = Math.floor(t * starRows)
    const big = rnd() < 0.07
    const tw = rnd() < 0.2
    const d = Math.round(rnd() * 4000)
    if (tw) {
      if (big) {
        twinkles.push({ x: c * px, y: (r - 1) * px, w: px, h: px * 3, f: 'var(--scene-star)', c: 'scene-twinkle', d })
        twinkles.push({ x: (c - 1) * px, y: r * px, w: px * 3, h: px, f: 'var(--scene-star)', c: 'scene-twinkle', d })
      } else {
        twinkles.push({ x: c * px, y: r * px, w: px, h: px, f: 'var(--scene-star)', c: 'scene-twinkle', d })
      }
      continue
    }
    ctx.globalAlpha = big ? 1 : 0.35 + 0.6 * (1 - t) * rnd() + 0.05
    if (big) {
      put(c, r - 1, P.star, 1, 3)
      put(c - 1, r, P.star, 3, 1)
    } else put(c, r, P.star)
  }
  ctx.globalAlpha = 1
  const mr = 6
  const mcx = Math.floor(cols * 0.82)
  const mcy = Math.max(mr + 2, Math.floor(rows * 0.04) + mr)
  for (let y = -mr; y <= mr; y++) {
    for (let x = -mr; x <= mr; x++) {
      const inDisc = x * x + y * y <= mr * mr + 1
      const bite = (x - 3) * (x - 3) + (y + 2) * (y + 2) <= (mr - 1) * (mr - 1)
      if (inDisc && !bite) put(mcx + x, mcy + y, P.moon)
    }
  }

  /* ---------- far ranges ---------- */
  ctx = land
  const ranges = [
    { base: 0.8, amp: 0.1, color: P.far, freq: 2.3, ph: rnd() * 6 },
    { base: 0.9, amp: 0.06, color: P['far-shade'], freq: 3.7, ph: rnd() * 6 },
  ]
  for (const g of ranges) {
    let j = 0
    for (let c = 0; c < cols; c++) {
      j = Math.max(-2, Math.min(2, j + (rnd() < 0.5 ? -1 : 1) * (rnd() < 0.45 ? 1 : 0)))
      const peak = Math.abs(Math.sin((c / cols) * Math.PI * g.freq + g.ph)) ** 1.5
      const top = Math.round(rows * (g.base + g.amp * (1 - peak))) + j
      put(c, top, g.color, 1, rows - top)
    }
  }

  /* ---------- main mountain (per cell) ---------- */
  const span = H - peakY
  const maxHalf = W * FLANK_MAX
  const topOf = (d: number) => {
    if (d <= px * 3) return peakY
    const t = Math.pow(d / maxHalf, 1 / FLANK_EXP)
    return t >= 1 ? Infinity : peakY + t * span
  }
  const snowLine = peakY + span * 0.15
  const rockLine = peakY + span * 0.48
  const ridgeX = (y: number) => {
    const t = (y - peakY) / span
    return cx + Math.sin(y / 240) * W * 0.06 * t + Math.cos(y / 83) * px * 2 * t
  }
  let edgeJ = 0
  let snowJ = 0
  let rockJ = 0
  for (let c = 0; c < cols; c++) {
    const x = c * px + px / 2
    const d = Math.abs(x - cx)
    edgeJ = Math.max(-3, Math.min(3, edgeJ + (rnd() < 0.5 ? -1 : 1)))
    snowJ = Math.max(-5, Math.min(5, snowJ + (rnd() < 0.5 ? -1 : 1) * (rnd() < 0.7 ? 1 : 2)))
    rockJ = Math.max(-5, Math.min(5, rockJ + (rnd() < 0.5 ? -1 : 1)))
    const top0 = topOf(d)
    if (!Number.isFinite(top0)) continue
    const topRow = Math.round(top0 / px) + (d > px * 6 ? edgeJ : 0)
    const snowRow = Math.round(snowLine / px) + snowJ
    const rockRow = Math.round(rockLine / px) + rockJ
    for (let r = Math.max(0, topRow); r < rows; r++) {
      const y = r * px + px / 2
      const rx = ridgeX(y)
      const shade = x > rx
      const nearRidge = Math.abs(x - rx) < px * 1.5
      const h = hash(c, r, seed)
      let col: string
      if (r < snowRow) {
        col = shade ? P['snow-shade'] : P.snow
        if (nearRidge && (c + r) % 2 === 0) col = P['snow-shade']
        if (!shade && r === topRow) col = P.star // moonlit crest
      } else if (r < rockRow) {
        // diagonal strata + speckle
        const strata = (r + Math.floor(c / 4) * (shade ? -1 : 1)) % 9 === 0
        col = shade ? P['rock-shade'] : P.rock
        if (strata) col = shade ? P.rock : P['rock-shade']
        else if (!shade && hash(Math.floor(c / 3), r, seed + 1) < 0.12) col = P['rock-hi']
        if (r - snowRow < 3 && h < 0.35 - (r - snowRow) * 0.1) col = shade ? P['snow-shade'] : P.snow // snow drips
        if (!shade && r === topRow) col = P.rim
      } else {
        col = shade ? P['forest-shade'] : P.forest
        const tuft = hash(Math.floor(c / 2), r, seed + 2)
        if (tuft < 0.08) col = shade ? P.forest : P['forest-hi']
        if (r - rockRow < 3 && h < 0.3) col = shade ? P['rock-shade'] : P.rock
      }
      put(c, r, col)
    }
  }

  /* ---------- trail ---------- */
  const stepArc = px * 2.2
  let nextAt = 0
  for (const s of samples) {
    if (s.s < nextAt) continue
    nextAt = s.s + stepArc
    const c = Math.round((s.x - px / 2) / px)
    const r = Math.round((s.y - px / 2) / px)
    const done = s.s <= doneArc + 0.5
    const onSnow = s.y < snowLine + px * 4
    put(c, r + 1, P['trail-shadow'])
    put(c, r, done ? P['trail-done'] : onSnow ? P['rock-hi'] : P.trail)
  }

  /* ---------- pines, kept off the trail and camps ---------- */
  const nearTrail = (x: number, y: number) => {
    for (let i = 0; i < samples.length; i += 2) {
      const s = samples[i]
      if (Math.abs(s.y - y) < px * 8 && Math.abs(s.x - x) < px * 5) return true
    }
    return false
  }
  const nearCamp = (x: number, y: number) =>
    L.camps.some((p) => Math.abs(p.x - x) < px * 14 && y - p.y > -px * 12 && y - p.y < px * 6)
  const treeCount = Math.round(cols * 1.1)
  for (let i = 0, tries = 0; i < treeCount && tries < treeCount * 8; tries++) {
    const y = rockLine + px * 8 + rnd() * (H - rockLine - px * 8)
    const x = rnd() * W
    const top = topOf(Math.abs(x - cx))
    if (!Number.isFinite(top) || y < top + px * 8) continue
    if (nearTrail(x, y) || nearCamp(x, y)) continue
    i++
    const c = Math.round(x / px)
    const r = Math.round(y / px)
    const big = rnd() < 0.35
    const widths = big ? [1, 3, 1, 3, 5, 3, 5, 7] : [1, 3, 3, 5]
    widths.forEach((w, k) => {
      const rr = r - (widths.length - k)
      const left = c - Math.floor(w / 2)
      put(left, rr, P.tree, w, 1)
      put(left, rr, P['tree-hi'])
    })
    put(c, r, P['rock-shade'], 1, big ? 2 : 1)
  }

  /* ---------- clouds (overlay, drifting) ---------- */
  const clouds: R[] = []
  for (let i = 0; i < 5; i++) {
    const y = Math.round((H * (0.5 + rnd() * 0.34)) / px) * px
    const x = Math.round((rnd() * W * 0.9) / px) * px
    const len = (7 + Math.floor(rnd() * 9)) * px
    const cls = `scene-cloud scene-cloud--${i % 2}`
    clouds.push({ x, y, w: len, h: px, f: 'var(--scene-cloud)', c: cls, o: 0.5 })
    clouds.push({ x: x + px * 2, y: y - px, w: len - px * 5, h: px, f: 'var(--scene-cloud)', c: cls, o: 0.5 })
    clouds.push({ x: x + px * 3, y: y + px, w: len - px, h: px, f: 'var(--scene-cloud)', c: cls, o: 0.35 })
  }

  return { twinkles, clouds }
}
