import { isValidElement, type ReactElement, type ReactNode } from 'react'
import ReactMarkdown, { type Components } from 'react-markdown'
import remarkGfm from 'remark-gfm'
import type { Problem } from '../problems/types'
import { CodeBlock } from './CodeBlock'
import { PixelArt, type Sprite } from './PixelArt'
import '../pages/pages.css'
import './solution.css'

/* One small pixel glyph per explanation section, keyed by the heading's first word. */
const SECTION_SPRITES: { match: RegExp; tone: string; sprite: Sprite }[] = [
  {
    match: /^ý tưởng/i,
    tone: 'idea',
    sprite: ['..###..', '.#+++#.', '#+++++#', '#+++++#', '.#+++#.', '..###..', '..#.#..', '..###..'],
  },
  {
    match: /^từng bước|^các bước/i,
    tone: 'steps',
    sprite: ['.....##', '.....##', '...####', '...####', '.######', '.######', '#######', '#######'],
  },
  {
    match: /^lỗi/i,
    tone: 'pitfall',
    sprite: ['...#...', '..###..', '..#+#..', '.##+##.', '.#####.', '###+###', '#######', '.......'],
  },
  {
    match: /^độ phức tạp/i,
    tone: 'cost',
    sprite: ['.#####.', '#+++++#', '#++#++#', '#++#++#', '#++##+#', '#+++++#', '.#####.', '.......'],
  },
]

function textOf(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(textOf).join('')
  if (isValidElement(node)) return textOf((node as ReactElement<{ children?: ReactNode }>).props.children)
  return ''
}

const mdComponents: Components = {
  // Fenced blocks → highlighted well. (Inline `code` keeps the default chip.)
  pre({ children }) {
    const child = Array.isArray(children) ? children[0] : children
    const props = isValidElement(child) ? (child as ReactElement<{ className?: string; children?: ReactNode }>).props : null
    const code = textOf(props?.children ?? children)
    const lang = /language-(\w+)/.exec(props?.className ?? '')?.[1]
    return <CodeBlock code={code} numbers={false} lang={!lang || lang === 'python' || lang === 'py' ? 'python' : 'text'} />
  },
  h3({ children }) {
    const t = textOf(children).trim()
    const s = SECTION_SPRITES.find((x) => x.match.test(t))
    return (
      <h3 className={`sol-h sol-h--${s?.tone ?? 'plain'}`}>
        {s && (
          <span className="sol-h__icon">
            <PixelArt sprite={s.sprite} palette={{ '#': 'currentColor', '+': 'var(--sol-fill)' }} px={2.25} />
          </span>
        )}
        {children}
      </h3>
    )
  },
}

/** Detailed explanation (Vietnamese markdown) + the reference solution with a copy button. */
export function SolutionView({ problem, lead }: { problem: Problem; lead?: ReactNode }) {
  return (
    <div className="solution">
      {lead}
      {problem.explanation ? (
        <div className="md solution__md" lang="vi">
          <ReactMarkdown remarkPlugins={[remarkGfm]} components={mdComponents}>
            {problem.explanation}
          </ReactMarkdown>
        </div>
      ) : null}
      <section className="solution__code" aria-label="Lời giải mẫu">
        <CodeBlock code={problem.solution} label="Lời giải mẫu · Python 3" copy />
      </section>
    </div>
  )
}
