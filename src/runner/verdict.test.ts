import { describe, expect, it } from 'vitest'
import { decideVerdict } from './verdict'

describe('decideVerdict', () => {
  it('RE when there is an error', () => expect(decideVerdict('1\n', 'Traceback', '1')).toBe('RE'))
  it('AC when output matches', () => expect(decideVerdict('1 \n\n', undefined, '1')).toBe('AC'))
  it('WA when output differs', () => expect(decideVerdict('2', undefined, '1')).toBe('WA'))
})
