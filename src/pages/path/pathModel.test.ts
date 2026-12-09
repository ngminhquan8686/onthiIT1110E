import { describe, expect, it } from 'vitest'
import type { Problem } from '../../problems/types'
import { CHAPTERS } from '../../problems/chapters'
import {
  arcAtY,
  buildStops,
  campArcs,
  currentStopIndex,
  layoutScene,
  nearestCamp,
  pointAtArc,
  prng,
  sampleTrail,
  type ChapterStop,
} from './pathModel'

const P = (id: string, chapter: Problem['chapter'], difficulty: Problem['difficulty'] = 'easy'): Problem => ({
  id,
  chapter,
  difficulty,
  title: id,
  statement: '',
  starterCode: '# YOUR CODE HERE',
  sampleTests: [],
  hiddenTests: [],
  solution: '',
})

const bank = [P('a1', 2), P('a2', 2, 'hard'), P('b1', 3, 'medium'), P('c1', 4), P('d1', 5), P('e1', 67), P('f1', 8)]

describe('buildStops / currentStopIndex', () => {
  it('base camp, one stop per chapter, summit', () => {
    const stops = buildStops(CHAPTERS, bank, [])
    expect(stops.map((s) => s.kind)).toEqual(['base', ...CHAPTERS.map(() => 'chapter'), 'summit'])
    const ch2 = stops[1] as ChapterStop
    expect(ch2.stage).toBe(1)
    expect(ch2.counts).toEqual({ easy: 1, medium: 0, hard: 1 })
    expect(ch2.next?.id).toBe('a1')
  })

  it('current = first chapter not fully solved; next = first unsolved problem', () => {
    const stops = buildStops(CHAPTERS, bank, ['a1'])
    expect(currentStopIndex(stops)).toBe(1)
    expect((stops[1] as ChapterStop).next?.id).toBe('a2')
    const later = buildStops(CHAPTERS, bank, ['a1', 'a2'])
    expect(currentStopIndex(later)).toBe(2)
    expect((later[1] as ChapterStop).complete).toBe(true)
    expect((later[1] as ChapterStop).next?.id).toBe('a1') // review from the start
  })

  it('all solved → summit; empty chapters are skipped', () => {
    const all = bank.map((p) => p.id)
    const stops = buildStops(CHAPTERS, bank, all)
    expect(currentStopIndex(stops)).toBe(stops.length - 1)
    const sparse = buildStops(CHAPTERS, [P('b1', 3)], [])
    expect(currentStopIndex(sparse)).toBe(2)
  })
})

describe('scene geometry', () => {
  const layout = layoutScene(1000, 8, { gap: 400, padTop: 300, padBottom: 300, px: 8 })

  it('camps climb from the bottom; summit is centred', () => {
    const ys = layout.camps.map((c) => c.y)
    for (let i = 1; i < ys.length; i++) expect(ys[i]).toBeLessThan(ys[i - 1])
    expect(layout.camps[7].x).toBe(layout.cx)
    for (const c of layout.camps) {
      expect(c.x % 8).toBe(0)
      expect(c.y % 8).toBe(0)
    }
  })

  it('trail passes through every camp and y maps monotonically to arc length', () => {
    const samples = sampleTrail(layout.camps)
    for (let i = 1; i < samples.length; i++) {
      expect(samples[i].y).toBeLessThanOrEqual(samples[i - 1].y)
      expect(samples[i].s).toBeGreaterThanOrEqual(samples[i - 1].s)
    }
    const arcs = campArcs(samples, layout.camps)
    arcs.forEach((s, i) => {
      const p = pointAtArc(samples, s)
      expect(Math.abs(p.x - layout.camps[i].x)).toBeLessThan(2)
      expect(Math.abs(p.y - layout.camps[i].y)).toBeLessThan(2)
    })
    expect(arcAtY(samples, layout.height + 100)).toBe(0)
    expect(arcAtY(samples, -100)).toBe(samples[samples.length - 1].s)
  })

  it('nearestCamp picks the closest arc', () => {
    expect(nearestCamp([0, 100, 200], 140)).toBe(1)
    expect(nearestCamp([0, 100, 200], 160)).toBe(2)
    expect(nearestCamp([0, 100, 200], -5)).toBe(0)
  })

  it('prng is deterministic', () => {
    const a = prng(7)
    const b = prng(7)
    expect([a(), a(), a()]).toEqual([b(), b(), b()])
  })
})
