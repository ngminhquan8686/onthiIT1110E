import { beforeAll, describe, expect, it } from 'vitest'
import { loadPyodide, type PyodideInterface } from 'pyodide'
import { outputsMatch } from './compare'
import { runTestInPyodide } from './harness'

describe('outputsMatch', () => {
  it('ignores trailing spaces and trailing blank lines', () => {
    expect(outputsMatch('a  \nb\n\n', 'a\nb')).toBe(true)
  })
  it('treats \r\n as \n', () => {
    expect(outputsMatch('a\r\nb', 'a\nb')).toBe(true)
  })
  it('is case sensitive', () => {
    expect(outputsMatch('a\nb', 'a\nB')).toBe(false)
  })
})

describe('runTestInPyodide', () => {
  let py: PyodideInterface
  beforeAll(async () => {
    py = await loadPyodide()
  })

  it('runs user code then test code', () => {
    const r = runTestInPyodide(py, 'def f(x): return x*2', { code: 'print(f(3))', expected: '6' })
    expect(r.stdout).toBe('6\n')
    expect(r.error).toBeUndefined()
  })
  it('feeds stdin', () => {
    const r = runTestInPyodide(py, 'n=int(input())\nprint(n+1)', { code: '', stdin: '4\n', expected: '5' })
    expect(r.stdout).toBe('5\n')
    expect(r.error).toBeUndefined()
  })
  it('input() without stdin gives EOFError', () => {
    const r = runTestInPyodide(py, 'input()', { code: '', expected: '' })
    expect(r.error).toContain('EOFError')
  })
  it('catches SystemExit and stays usable', () => {
    const r = runTestInPyodide(py, 'import sys\nsys.exit(1)', { code: '', expected: '' })
    expect(r.error).toContain('SystemExit')
    const r2 = runTestInPyodide(py, 'print(1)', { code: '', expected: '1' })
    expect(r2.stdout).toBe('1\n')
  })
  it('catches RecursionError and stays usable', () => {
    const r = runTestInPyodide(py, 'def r(): return r()\nr()', { code: '', expected: '' })
    expect(r.error).toContain('RecursionError')
    const r2 = runTestInPyodide(py, 'print(2)', { code: '', expected: '2' })
    expect(r2.stdout).toBe('2\n')
  })
  it('provides files only for that run', () => {
    const t = { code: "print(len(open('data.txt').readlines()))", expected: '2' }
    const r = runTestInPyodide(py, '', t, { 'data.txt': 'x\ny\n' })
    expect(r.stdout).toBe('2\n')
    const r2 = runTestInPyodide(py, '', t)
    expect(r2.error).toContain('FileNotFoundError')
    const r3 = runTestInPyodide(py, "import os\nprint(os.path.exists('data.txt'))", { code: '', expected: '' })
    expect(r3.stdout).toBe('False\n')
  })
  it('does not share variables between runs', () => {
    runTestInPyodide(py, 'leak = 123', { code: '', expected: '' })
    const r = runTestInPyodide(py, '', { code: "print('leak' in globals())", expected: 'False' })
    expect(r.stdout).toBe('False\n')
  })
  it('restores stdin and cwd after a run', () => {
    const cwd0 = py.runPython('import os; os.getcwd()')
    runTestInPyodide(py, 'x=1', { code: '', stdin: 'a', expected: '' })
    expect(py.runPython('import os; os.getcwd()')).toBe(cwd0)
  })
  it('truncates huge output and stays usable', () => {
    const r = runTestInPyodide(py, "for _ in range(200000):\n    print('x' * 9)", { code: '', expected: '' })
    expect(r.stdout.length).toBeLessThan(1024 * 1024 + 100)
    expect(r.stdout).toContain('[output truncated]')
    const r2 = runTestInPyodide(py, 'print(3)', { code: '', expected: '3' })
    expect(r2.stdout).toBe('3\n')
  })
  it('does not leak test code into syntax errors', () => {
    const r = runTestInPyodide(py, 'def f():', { code: "print('SECRET_HIDDEN')", expected: '' })
    expect(r.error).toMatch(/IndentationError|SyntaxError/)
    expect(r.error).not.toContain('SECRET_HIDDEN')
    expect(r.error).not.toContain('_run')
  })
  it('hides test source when the test code has a syntax error', () => {
    const r = runTestInPyodide(py, 'x = 1', { code: "print('SECRET_HIDDEN'", expected: '' })
    expect(r.error).toContain('SyntaxError')
    expect(r.error).not.toContain('SECRET_HIDDEN')
  })
})
