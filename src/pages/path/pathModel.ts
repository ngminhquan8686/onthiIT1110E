import type { ChapterId, Difficulty, Problem } from '../../problems/types'
import type { ChapterMeta } from '../../problems/chapters'

/* ======================= Stops (data) ======================= */

export type StopKind = 'base' | 'chapter' | 'summit'

export interface ChapterStop {
  kind: 'chapter'
  /** 1-based stage number among the chapters. */
  stage: number
  chapter: ChapterMeta
  problems: Problem[]
  solvedIds: string[]
  counts: Record<Difficulty, number>
  /** First unsolved problem, or the first problem when all are solved. */
  next: Problem | undefined
  complete: boolean
}
export type Stop = { kind: 'base' } | ChapterStop | { kind: 'summit' }

export function buildStops(chapters: readonly ChapterMeta[], all: readonly Problem[], solved: readonly string[]): Stop[] {
  const solvedSet = new Set(solved)
  const stops: Stop[] = [{ kind: 'base' }]
  chapters.forEach((chapter, i) => {
    const problems = all.filter((p) => p.chapter === chapter.id)
    const solvedIds = problems.filter((p) => solvedSet.has(p.id)).map((p) => p.id)
    const counts: Record<Difficulty, number> = { easy: 0, medium: 0, hard: 0 }
    for (const p of problems) counts[p.difficulty]++
    stops.push({
      kind: 'chapter',
      stage: i + 1,
      chapter,
      problems,
      solvedIds,
      counts,
      next: problems.find((p) => !solvedSet.has(p.id)) ?? problems[0],
      complete: problems.length > 0 && solvedIds.length === problems.length,
    })
  })
  stops.push({ kind: 'summit' })
  return stops
}

/**
 * Where the student is: the first chapter that isn't fully solved (chapters with no
 * problems are skipped), or the summit when every chapter is done.
 */
export function currentStopIndex(stops: readonly Stop[]): number {
  const i = stops.findIndex((s) => s.kind === 'chapter' && s.problems.length > 0 && !s.complete)
  return i === -1 ? stops.length - 1 : i
}

export function chapterIdOf(stop: Stop): ChapterId | null {
  return stop.kind === 'chapter' ? stop.chapter.id : null
}

/* ======================= Geometry (scene) ======================= */

export interface Pt {
  x: number
  y: number
}
export interface Sample extends Pt {
  /** Cumulative arc length from the base camp. */
  s: number
  /** Horizontal direction of travel at this sample (+1 right, -1 left). */
  dir: 1 | -1
}

export interface SceneLayout {
  width: number
  height: number
  /** Pixel size of the art grid. */
  px: number
  camps: Pt[]
  /** Horizontal centre of the mountain. */
  cx: number
  /** y of the summit peak. */
  peakY: number
  /** Half-width of the mountain body at a given y. */
  halfWidth: (y: number) => number
}

export interface LayoutOptions {
  /** Vertical distance between camps. */
  gap: number
  /** Empty sky above the summit / space below the base camp (so both can reach viewport centre). */
  padTop: number
  padBottom: number
  px: number
}

/** Mountain flank shape: half-width = FLANK_MAX·W · t^FLANK_EXP (t = 0 at the peak, 1 at the foot). */
export const FLANK_EXP = 0.55
export const FLANK_MAX = 0.43

/** Snap to the art grid. */
export const snap = (v: number, px: number) => Math.round(v / px) * px

/**
 * Camps from the bottom (index 0 = base camp) to the summit, switchbacking across a
 * mountain whose body narrows toward the peak.
 */
export function layoutScene(width: number, stopCount: number, o: LayoutOptions): SceneLayout {
  const px = o.px
  const w = Math.max(px * 40, snap(width, px))
  const height = snap(o.padTop + o.gap * (stopCount - 1) + o.padBottom, px)
  const cx = snap(w / 2, px)
  const peakY = snap(o.padTop - px * 6, px)
  const baseY = height
  const maxHalf = w * FLANK_MAX
  const halfWidth = (y: number) => {
    if (y <= peakY) return 0
    const t = Math.min(1, (y - peakY) / (baseY - peakY))
    // convex flank: a broad shoulder under the peak, spreading toward the foot
    return Math.max(px * 3, maxHalf * Math.pow(t, FLANK_EXP))
  }
  const camps: Pt[] = []
  for (let i = 0; i < stopCount; i++) {
    const y = snap(height - o.padBottom - i * o.gap, px)
    const last = i === stopCount - 1
    const side = i % 2 === 0 ? -1 : 1
    const amp = last ? 0 : Math.min(w * 0.24, halfWidth(y) * 0.5)
    camps.push({ x: snap(cx + side * amp, px), y })
  }
  return { width: w, height, px, camps, cx, peakY, halfWidth }
}

/** Catmull-Rom through the camps, sampled roughly every `step` px, with arc length. */
export function sampleTrail(camps: readonly Pt[], step = 6): Sample[] {
  if (camps.length === 0) return []
  if (camps.length === 1) return [{ ...camps[0], s: 0, dir: 1 }]
  const out: Sample[] = []
  let s = 0
  let prev: Pt | null = null
  for (let i = 0; i < camps.length - 1; i++) {
    const p0 = camps[Math.max(0, i - 1)]
    const p1 = camps[i]
    const p2 = camps[i + 1]
    const p3 = camps[Math.min(camps.length - 1, i + 2)]
    const segLen = Math.hypot(p2.x - p1.x, p2.y - p1.y)
    const n = Math.max(4, Math.ceil((segLen * 1.3) / step))
    for (let k = 0; k < n; k++) {
      const t = k / n
      const t2 = t * t
      const t3 = t2 * t
      const x =
        0.5 * (2 * p1.x + (-p0.x + p2.x) * t + (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 + (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3)
      let y =
        0.5 * (2 * p1.y + (-p0.y + p2.y) * t + (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 + (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t3)
      // keep the climb monotonic (y never goes back down), so y → trail position is a function
      if (prev && y > prev.y) y = prev.y
      if (prev) s += Math.hypot(x - prev.x, y - prev.y)
      const dir: 1 | -1 = prev && x < prev.x ? -1 : 1
      out.push({ x, y, s, dir })
      prev = { x, y }
    }
  }
  const last = camps[camps.length - 1]
  if (prev) s += Math.hypot(last.x - prev.x, last.y - prev.y)
  out.push({ ...last, s, dir: prev && last.x < prev.x ? -1 : 1 })
  // first sample has no predecessor: copy the next one's direction
  if (out.length > 1) out[0].dir = out[1].dir
  return out
}

/** Arc length of the trail point at height y (samples are ordered with non-increasing y). */
export function arcAtY(samples: readonly Sample[], y: number): number {
  if (samples.length === 0) return 0
  if (y >= samples[0].y) return 0
  const last = samples[samples.length - 1]
  if (y <= last.y) return last.s
  let lo = 0
  let hi = samples.length - 1
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1
    if (samples[mid].y > y) lo = mid
    else hi = mid
  }
  const a = samples[lo]
  const b = samples[hi]
  const t = a.y === b.y ? 0 : (a.y - y) / (a.y - b.y)
  return a.s + (b.s - a.s) * t
}

/** Point on the trail at arc length s (clamped). */
export function pointAtArc(samples: readonly Sample[], s: number): Sample {
  if (samples.length === 0) return { x: 0, y: 0, s: 0, dir: 1 }
  if (s <= 0) return samples[0]
  const last = samples[samples.length - 1]
  if (s >= last.s) return last
  let lo = 0
  let hi = samples.length - 1
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1
    if (samples[mid].s < s) lo = mid
    else hi = mid
  }
  const a = samples[lo]
  const b = samples[hi]
  const t = b.s === a.s ? 0 : (s - a.s) / (b.s - a.s)
  return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, s, dir: b.dir }
}

/** Arc length at each camp (camps lie exactly on the sampled trail). */
export function campArcs(samples: readonly Sample[], camps: readonly Pt[]): number[] {
  return camps.map((c) => arcAtY(samples, c.y))
}

/** Index of the camp whose arc length is closest to s. */
export function nearestCamp(arcs: readonly number[], s: number): number {
  let best = 0
  for (let i = 1; i < arcs.length; i++) if (Math.abs(arcs[i] - s) < Math.abs(arcs[best] - s)) best = i
  return best
}

/** Small deterministic PRNG (mulberry32) so the scene is identical on every render. */
export function prng(seed: number): () => number {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
