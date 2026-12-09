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
  {
    id: 'ch2-letter-grade',
    chapter: 2,
    title: 'Letter grade',
    difficulty: 'easy',
    statement: `Write a function \`letter_grade(score)\` that converts a numeric score into a letter grade and **returns** it as a string:

| Score | Grade |
|---|---|
| 90 to 100 | \`'A'\` |
| 80 to below 90 | \`'B'\` |
| 70 to below 80 | \`'C'\` |
| 60 to below 70 | \`'D'\` |
| below 60 | \`'F'\` |

If \`score\` is below 0 or above 100, return \`'Invalid'\`.

**Example**

\`\`\`python
print(letter_grade(85))   # B
print(letter_grade(59.5)) # F
print(letter_grade(101))  # Invalid
\`\`\``,
    starterCode: `def letter_grade(score):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'print(letter_grade(85))', expected: 'B' },
      { code: 'print(letter_grade(101))', expected: 'Invalid' },
    ],
    hiddenTests: [
      { code: 'print(letter_grade(90))', expected: 'A' },
      { code: 'print(letter_grade(100))', expected: 'A' },
      { code: 'print(letter_grade(79.9))', expected: 'C' },
      { code: 'print(letter_grade(60))', expected: 'D' },
      { code: 'print(letter_grade(59.5))', expected: 'F' },
      { code: 'print(letter_grade(0))', expected: 'F' },
      { code: 'print(letter_grade(-1))', expected: 'Invalid' },
    ],
    solution: `def letter_grade(score):
    if score < 0 or score > 100:
        return 'Invalid'
    elif score >= 90:
        return 'A'
    elif score >= 80:
        return 'B'
    elif score >= 70:
        return 'C'
    elif score >= 60:
        return 'D'
    else:
        return 'F'
`,
    hint: 'Kiểm tra trường hợp không hợp lệ trước, rồi dùng chuỗi if/elif từ ngưỡng cao xuống thấp.',
  },
  {
    id: 'ch2-sum-multiples',
    chapter: 2,
    title: 'Sum of multiples of 3 or 5',
    difficulty: 'easy',
    statement: `Write a function \`sum_multiples(n)\` that returns the sum of all positive integers **less than** \`n\` that are divisible by 3 or by 5 (a number divisible by both is counted once). If \`n <= 1\`, return \`0\`.

**Example**

\`\`\`python
print(sum_multiples(10))   # 23   (3 + 5 + 6 + 9)
print(sum_multiples(16))   # 60
\`\`\`

Constraint: \`n\` is an integer, \`-100 <= n <= 100000\`.`,
    starterCode: `def sum_multiples(n):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'print(sum_multiples(10))', expected: '23' },
      { code: 'print(sum_multiples(16))', expected: '60' },
    ],
    hiddenTests: [
      { code: 'print(sum_multiples(0))', expected: '0' },
      { code: 'print(sum_multiples(1))', expected: '0' },
      { code: 'print(sum_multiples(-20))', expected: '0' },
      { code: 'print(sum_multiples(4))', expected: '3' },
      { code: 'print(sum_multiples(6))', expected: '8' },
      { code: 'print(sum_multiples(100))', expected: '2318' },
      { code: 'print(sum_multiples(1000))', expected: '233168' },
    ],
    solution: `def sum_multiples(n):
    total = 0
    for i in range(1, n):
        if i % 3 == 0 or i % 5 == 0:
            total += i
    return total
`,
    hint: 'range(1, n) tự cho kết quả rỗng khi n <= 1; dùng i % 3 == 0 or i % 5 == 0.',
  },
  {
    id: 'ch2-fizzbuzz',
    chapter: 2,
    title: 'FizzBuzz',
    difficulty: 'medium',
    statement: `Read a positive integer \`n\` from standard input. For every number \`i\` from 1 to \`n\` (inclusive), print on its own line:

- \`FizzBuzz\` if \`i\` is divisible by both 3 and 5,
- \`Fizz\` if \`i\` is divisible by 3 only,
- \`Buzz\` if \`i\` is divisible by 5 only,
- otherwise the number \`i\` itself.

**Example**

Input:

\`\`\`
5
\`\`\`

Output:

\`\`\`
1
2
Fizz
4
Buzz
\`\`\`

Constraint: \`1 <= n <= 100\`.`,
    starterCode: `# YOUR CODE HERE
`,
    sampleTests: [
      { stdin: '5\n', code: '', expected: '1\n2\nFizz\n4\nBuzz' },
      { stdin: '3\n', code: '', expected: '1\n2\nFizz' },
    ],
    hiddenTests: [
      { stdin: '1\n', code: '', expected: '1' },
      { stdin: '10\n', code: '', expected: '1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz' },
      { stdin: '15\n', code: '', expected: '1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz' },
      { stdin: '2\n', code: '', expected: '1\n2' },
      { stdin: '16\n', code: '', expected: '1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz\n16' },
    ],
    solution: `n = int(input())
for i in range(1, n + 1):
    if i % 15 == 0:
        print('FizzBuzz')
    elif i % 3 == 0:
        print('Fizz')
    elif i % 5 == 0:
        print('Buzz')
    else:
        print(i)
`,
    hint: 'Kiểm tra điều kiện chia hết cho cả 3 và 5 (chia hết cho 15) trước các điều kiện riêng lẻ.',
  },
  {
    id: 'ch2-collatz-steps',
    chapter: 2,
    title: 'Collatz steps',
    difficulty: 'medium',
    statement: `Start with a positive integer \`n\`. Repeat: if \`n\` is even, replace it by \`n // 2\`; if it is odd, replace it by \`3 * n + 1\`. Stop when \`n\` becomes 1.

Write a function \`collatz_steps(n)\` that returns how many replacements are needed to reach 1 (\`0\` if \`n\` is already 1).

**Example**

\`\`\`python
print(collatz_steps(6))   # 8   (6 -> 3 -> 10 -> 5 -> 16 -> 8 -> 4 -> 2 -> 1)
print(collatz_steps(1))   # 0
\`\`\`

Constraint: \`1 <= n <= 100000\`.`,
    starterCode: `def collatz_steps(n):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'print(collatz_steps(6))', expected: '8' },
      { code: 'print(collatz_steps(1))', expected: '0' },
    ],
    hiddenTests: [
      { code: 'print(collatz_steps(2))', expected: '1' },
      { code: 'print(collatz_steps(3))', expected: '7' },
      { code: 'print(collatz_steps(7))', expected: '16' },
      { code: 'print(collatz_steps(19))', expected: '20' },
      { code: 'print(collatz_steps(27))', expected: '111' },
      { code: 'print(collatz_steps(64))', expected: '6' },
    ],
    solution: `def collatz_steps(n):
    steps = 0
    while n != 1:
        if n % 2 == 0:
            n //= 2
        else:
            n = 3 * n + 1
        steps += 1
    return steps
`,
    hint: 'Dùng vòng while n != 1 và một biến đếm số bước.',
  },
  {
    id: 'ch2-is-prime',
    chapter: 2,
    title: 'Prime test',
    difficulty: 'medium',
    statement: `Write a function \`is_prime(n)\` that returns \`True\` if the integer \`n\` is a prime number and \`False\` otherwise. Numbers less than 2 (including negatives) are not prime.

Tip: you only need to try divisors up to the square root of \`n\` — this keeps the function fast for large \`n\`.

**Example**

\`\`\`python
print(is_prime(7))    # True
print(is_prime(91))   # False  (7 * 13)
print(is_prime(1))    # False
\`\`\`

Constraint: \`-100 <= n <= 1000000\`.`,
    starterCode: `def is_prime(n):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'print(is_prime(7))', expected: 'True' },
      { code: 'print(is_prime(91))', expected: 'False' },
    ],
    hiddenTests: [
      { code: 'print(is_prime(2))', expected: 'True' },
      { code: 'print(is_prime(1))', expected: 'False' },
      { code: 'print(is_prime(0))', expected: 'False' },
      { code: 'print(is_prime(-7))', expected: 'False' },
      { code: 'print(is_prime(25))', expected: 'False' },
      { code: 'print(is_prime(97))', expected: 'True' },
      { code: 'print(is_prime(7919))', expected: 'True' },
      { code: 'print(is_prime(999983))', expected: 'True' },
    ],
    solution: `def is_prime(n):
    if n < 2:
        return False
    d = 2
    while d * d <= n:
        if n % d == 0:
            return False
        d += 1
    return True
`,
    hint: 'Xử lý n < 2 trước; thử các ước d từ 2 trong khi d * d <= n, gặp ước thì return False ngay.',
  },
  {
    id: 'ch2-reverse-number',
    chapter: 2,
    title: 'Reverse the digits',
    difficulty: 'medium',
    statement: `Write a function \`reverse_number(n)\` that takes a non-negative integer and returns the integer whose digits are those of \`n\` in reverse order. Trailing zeros of \`n\` become leading zeros and vanish. Solve it with a loop and arithmetic (\`%\` and \`//\`), without converting to a string.

**Example**

\`\`\`python
print(reverse_number(1234))   # 4321
print(reverse_number(1200))   # 21
print(reverse_number(0))      # 0
\`\`\`

Constraint: \`0 <= n <= 10**12\`.`,
    starterCode: `def reverse_number(n):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'print(reverse_number(1234))', expected: '4321' },
      { code: 'print(reverse_number(1200))', expected: '21' },
    ],
    hiddenTests: [
      { code: 'print(reverse_number(0))', expected: '0' },
      { code: 'print(reverse_number(7))', expected: '7' },
      { code: 'print(reverse_number(1000))', expected: '1' },
      { code: 'print(reverse_number(505))', expected: '505' },
      { code: 'print(reverse_number(9876543210))', expected: '123456789' },
      { code: 'print(reverse_number(120))', expected: '21' },
    ],
    solution: `def reverse_number(n):
    result = 0
    while n > 0:
        result = result * 10 + n % 10
        n //= 10
    return result
`,
    hint: 'Mỗi vòng lặp lấy chữ số cuối bằng n % 10, ghép vào result * 10 + chữ số, rồi bỏ chữ số cuối bằng n //= 10.',
  },
  {
    id: 'ch2-stats-until-zero',
    chapter: 2,
    title: 'Statistics until zero',
    difficulty: 'hard',
    statement: `Read integers from standard input, one per line, until you read the value \`0\`. The \`0\` is a terminator and is **not** part of the data; ignore any lines after it.

Print four lines:

\`\`\`
Count: <how many numbers were read>
Min: <smallest>
Max: <largest>
Average: <mean rounded to 2 decimal places>
\`\`\`

The average is printed with exactly 2 digits after the decimal point (for example \`5.33\`, \`4.00\`).

If the very first number is \`0\` (no data), print only \`No numbers\`.

**Example**

Input:

\`\`\`
5
3
8
0
\`\`\`

Output:

\`\`\`
Count: 3
Min: 3
Max: 8
Average: 5.33
\`\`\`

Constraint: at most 1000 numbers before the \`0\`; the terminator is always present.`,
    starterCode: `# YOUR CODE HERE
`,
    sampleTests: [
      { stdin: '5\n3\n8\n0\n', code: '', expected: 'Count: 3\nMin: 3\nMax: 8\nAverage: 5.33' },
      { stdin: '0\n', code: '', expected: 'No numbers' },
    ],
    hiddenTests: [
      { stdin: '-4\n-9\n0\n', code: '', expected: 'Count: 2\nMin: -9\nMax: -4\nAverage: -6.50' },
      { stdin: '7\n0\n', code: '', expected: 'Count: 1\nMin: 7\nMax: 7\nAverage: 7.00' },
      { stdin: '1\n2\n3\n4\n0\n99\n', code: '', expected: 'Count: 4\nMin: 1\nMax: 4\nAverage: 2.50' },
      { stdin: '10\n-10\n10\n-10\n0\n', code: '', expected: 'Count: 4\nMin: -10\nMax: 10\nAverage: 0.00' },
      { stdin: '100\n50\n0\n', code: '', expected: 'Count: 2\nMin: 50\nMax: 100\nAverage: 75.00' },
      { stdin: '0\n5\n6\n', code: '', expected: 'No numbers' },
    ],
    solution: `count = 0
total = 0
smallest = None
largest = None
while True:
    x = int(input())
    if x == 0:
        break
    count += 1
    total += x
    if smallest is None or x < smallest:
        smallest = x
    if largest is None or x > largest:
        largest = x

if count == 0:
    print('No numbers')
else:
    print('Count:', count)
    print('Min:', smallest)
    print('Max:', largest)
    print(f"Average: {total / count:.2f}")
`,
    hint: 'Dùng while True với break khi đọc 0; khởi tạo min/max bằng None (hoặc giá trị đầu tiên) và đừng khởi tạo bằng 0.',
  },
  {
    id: 'ch2-pascal-triangle',
    chapter: 2,
    title: 'Pascal triangle',
    difficulty: 'hard',
    statement: `Read a positive integer \`n\` from standard input and print the first \`n\` rows of Pascal's triangle. Each row is printed on its own line with the numbers separated by single spaces (no leading or trailing spaces). Each number is the sum of the two numbers above it; the first and last number of every row are \`1\`.

**Example**

Input:

\`\`\`
5
\`\`\`

Output:

\`\`\`
1
1 1
1 2 1
1 3 3 1
1 4 6 4 1
\`\`\`

Constraint: \`1 <= n <= 15\`.`,
    starterCode: `# YOUR CODE HERE
`,
    sampleTests: [
      { stdin: '5\n', code: '', expected: '1\n1 1\n1 2 1\n1 3 3 1\n1 4 6 4 1' },
      { stdin: '1\n', code: '', expected: '1' },
    ],
    hiddenTests: [
      { stdin: '2\n', code: '', expected: '1\n1 1' },
      { stdin: '3\n', code: '', expected: '1\n1 1\n1 2 1' },
      { stdin: '6\n', code: '', expected: '1\n1 1\n1 2 1\n1 3 3 1\n1 4 6 4 1\n1 5 10 10 5 1' },
      { stdin: '8\n', code: '', expected: '1\n1 1\n1 2 1\n1 3 3 1\n1 4 6 4 1\n1 5 10 10 5 1\n1 6 15 20 15 6 1\n1 7 21 35 35 21 7 1' },
      { stdin: '4\n', code: '', expected: '1\n1 1\n1 2 1\n1 3 3 1' },
    ],
    solution: `n = int(input())
row = [1]
for _ in range(n):
    print(' '.join(str(x) for x in row))
    nxt = [1]
    for i in range(len(row) - 1):
        nxt.append(row[i] + row[i + 1])
    nxt.append(1)
    row = nxt
`,
    hint: 'Giữ hàng hiện tại trong một list; hàng tiếp theo bắt đầu và kết thúc bằng 1, phần giữa là tổng từng cặp liền kề.',
  },
  {
    id: 'ch2-longest-increasing-run',
    chapter: 2,
    title: 'Longest increasing run',
    difficulty: 'hard',
    statement: `A *run* is a block of consecutive elements of a list in which every element is **strictly greater** than the one before it. Write a function \`longest_run(nums)\` that returns a tuple \`(length, start)\`: the length of the longest run and the index where it begins. If several runs tie, return the **first** one. For an empty list return \`(0, -1)\`.

**Example**

\`\`\`python
print(longest_run([1, 2, 3, 1, 2]))        # (3, 0)
print(longest_run([3, 1, 2, 3, 0, 1, 2, 3]))  # (4, 4)
print(longest_run([]))                     # (0, -1)
\`\`\`

Constraint: \`0 <= len(nums) <= 1000\`, elements are integers.`,
    starterCode: `def longest_run(nums):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'print(longest_run([1, 2, 3, 1, 2]))', expected: '(3, 0)' },
      { code: 'print(longest_run([]))', expected: '(0, -1)' },
    ],
    hiddenTests: [
      { code: 'print(longest_run([5, 4, 3]))', expected: '(1, 0)' },
      { code: 'print(longest_run([1]))', expected: '(1, 0)' },
      { code: 'print(longest_run([2, 2, 2]))', expected: '(1, 0)' },
      { code: 'print(longest_run([1, 2, 3, 4]))', expected: '(4, 0)' },
      { code: 'print(longest_run([1, 2, 1, 2, 3, 4, 0]))', expected: '(4, 2)' },
      { code: 'print(longest_run([3, 1, 2, 3, 0, 1, 2, 3]))', expected: '(4, 4)' },
      { code: 'print(longest_run([1, 2, 0, 1]))', expected: '(2, 0)' },
    ],
    solution: `def longest_run(nums):
    if not nums:
        return (0, -1)
    best_len, best_start = 1, 0
    cur_len, cur_start = 1, 0
    for i in range(1, len(nums)):
        if nums[i] > nums[i - 1]:
            cur_len += 1
        else:
            cur_len, cur_start = 1, i
        if cur_len > best_len:
            best_len, best_start = cur_len, cur_start
    return (best_len, best_start)
`,
    hint: 'Duyệt một lần, giữ độ dài và vị trí bắt đầu của đoạn hiện tại; chỉ cập nhật đoạn tốt nhất khi dài hơn hẳn (để ưu tiên đoạn đầu tiên).',
  },
]
