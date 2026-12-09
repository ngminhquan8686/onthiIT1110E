import type { ChapterId, Problem } from './types'
import { ch2 } from './ch2'
import { ch3 } from './ch3'
import { ch4 } from './ch4'
import { ch5 } from './ch5'
import { ch67 } from './ch67'
import { ch8 } from './ch8'

export const allProblems: Problem[] = [...ch2, ...ch3, ...ch4, ...ch5, ...ch67, ...ch8]

export function problemsByChapter(ch: ChapterId): Problem[] {
  return allProblems.filter((p) => p.chapter === ch)
}

export function getProblem(id: string): Problem | undefined {
  return allProblems.find((p) => p.id === id)
}
