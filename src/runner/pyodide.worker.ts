/// <reference lib="webworker" />
import type { PyodideInterface } from 'pyodide'
import type { TestCase } from '../problems/types'
import { runTestInPyodide } from './harness'

export const PYODIDE_CDN = 'https://cdn.jsdelivr.net/pyodide/v0.27.7/full/'

export interface RunRequest {
  id: number
  userCode: string
  test: TestCase
  files?: Record<string, string>
}

export type WorkerMessage =
  | { type: 'ready' }
  | { type: 'loadError'; message: string }
  | { type: 'result'; id: number; stdout: string; error?: string }

const ctx = self as unknown as DedicatedWorkerGlobalScope
let py: PyodideInterface | null = null

// Register the handler synchronously so requests sent right after 'ready' are never lost.
ctx.onmessage = (e: MessageEvent<RunRequest>) => {
  const { id, userCode, test, files } = e.data
  if (!py) {
    ctx.postMessage({ type: 'result', id, stdout: '', error: 'Python chưa sẵn sàng' } satisfies WorkerMessage)
    return
  }
  try {
    const r = runTestInPyodide(py, userCode, test, files)
    ctx.postMessage({ type: 'result', id, stdout: r.stdout, error: r.error } satisfies WorkerMessage)
  } catch (err) {
    ctx.postMessage({ type: 'result', id, stdout: '', error: String(err) } satisfies WorkerMessage)
  }
}

async function init() {
  try {
    const mod = await import(/* @vite-ignore */ `${PYODIDE_CDN}pyodide.mjs`)
    py = (await mod.loadPyodide({ indexURL: PYODIDE_CDN })) as PyodideInterface
    ctx.postMessage({ type: 'ready' } satisfies WorkerMessage)
  } catch (err) {
    ctx.postMessage({ type: 'loadError', message: String(err) } satisfies WorkerMessage)
  }
}

void init()
