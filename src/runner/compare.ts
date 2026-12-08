/** Split lines, rstrip each line, drop trailing blank lines; \r\n counts as \n. */
export function normalizeOutput(s: string): string {
  const lines = s.replace(/\r\n/g, '\n').replace(/\r/g, '\n').split('\n').map((l) => l.replace(/\s+$/, ''))
  while (lines.length > 0 && lines[lines.length - 1] === '') lines.pop()
  return lines.join('\n')
}

export function outputsMatch(got: string, expected: string): boolean {
  return normalizeOutput(got) === normalizeOutput(expected)
}
