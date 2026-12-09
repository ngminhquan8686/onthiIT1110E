import { loadPyodide } from 'pyodide'
import { allProblems } from '../src/problems/index'
import { outputsMatch } from '../src/runner/compare'
import { runTestInPyodide } from '../src/runner/harness'

async function main() {
  let failures = 0
  const fail = (msg: string) => {
    failures++
    console.log(`✗ ${msg}`)
  }

  // Optional filter: `npm run verify -- ch5` checks only problems whose id starts with it.
  const filter = process.argv[2]
  const problems = filter ? allProblems.filter((p) => p.id.startsWith(filter)) : allProblems

  const seen = new Set<string>()
  for (const p of allProblems) {
    if (seen.has(p.id)) fail(`${p.id} duplicate id`)
    seen.add(p.id)
  }
  for (const p of problems) {
    if (p.sampleTests.length < 2) fail(`${p.id} needs >= 2 sample tests (has ${p.sampleTests.length})`)
    if (p.hiddenTests.length < 5) fail(`${p.id} needs >= 5 hidden tests (has ${p.hiddenTests.length})`)
    if (!p.starterCode.includes('YOUR CODE HERE')) fail(`${p.id} starterCode lacks "YOUR CODE HERE"`)
    if (!p.explanation || p.explanation.trim().length < 200) fail(`${p.id} needs a detailed explanation (>= 200 chars)`)
  }

  const py = await loadPyodide()
  for (const p of problems) {
    const tests = [...p.sampleTests, ...p.hiddenTests]
    tests.forEach((t, i) => {
      const r = runTestInPyodide(py, p.solution, t, p.files)
      if (r.error) fail(`${p.id} test #${i + 1}: error\n${r.error}`)
      else if (!outputsMatch(r.stdout, t.expected))
        fail(`${p.id} test #${i + 1}: expected ${JSON.stringify(t.expected)}, got ${JSON.stringify(r.stdout)}`)
    })
  }

  if (failures > 0) {
    console.log(`\n${failures} problem(s) found`)
    process.exit(1)
  }
  console.log(`✓ ${problems.length} problems verified`)
}

main()
