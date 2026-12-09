export type ChapterId = 2 | 3 | 4 | 5 | 67 | 8
export type Difficulty = 'easy' | 'medium' | 'hard'

export interface TestCase {
  name?: string
  code: string
  stdin?: string
  expected: string
}

export interface Problem {
  id: string
  chapter: ChapterId
  title: string
  difficulty: Difficulty
  statement: string
  starterCode: string
  files?: Record<string, string>
  sampleTests: TestCase[]
  hiddenTests: TestCase[]
  solution: string
  /**
   * Lời giải chi tiết (Markdown, tiếng Việt): ý tưởng, các bước, lỗi hay gặp, độ phức tạp.
   * Mở cho người học sau khi nộp bài.
   */
  explanation?: string
  hint?: string
}

export type Verdict = 'AC' | 'WA' | 'RE' | 'TLE'

export interface TestResult {
  index: number
  hidden: boolean
  verdict: Verdict
  stdout: string
  error?: string
}
