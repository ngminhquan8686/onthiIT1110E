import { describe, expect, it } from 'vitest'
import { CHAPTER_SPRITES, SNAKE_FRAMES, spriteRuns } from './PixelArt'

describe('spriteRuns', () => {
  it('merges horizontal runs of one colour and skips transparent cells', () => {
    expect(spriteRuns(['.##+', '#..#'])).toEqual([
      { x: 1, y: 0, w: 2, c: '#' },
      { x: 3, y: 0, w: 1, c: '+' },
      { x: 0, y: 1, w: 1, c: '#' },
      { x: 3, y: 1, w: 1, c: '#' },
    ])
  })
  it('sprites are rectangular', () => {
    for (const s of [...Object.values(CHAPTER_SPRITES), ...SNAKE_FRAMES]) {
      expect(new Set(s.map((r) => r.length)).size).toBe(1)
    }
  })
})
