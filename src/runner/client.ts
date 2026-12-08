import type { TestCase, TestResult } from '../problems/types'
import type { RunRequest, WorkerMessage } from './pyodide.worker'
import { decideVerdict } from './verdict'

export type RunnerStatus = 'loading' | 'ready' | 'error'

export const TEST_TIME_LIMIT_MS = 5000
export const LOAD_ERROR_MESSAGE = 'Không tải được Python (Pyodide). Kiểm tra kết nối mạng rồi tải lại trang.'

export class PyRunner {
  status: RunnerStatus = 'loading'
  private listeners = new Set<(s: RunnerStatus) => void>()
  private worker: Worker | null = null
  private ready: Promise<Worker> | null = null
  private queue: Promise<unknown> = Promise.resolve()
  private nextId = 1

  onStatus(cb: (s: RunnerStatus) => void): () => void {
    this.listeners.add(cb)
    return () => {
      this.listeners.delete(cb)
    }
  }

  private setStatus(s: RunnerStatus) {
    this.status = s
    this.listeners.forEach((cb) => cb(s))
  }

  /** Spawn a worker (if none) and resolve once Pyodide is loaded in it. */
  private ensureWorker(): Promise<Worker> {
    if (this.ready) return this.ready
    this.setStatus('loading')
    const worker = new Worker(new URL('./pyodide.worker.ts', import.meta.url), { type: 'module' })
    this.worker = worker
    const p = new Promise<Worker>((resolve, reject) => {
      const fail = () => {
        worker.terminate()
        if (this.worker === worker) {
          this.worker = null
          this.ready = null
        }
        this.setStatus('error')
        reject(new Error(LOAD_ERROR_MESSAGE))
      }
      worker.addEventListener('message', function onMsg(e: MessageEvent<WorkerMessage>) {
        if (e.data.type === 'ready') {
          worker.removeEventListener('message', onMsg)
          resolve(worker)
        } else if (e.data.type === 'loadError') {
          worker.removeEventListener('message', onMsg)
          fail()
        }
      })
      worker.addEventListener('error', fail)
    })
    this.ready = p
    p.then(
      () => {
        if (this.worker === worker) this.setStatus('ready')
      },
      () => {},
    )
    return p
  }

  /** Warm up the worker without running anything. */
  preload(): Promise<void> {
    return this.ensureWorker().then(() => undefined)
  }

  private runOne(
    worker: Worker,
    userCode: string,
    test: TestCase,
    files: Record<string, string> | undefined,
  ): Promise<{ stdout: string; error?: string } | 'TLE'> {
    return new Promise((resolve) => {
      const id = this.nextId++
      const cleanup = () => {
        clearTimeout(timer)
        worker.removeEventListener('message', onMsg)
      }
      const onMsg = (e: MessageEvent<WorkerMessage>) => {
        if (e.data.type === 'result' && e.data.id === id) {
          cleanup()
          resolve({ stdout: e.data.stdout, error: e.data.error })
        }
      }
      const timer = setTimeout(() => {
        cleanup()
        worker.terminate()
        if (this.worker === worker) {
          this.worker = null
          this.ready = null
        }
        resolve('TLE')
      }, TEST_TIME_LIMIT_MS)
      worker.addEventListener('message', onMsg)
      const req: RunRequest = { id, userCode, test, files }
      worker.postMessage(req)
    })
  }

  runTests(
    userCode: string,
    tests: { test: TestCase; hidden: boolean }[],
    files?: Record<string, string>,
    onResult?: (r: TestResult) => void,
  ): Promise<TestResult[]> {
    const job = this.queue.then(async () => {
      const results: TestResult[] = []
      for (let index = 0; index < tests.length; index++) {
        const { test, hidden } = tests[index]
        const worker = await this.ensureWorker() // rejects with the Vietnamese load error
        const out = await this.runOne(worker, userCode, test, files)
        let result: TestResult
        if (out === 'TLE') {
          result = { index, hidden, verdict: 'TLE', stdout: '' }
          void this.ensureWorker().catch(() => {}) // reload in the background
        } else {
          const verdict = decideVerdict(out.stdout, out.error, test.expected)
          result = { index, hidden, verdict, stdout: out.stdout, ...(out.error ? { error: out.error } : {}) }
        }
        results.push(result)
        onResult?.(result)
      }
      return results
    })
    this.queue = job.catch(() => {})
    return job
  }
}

let singleton: PyRunner | null = null
export function getRunner(): PyRunner {
  if (!singleton) singleton = new PyRunner()
  return singleton
}
