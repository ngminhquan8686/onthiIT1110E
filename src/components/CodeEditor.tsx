import { useMemo, useRef } from 'react'
import CodeMirror from '@uiw/react-codemirror'
import { python } from '@codemirror/lang-python'
import { EditorView, keymap } from '@codemirror/view'
import { EditorState, Prec } from '@codemirror/state'
import { HighlightStyle, indentUnit, syntaxHighlighting } from '@codemirror/language'
import { tags as t } from '@lezer/highlight'
import './workspace.css'

/**
 * Theme built from the design tokens (`--code-*`, `--syntax-*`), so it follows
 * light/dark through CSS variables without re-creating the editor.
 */
const tokenTheme = EditorView.theme({
  '&': {
    height: '100%',
    backgroundColor: 'var(--code-bg)',
    color: 'var(--code-text)',
    fontSize: 'var(--text-code)',
  },
  '&.cm-focused': {
    outline: '2px solid var(--color-focus)',
    outlineOffset: '-2px',
  },
  '.cm-scroller': {
    fontFamily: 'var(--font-mono)',
    lineHeight: 'var(--leading-code)',
    fontVariantLigatures: 'none',
  },
  '.cm-content': { caretColor: 'var(--code-cursor)', padding: 'var(--space-2) 0' },
  '.cm-cursor, .cm-dropCursor': { borderLeftColor: 'var(--code-cursor)', borderLeftWidth: '2px' },
  '&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection':
    { backgroundColor: 'var(--code-selection)' },
  '.cm-activeLine': { backgroundColor: 'var(--code-active-line)' },
  '.cm-gutters': {
    backgroundColor: 'var(--code-gutter-bg)',
    color: 'var(--code-gutter-text)',
    borderRight: '1px solid var(--code-gutter-border)',
  },
  '.cm-activeLineGutter': { backgroundColor: 'var(--code-active-gutter)', color: 'var(--code-text)' },
  '.cm-lineNumbers .cm-gutterElement': { padding: '0 var(--space-2) 0 var(--space-3)', minWidth: '3ch' },
  '.cm-foldGutter .cm-gutterElement': { padding: '0 var(--space-1)' },
  '.cm-selectionMatch, .cm-searchMatch': { backgroundColor: 'var(--code-match)' },
  '&.cm-focused .cm-matchingBracket': {
    backgroundColor: 'var(--code-match)',
    outline: '1px solid var(--code-border)',
  },
  '&.cm-focused .cm-nonmatchingBracket': { color: 'var(--syntax-invalid)' },
  '.cm-tooltip': {
    backgroundColor: 'var(--color-surface)',
    color: 'var(--color-text)',
    border: '1px solid var(--color-border)',
    borderRadius: 'var(--radius-sm)',
    boxShadow: 'var(--shadow-3)',
  },
  '.cm-tooltip-autocomplete > ul > li[aria-selected]': {
    backgroundColor: 'var(--color-accent-soft)',
    color: 'var(--color-accent-text)',
  },
  '.cm-panels': { backgroundColor: 'var(--color-surface-2)', color: 'var(--color-text)' },
  '.cm-foldPlaceholder': {
    backgroundColor: 'var(--code-gutter-bg)',
    border: '1px solid var(--code-border)',
    color: 'var(--code-gutter-text)',
  },
})

const tokenHighlight = HighlightStyle.define([
  { tag: [t.keyword, t.controlKeyword, t.operatorKeyword, t.definitionKeyword, t.moduleKeyword], color: 'var(--syntax-keyword)' },
  { tag: [t.string, t.special(t.string), t.docString], color: 'var(--syntax-string)' },
  { tag: [t.number, t.integer, t.float], color: 'var(--syntax-number)' },
  { tag: [t.comment, t.lineComment, t.blockComment], color: 'var(--syntax-comment)', fontStyle: 'italic' },
  { tag: [t.function(t.variableName), t.function(t.propertyName)], color: 'var(--syntax-function)' },
  { tag: [t.definition(t.variableName), t.definition(t.function(t.variableName)), t.className, t.definition(t.className)], color: 'var(--syntax-definition)' },
  { tag: [t.standard(t.variableName), t.special(t.variableName)], color: 'var(--syntax-builtin)' },
  { tag: [t.bool, t.null, t.atom, t.self], color: 'var(--syntax-constant)' },
  { tag: [t.operator, t.compareOperator, t.arithmeticOperator, t.logicOperator, t.updateOperator], color: 'var(--syntax-operator)' },
  { tag: [t.punctuation, t.paren, t.squareBracket, t.brace, t.separator], color: 'var(--syntax-punctuation)' },
  { tag: [t.variableName, t.propertyName], color: 'var(--syntax-variable)' },
  { tag: t.invalid, color: 'var(--syntax-invalid)' },
])

type Props = {
  value: string
  onChange: (v: string) => void
  /** Ctrl/Cmd+Enter. */
  onRun?: () => void
  /** Ctrl/Cmd+Shift+Enter. Omit to make the shortcut a no-op (exam mode). */
  onSubmit?: () => void
  ariaLabel?: string
}

export function CodeEditor({ value, onChange, onRun, onSubmit, ariaLabel = 'Trình soạn thảo code Python' }: Props) {
  // Latest callbacks without rebuilding extensions on each render.
  const runRef = useRef(onRun)
  const submitRef = useRef(onSubmit)
  runRef.current = onRun
  submitRef.current = onSubmit

  const extensions = useMemo(
    () => [
      python(),
      indentUnit.of('    '),
      EditorState.tabSize.of(4),
      syntaxHighlighting(tokenHighlight),
      EditorView.contentAttributes.of({ 'aria-label': ariaLabel }),
      // Highest precedence so these beat the default "Mod-Enter: insertBlankLine".
      Prec.highest(
        keymap.of([
          {
            key: 'Mod-Enter',
            run: () => {
              runRef.current?.()
              return true
            },
          },
          {
            key: 'Mod-Shift-Enter',
            run: () => {
              submitRef.current?.()
              return true
            },
          },
        ]),
      ),
    ],
    [ariaLabel],
  )

  return (
    <CodeMirror
      className="code-editor"
      value={value}
      onChange={onChange}
      theme={tokenTheme}
      height="100%"
      extensions={extensions}
      indentWithTab
      basicSetup={{
        tabSize: 4,
        highlightActiveLine: true,
        highlightActiveLineGutter: true,
        foldGutter: true,
        autocompletion: true,
        bracketMatching: true,
        closeBrackets: true,
        indentOnInput: true,
        syntaxHighlighting: false, // we provide our own token highlight style
      }}
    />
  )
}
