import type { PyodideInterface } from 'pyodide'
import type { TestCase } from '../problems/types'

export const PY_HARNESS = `
import contextlib, io, json, os, shutil, sys, tempfile, traceback

_run_counter = 0
_OUT_CAP = 1024 * 1024

class _CappedOut(io.StringIO):
    # Keeps at most _OUT_CAP characters so a runaway print loop cannot exhaust memory.
    def __init__(self):
        super().__init__()
        self._n = 0
        self.truncated = False

    def write(self, s):
        room = _OUT_CAP - self._n
        if len(s) > room:
            self.truncated = True
            s = s[:max(room, 0)]
        self._n += len(s)
        return super().write(s)

def _run(user_code, test_code, stdin, files_json):
    global _run_counter
    _run_counter += 1
    old_cwd = os.getcwd()
    old_stdin = sys.stdin
    old_limit = sys.getrecursionlimit()
    workdir = os.path.join('/tmp', 'run_%d' % _run_counter)
    shutil.rmtree(workdir, ignore_errors=True)
    os.makedirs(workdir)
    out = _CappedOut()
    error = None
    try:
        for name, content in json.loads(files_json).items():
            path = os.path.join(workdir, name)
            os.makedirs(os.path.dirname(path), exist_ok=True)
            with open(path, 'w', newline='') as f:
                f.write(content)
        os.chdir(workdir)
        sys.stdin = io.StringIO(stdin or '')
        sys.setrecursionlimit(500)
        with contextlib.redirect_stdout(out):
            g = {'__name__': '__main__'}
            try:
                exec(compile(user_code, '<program>', 'exec'), g)
                exec(compile(test_code, '<test>', 'exec'), g)
            except BaseException as e:
                tb = e.__traceback__
                if tb is not None and tb.tb_next is not None:
                    tb = tb.tb_next  # drop the harness frame
                if isinstance(e, SyntaxError) and e.filename == '<test>':
                    error = 'SyntaxError: invalid syntax in the test code'
                else:
                    if isinstance(e, SyntaxError):
                        tb = None  # compile-time error: no harness frame to show
                    error = ''.join(traceback.format_exception(type(e), e, tb))
    finally:
        sys.setrecursionlimit(old_limit)
        sys.stdin = old_stdin
        os.chdir(old_cwd)
        shutil.rmtree(workdir, ignore_errors=True)
    text = out.getvalue()
    if out.truncated:
        text += chr(10) + '...[output truncated]' + chr(10)
    return json.dumps({'stdout': text, 'error': error})
`

interface HarnessState {
  __onThiHarnessLoaded?: boolean
}

export function runTestInPyodide(
  py: PyodideInterface,
  userCode: string,
  test: TestCase,
  files?: Record<string, string>,
): { stdout: string; error?: string } {
  const state = py as unknown as HarnessState
  if (!state.__onThiHarnessLoaded) {
    py.runPython(PY_HARNESS)
    state.__onThiHarnessLoaded = true
  }
  const run = py.globals.get('_run') as (...args: unknown[]) => string
  const raw = run(userCode, test.code, test.stdin ?? '', JSON.stringify(files ?? {}))
  const parsed = JSON.parse(raw) as { stdout: string; error: string | null }
  return parsed.error ? { stdout: parsed.stdout, error: parsed.error } : { stdout: parsed.stdout }
}
