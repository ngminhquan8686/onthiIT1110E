import type { Problem } from './types'

export const ch2: Problem[] = [
  {
    id: 'ch2-celsius-to-fahrenheit',
    chapter: 2,
    title: 'Celsius to Fahrenheit',
    difficulty: 'easy',
    statement: `Write a function \`c_to_f(c)\` that takes a temperature in degrees Celsius (an \`int\` or \`float\`) and returns the temperature in degrees Fahrenheit, using the formula \`F = C * 9 / 5 + 32\`.

The function must **return** the value, not print it.

**Example**

\`\`\`python
print(c_to_f(100))   # 212.0
print(c_to_f(0))     # 32.0
\`\`\``,
    starterCode: `def c_to_f(c):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'print(c_to_f(100))', expected: '212.0' },
      { code: 'print(c_to_f(0))', expected: '32.0' },
    ],
    hiddenTests: [
      { code: 'print(c_to_f(-40))', expected: '-40.0' },
      { code: 'print(c_to_f(37))', expected: '98.6' },
      { code: 'print(c_to_f(20.5))', expected: '68.9' },
      { code: 'print(c_to_f(-10))', expected: '14.0' },
      { code: 'print(c_to_f(1))', expected: '33.8' },
      { code: 'print(type(c_to_f(5)).__name__)', expected: 'float' },
    ],
    solution: `def c_to_f(c):
    return c * 9 / 5 + 32
`,
    hint: 'Use / (true division) so the result is a float.',
  },
  {
    id: 'ch2-sum-and-average',
    chapter: 2,
    title: 'Sum and average of three numbers',
    difficulty: 'easy',
    statement: `Read three integers, one per line, from standard input. Print their sum on the first line and their average, rounded to 2 decimal places, on the second line.

**Example**

Input:

\`\`\`
1
2
4
\`\`\`

Output:

\`\`\`
7
2.33
\`\`\``,
    starterCode: `# YOUR CODE HERE
`,
    sampleTests: [
      { stdin: '1\n2\n4\n', code: '', expected: '7\n2.33' },
      { stdin: '10\n20\n30\n', code: '', expected: '60\n20.00' },
    ],
    hiddenTests: [
      { stdin: '0\n0\n0\n', code: '', expected: '0\n0.00' },
      { stdin: '-1\n-2\n-3\n', code: '', expected: '-6\n-2.00' },
      { stdin: '5\n5\n6\n', code: '', expected: '16\n5.33' },
      { stdin: '100\n-50\n7\n', code: '', expected: '57\n19.00' },
      { stdin: '1\n1\n2\n', code: '', expected: '4\n1.33' },
    ],
    solution: `a = int(input())
b = int(input())
c = int(input())
s = a + b + c
print(s)
print(f"{s / 3:.2f}")
`,
    hint: 'Format with an f-string: f"{x:.2f}".',
  },
]
