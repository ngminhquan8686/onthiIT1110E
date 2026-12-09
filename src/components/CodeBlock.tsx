import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { classHighlighter, highlightCode } from '@lezer/highlight'
import { pythonLanguage } from '@codemirror/lang-python'
import './solution.css'

/**
 * Read-only Python code with the same syntax colours as the editor (classHighlighter
 * emits `tok-*` classes; solution.css maps them to the --syntax-* tokens). No editor
 * instance, so it is cheap to render many of them (exam result page).
 */
export function highlightPython(code: string): ReactNode[][] {
  const lines: ReactNode[][] = [[]]
  const tree = pythonLanguage.parser.parse(code)
  let k = 0
  highlightCode(
    code,
    tree,
    classHighlighter,
    (text, classes) => {
      const line = lines[lines.length - 1]
      line.push(classes ? <span key={k++} className={classes}>{text}</span> : text)
    },
    () => {
      lines.push([])
    },
  )
  return lines
}

type Props = {
  code: string
  /** Shows a "Sao chép" button in a small header bar with this label. */
  label?: string
  copy?: boolean
  numbers?: boolean
  lang?: 'python' | 'text'
}

export function CodeBlock({ code, label, copy = false, numbers = true, lang = 'python' }: Props) {
  const text = code.replace(/\s+$/, '')
  const lines = useMemo(
    () => (lang === 'python' ? highlightPython(text) : text.split('\n').map((l) => [l])),
    [text, lang],
  )
  return (
    <figure className="codeblock">
      {(label || copy) && (
        <figcaption className="codeblock__bar">
          <span className="codeblock__label">{label}</span>
          {copy && <CopyButton text={text} />}
        </figcaption>
      )}
      <pre className={numbers ? 'codeblock__pre codeblock__pre--numbered' : 'codeblock__pre'}>
        <code>
          {lines.map((l, i) => (
            <span key={i} className="codeblock__line">
              {l.length ? l : ' '}
              {'\n'}
            </span>
          ))}
        </code>
      </pre>
    </figure>
  )
}

function CopyButton({ text }: { text: string }) {
  const [state, setState] = useState<'idle' | 'done' | 'fail'>('idle')
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(timer.current), [])
  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setState('done')
    } catch {
      setState('fail')
    }
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setState('idle'), 1800)
  }
  return (
    <button type="button" className={`codeblock__copy is-${state}`} onClick={onCopy}>
      <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" className="pixel">
        {state === 'done' ? (
          <path d="M2 8h2v2h2v2h2v-2h2V8h2V6h2V4h-2v2h-2v2H8v2H6V8H4V6H2z" fill="currentColor" />
        ) : (
          <path d="M5 1h9v10h-2V3H5zM2 4h8v11H2zm2 2v7h4V6z" fill="currentColor" fillRule="evenodd" />
        )}
      </svg>
      <span aria-live="polite">{state === 'done' ? 'Đã chép' : state === 'fail' ? 'Không chép được' : 'Sao chép'}</span>
    </button>
  )
}
