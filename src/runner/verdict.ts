import type { Verdict } from '../problems/types'
import { outputsMatch } from './compare'

export function decideVerdict(stdout: string, error: string | undefined, expected: string): Verdict {
  if (error) return 'RE'
  return outputsMatch(stdout, expected) ? 'AC' : 'WA'
}
