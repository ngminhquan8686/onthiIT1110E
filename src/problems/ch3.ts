import type { Problem } from './types'

export const ch3: Problem[] = [
  {
    id: 'ch3-power-default',
    chapter: 3,
    title: 'Power with a default exponent',
    difficulty: 'easy',
    statement: `Write a function \`power(base, exp=2)\` that **returns** \`base\` raised to the power \`exp\`. If the caller does not supply \`exp\`, the function must square the base.

Do not use \`print\` inside the function.

**Example**

\`\`\`python
print(power(3))        # 9
print(power(2, 10))    # 1024
print(power(exp=3, base=4))  # 64
\`\`\`

**Constraints:** \`base\` is an int or float; \`exp\` is an int (it may be 0 or negative).`,
    starterCode: `def power(base, exp=2):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'print(power(3))', expected: '9' },
      { code: 'print(power(2, 10))', expected: '1024' },
    ],
    hiddenTests: [
      { code: 'print(power(5, 0))', expected: '1' },
      { code: 'print(power(2, -1))', expected: '0.5' },
      { code: 'print(power(exp=3, base=4))', expected: '64' },
      { code: 'print(power(-2, 3))', expected: '-8' },
      { code: 'print(power(0))', expected: '0' },
      { code: 'print(power(1.5))', expected: '2.25' },
    ],
    solution: `def power(base, exp=2):
    return base ** exp
`,
    hint: 'Gán giá trị mặc định ngay trong chữ ký hàm (exp=2) rồi dùng toán tử **.',
  },
  {
    id: 'ch3-min-max',
    chapter: 3,
    title: 'Smallest and largest',
    difficulty: 'easy',
    statement: `Write a function \`min_max(nums)\` that takes a list of numbers and **returns** both the smallest and the largest value as a tuple \`(smallest, largest)\`.

If the list is empty, return \`(None, None)\`. Do not use the built-in \`min\` or \`max\` — practise with a loop.

**Example**

\`\`\`python
print(min_max([3, 1, 4, 1, 5]))   # (1, 5)
lo, hi = min_max([7])
print(lo, hi)                     # 7 7
print(min_max([]))                # (None, None)
\`\`\`

**Constraints:** \`0 <= len(nums) <= 1000\`.`,
    starterCode: `def min_max(nums):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'print(min_max([3, 1, 4, 1, 5]))', expected: '(1, 5)' },
      { code: 'print(min_max([]))', expected: '(None, None)' },
    ],
    hiddenTests: [
      { code: 'lo, hi = min_max([7])\nprint(lo, hi)', expected: '7 7' },
      { code: 'print(min_max([-5, -2, -9]))', expected: '(-9, -2)' },
      { code: 'print(min_max([2.5, 1.5, 3.5]))', expected: '(1.5, 3.5)' },
      { code: 'print(min_max([4, 4, 4]))', expected: '(4, 4)' },
      { code: 'print(min_max(list(range(1000, 0, -1))))', expected: '(1, 1000)' },
      { code: 'print(type(min_max([1, 2])).__name__)', expected: 'tuple' },
    ],
    solution: `def min_max(nums):
    if not nums:
        return None, None
    smallest = largest = nums[0]
    for x in nums[1:]:
        if x < smallest:
            smallest = x
        if x > largest:
            largest = x
    return smallest, largest
`,
    hint: 'Trả về nhiều giá trị bằng "return a, b" (thực chất là một tuple). Xử lý danh sách rỗng trước.',
  },
  {
    id: 'ch3-factorial',
    chapter: 3,
    title: 'Recursive factorial',
    difficulty: 'easy',
    statement: `Write a **recursive** function \`factorial(n)\` that returns \`n!\`, where \`n! = n * (n-1) * ... * 1\` and \`0! = 1\`.

**Example**

\`\`\`python
print(factorial(5))   # 120
print(factorial(0))   # 1
\`\`\`

**Constraints:** \`0 <= n <= 150\`.`,
    starterCode: `def factorial(n):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'print(factorial(5))', expected: '120' },
      { code: 'print(factorial(0))', expected: '1' },
    ],
    hiddenTests: [
      { code: 'print(factorial(1))', expected: '1' },
      { code: 'print(factorial(10))', expected: '3628800' },
      { code: 'print(factorial(20))', expected: '2432902008176640000' },
      { code: 'print(len(str(factorial(100))))', expected: '158' },
      { code: 'print([factorial(i) for i in range(6)])', expected: '[1, 1, 2, 6, 24, 120]' },
    ],
    solution: `def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)
`,
    hint: 'Hai phần của đệ quy: trường hợp cơ sở (n <= 1 trả về 1) và bước đệ quy n * factorial(n - 1).',
  },
  {
    id: 'ch3-global-counter',
    chapter: 3,
    title: 'Global call counter',
    difficulty: 'easy',
    statement: `The module already defines a global variable \`counter = 0\`. Write a function \`increment(step=1)\` that adds \`step\` to the **global** \`counter\` and **returns** the new value of \`counter\`.

Remember: assigning to a name inside a function creates a *local* variable unless you declare it \`global\`.

**Example**

\`\`\`python
print(increment())     # 1
print(increment(5))    # 6
print(counter)         # 6
\`\`\`

**Constraints:** \`step\` is an int (it may be negative).`,
    starterCode: `counter = 0


def increment(step=1):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'print(increment())\nprint(increment(5))\nprint(counter)', expected: '1\n6\n6' },
      { code: 'increment()\nincrement()\nprint(counter)', expected: '2' },
    ],
    hiddenTests: [
      { code: 'print(counter)', expected: '0' },
      { code: 'print(increment(-2))\nprint(counter)', expected: '-2\n-2' },
      { code: 'for _ in range(10):\n    increment()\nprint(counter)', expected: '10' },
      { code: 'increment(3)\nprint(increment(0))', expected: '3' },
      { code: 'x = increment(4)\ny = increment(4)\nprint(x, y, counter)', expected: '4 8 8' },
    ],
    solution: `counter = 0


def increment(step=1):
    global counter
    counter += step
    return counter
`,
    hint: 'Khai báo "global counter" ở đầu hàm trước khi gán lại counter.',
  },
  {
    id: 'ch3-fibonacci-memo',
    chapter: 3,
    title: 'Fibonacci with memoization',
    difficulty: 'medium',
    statement: `The Fibonacci numbers are defined by \`fib(0) = 0\`, \`fib(1) = 1\` and \`fib(n) = fib(n-1) + fib(n-2)\`.

Write a **recursive** function \`fib(n)\` that returns \`fib(n)\`. A plain recursive version is far too slow for large \`n\`, so store results you have already computed in a dictionary (memoization).

**Example**

\`\`\`python
print(fib(10))   # 55
print(fib(50))   # 12586269025
\`\`\`

**Constraints:** \`0 <= n <= 250\` (the answer can be huge; Python ints handle it).`,
    starterCode: `memo = {}


def fib(n):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'print(fib(10))', expected: '55' },
      { code: 'print(fib(50))', expected: '12586269025' },
    ],
    hiddenTests: [
      { code: 'print(fib(0), fib(1))', expected: '0 1' },
      { code: 'print([fib(i) for i in range(10)])', expected: '[0, 1, 1, 2, 3, 5, 8, 13, 21, 34]' },
      { code: 'print(fib(90))', expected: '2880067194370816120' },
      { code: 'print(fib(200))', expected: '280571172992510140037611932413038677189525' },
      { code: 'print(fib(35))', expected: '9227465' },
      { code: 'print(fib(250) - fib(249) - fib(248))', expected: '0' },
    ],
    solution: `memo = {}


def fib(n):
    if n < 2:
        return n
    if n not in memo:
        memo[n] = fib(n - 1) + fib(n - 2)
    return memo[n]
`,
    hint: 'Trước khi tính, kiểm tra n đã có trong dict memo chưa; tính xong thì lưu lại memo[n].',
  },
  {
    id: 'ch3-sum-even-squares',
    chapter: 3,
    title: 'Sum of squares of even numbers',
    difficulty: 'medium',
    statement: `Write a function \`sum_even_squares(nums)\` that returns the sum of the squares of the **even** numbers in the list \`nums\`. Odd numbers are ignored. For an empty list (or a list without even numbers) return \`0\`.

Try to solve it in the functional style with \`filter\`, \`map\`, \`lambda\` and \`functools.reduce\` (or \`sum\`).

**Example**

\`\`\`python
print(sum_even_squares([1, 2, 3, 4]))   # 20   (2*2 + 4*4)
print(sum_even_squares([1, 3, 5]))      # 0
\`\`\`

**Constraints:** \`0 <= len(nums) <= 1000\`; the values are integers (possibly negative).`,
    starterCode: `from functools import reduce


def sum_even_squares(nums):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'print(sum_even_squares([1, 2, 3, 4]))', expected: '20' },
      { code: 'print(sum_even_squares([1, 3, 5]))', expected: '0' },
    ],
    hiddenTests: [
      { code: 'print(sum_even_squares([]))', expected: '0' },
      { code: 'print(sum_even_squares([-2, 6]))', expected: '40' },
      { code: 'print(sum_even_squares(list(range(1, 11))))', expected: '220' },
      { code: 'print(sum_even_squares([10, 10, 10]))', expected: '300' },
      { code: 'print(sum_even_squares([0, 7, -4]))', expected: '16' },
      { code: 'a = [2, 3]\nsum_even_squares(a)\nprint(a)', expected: '[2, 3]' },
    ],
    solution: `from functools import reduce


def sum_even_squares(nums):
    evens = filter(lambda x: x % 2 == 0, nums)
    squares = map(lambda x: x * x, evens)
    return reduce(lambda acc, x: acc + x, squares, 0)
`,
    hint: 'Chuỗi filter -> map -> reduce; nhớ đưa giá trị khởi tạo 0 cho reduce để xử lý danh sách rỗng.',
  },
  {
    id: 'ch3-prime-factors',
    chapter: 3,
    title: 'Prime factorization',
    difficulty: 'medium',
    statement: `Write a function \`prime_factors(n)\` that returns the prime factorization of \`n\` as a list of primes in **ascending order**, repeating a prime as many times as it divides \`n\`.

For \`n = 1\` return an empty list.

**Example**

\`\`\`python
print(prime_factors(360))   # [2, 2, 2, 3, 3, 5]
print(prime_factors(97))    # [97]
print(prime_factors(1))     # []
\`\`\`

**Constraints:** \`1 <= n <= 10**6\`.`,
    starterCode: `def prime_factors(n):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'print(prime_factors(360))', expected: '[2, 2, 2, 3, 3, 5]' },
      { code: 'print(prime_factors(97))', expected: '[97]' },
    ],
    hiddenTests: [
      { code: 'print(prime_factors(1))', expected: '[]' },
      { code: 'print(prime_factors(2))', expected: '[2]' },
      { code: 'print(prime_factors(1024))', expected: '[2, 2, 2, 2, 2, 2, 2, 2, 2, 2]' },
      { code: 'print(prime_factors(123456))', expected: '[2, 2, 2, 2, 2, 2, 3, 643]' },
      { code: 'print(prime_factors(999983))', expected: '[999983]' },
      { code: 'print(prime_factors(1001))', expected: '[7, 11, 13]' },
      { code: 'from math import prod\nprint(prod(prime_factors(720720)))', expected: '720720' },
    ],
    solution: `def prime_factors(n):
    factors = []
    d = 2
    while d * d <= n:
        while n % d == 0:
            factors.append(d)
            n //= d
        d += 1
    if n > 1:
        factors.append(n)
    return factors
`,
    hint: 'Chia n cho d = 2, 3, ... chừng nào còn chia hết; chỉ cần thử d tới căn n, phần dư lớn hơn 1 chính là một thừa số nguyên tố.',
  },
  {
    id: 'ch3-sort-words-key',
    chapter: 3,
    title: 'Sort words with a key function',
    difficulty: 'medium',
    statement: `Write a function \`sort_words(words)\` that returns a **new** list of the words sorted by length (shortest first). Words of the same length must be ordered alphabetically. The original list must not be modified.

Use \`sorted\` with a \`lambda\` as the \`key\`.

**Example**

\`\`\`python
print(sort_words(['pear', 'fig', 'apple', 'kiwi', 'date']))
# ['fig', 'date', 'kiwi', 'pear', 'apple']
\`\`\`

**Constraints:** all words are non-empty lowercase strings; \`0 <= len(words) <= 1000\`.`,
    starterCode: `def sort_words(words):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      {
        code: "print(sort_words(['pear', 'fig', 'apple', 'kiwi', 'date']))",
        expected: "['fig', 'date', 'kiwi', 'pear', 'apple']",
      },
      { code: 'print(sort_words([]))', expected: '[]' },
    ],
    hiddenTests: [
      { code: "print(sort_words(['b', 'a', 'c']))", expected: "['a', 'b', 'c']" },
      { code: "print(sort_words(['bb', 'a', 'aa', 'b']))", expected: "['a', 'b', 'aa', 'bb']" },
      { code: "print(sort_words(['zebra', 'ant', 'cat', 'dog']))", expected: "['ant', 'cat', 'dog', 'zebra']" },
      { code: "w = ['ccc', 'a']\nsort_words(w)\nprint(w)", expected: "['ccc', 'a']" },
      { code: "print(sort_words(['aa', 'aa', 'a']))", expected: "['a', 'aa', 'aa']" },
    ],
    solution: `def sort_words(words):
    return sorted(words, key=lambda w: (len(w), w))
`,
    hint: 'Cho key trả về một tuple (len(w), w): Python so sánh tuple lần lượt từng phần tử.',
  },
  {
    id: 'ch3-count-partitions',
    chapter: 3,
    title: 'Integer partitions',
    difficulty: 'hard',
    statement: `A *partition* of a positive integer \`n\` is a way of writing \`n\` as a sum of positive integers, where the order of the terms does not matter. For example, \`4\` has 5 partitions: \`4\`, \`3+1\`, \`2+2\`, \`2+1+1\`, \`1+1+1+1\`.

Write a **recursive** function \`count_partitions(n)\` that returns the number of partitions of \`n\`. By convention \`count_partitions(0) = 1\`.

Hint of the idea: let \`p(n, m)\` be the number of partitions of \`n\` using parts of size at most \`m\`. Either the largest part is exactly \`m\` (then \`n - m\` remains), or all parts are smaller than \`m\`. Memoize with a dictionary so large inputs finish quickly.

**Example**

\`\`\`python
print(count_partitions(4))    # 5
print(count_partitions(10))   # 42
\`\`\`

**Constraints:** \`0 <= n <= 100\`.`,
    starterCode: `def count_partitions(n):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'print(count_partitions(4))', expected: '5' },
      { code: 'print(count_partitions(10))', expected: '42' },
    ],
    hiddenTests: [
      { code: 'print(count_partitions(0))', expected: '1' },
      { code: 'print(count_partitions(1))', expected: '1' },
      { code: 'print(count_partitions(5))', expected: '7' },
      { code: 'print(count_partitions(30))', expected: '5604' },
      { code: 'print(count_partitions(60))', expected: '966467' },
      { code: 'print([count_partitions(i) for i in range(8)])', expected: '[1, 1, 2, 3, 5, 7, 11, 15]' },
    ],
    solution: `def count_partitions(n):
    memo = {}

    def p(total, largest):
        if total == 0:
            return 1
        if total < 0 or largest == 0:
            return 0
        key = (total, largest)
        if key not in memo:
            # use 'largest' at least once, or never use it
            memo[key] = p(total - largest, largest) + p(total, largest - 1)
        return memo[key]

    return p(n, n)
`,
    hint: 'p(n, m) = p(n - m, m) + p(n, m - 1). Trường hợp cơ sở: n == 0 -> 1; n < 0 hoặc m == 0 -> 0. Dùng dict với khóa (n, m).',
  },
  {
    id: 'ch3-hanoi',
    chapter: 3,
    title: 'Towers of Hanoi',
    difficulty: 'hard',
    statement: `Three pegs are named \`'A'\`, \`'B'\` and \`'C'\`. Peg \`src\` holds \`n\` disks of decreasing size (smallest on top). You must move all disks to peg \`dst\`, one disk at a time, never placing a larger disk on a smaller one; the third peg \`aux\` may be used as a helper.

Write a **recursive** function \`hanoi(n, src, dst, aux)\` that **returns** the list of moves in order, each move written as the string \`"X->Y"\` (take the top disk of peg X and put it on peg Y). For \`n = 0\` return an empty list. The list must be the standard shortest solution of \`2**n - 1\` moves.

**Example**

\`\`\`python
print(hanoi(2, 'A', 'C', 'B'))   # ['A->B', 'A->C', 'B->C']
\`\`\`

**Constraints:** \`0 <= n <= 12\`.`,
    starterCode: `def hanoi(n, src, dst, aux):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: "print(hanoi(1, 'A', 'C', 'B'))", expected: "['A->C']" },
      { code: "print(hanoi(2, 'A', 'C', 'B'))", expected: "['A->B', 'A->C', 'B->C']" },
    ],
    hiddenTests: [
      { code: "print(hanoi(0, 'A', 'C', 'B'))", expected: '[]' },
      {
        code: "print(hanoi(3, 'A', 'C', 'B'))",
        expected: "['A->C', 'A->B', 'C->B', 'A->C', 'B->A', 'B->C', 'A->C']",
      },
      { code: "print(hanoi(2, 'B', 'A', 'C'))", expected: "['B->C', 'B->A', 'C->A']" },
      { code: "print(len(hanoi(10, 'A', 'C', 'B')))", expected: '1023' },
      { code: "m = hanoi(12, 'A', 'C', 'B')\nprint(len(m), m[0], m[-1])", expected: '4095 A->B B->C' },
      {
        code: "pegs = {'A': [3, 2, 1], 'B': [], 'C': []}\nfor mv in hanoi(3, 'A', 'C', 'B'):\n    s, d = mv.split('->')\n    disk = pegs[s].pop()\n    assert not pegs[d] or pegs[d][-1] > disk\n    pegs[d].append(disk)\nprint(pegs['C'], pegs['A'], pegs['B'])",
        expected: '[3, 2, 1] [] []',
      },
    ],
    solution: `def hanoi(n, src, dst, aux):
    if n == 0:
        return []
    return (
        hanoi(n - 1, src, aux, dst)
        + [f"{src}->{dst}"]
        + hanoi(n - 1, aux, dst, src)
    )
`,
    hint: 'Chuyển n-1 đĩa sang cọc phụ, chuyển đĩa lớn nhất sang đích, rồi chuyển n-1 đĩa từ cọc phụ sang đích.',
  },
  {
    id: 'ch3-lis-memo',
    chapter: 3,
    title: 'Longest increasing subsequence',
    difficulty: 'hard',
    statement: `A *subsequence* of a list is obtained by deleting zero or more elements without changing the order of the rest. It is *strictly increasing* if every element is larger than the previous one.

Write a function \`lis_length(seq)\` that returns the length of the longest strictly increasing subsequence of \`seq\`. For an empty list return \`0\`.

Suggested approach: define a recursive helper \`best(i)\` = length of the longest increasing subsequence that **ends** at index \`i\`, memoize it in a dictionary, and take the maximum over all \`i\`.

**Example**

\`\`\`python
print(lis_length([10, 9, 2, 5, 3, 7, 101, 18]))   # 4  (for example 2, 3, 7, 18)
print(lis_length([5, 4, 3]))                      # 1
\`\`\`

**Constraints:** \`0 <= len(seq) <= 120\`.`,
    starterCode: `def lis_length(seq):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'print(lis_length([10, 9, 2, 5, 3, 7, 101, 18]))', expected: '4' },
      { code: 'print(lis_length([5, 4, 3]))', expected: '1' },
    ],
    hiddenTests: [
      { code: 'print(lis_length([]))', expected: '0' },
      { code: 'print(lis_length([1, 2, 3, 4]))', expected: '4' },
      { code: 'print(lis_length([3, 3, 3]))', expected: '1' },
      { code: 'print(lis_length([0, 8, 4, 12, 2, 10, 6, 14, 1, 9, 5, 13, 3, 11, 7, 15]))', expected: '6' },
      { code: 'print(lis_length(list(range(120))))', expected: '120' },
      { code: 'print(lis_length(list(range(120, 0, -1))))', expected: '1' },
    ],
    solution: `def lis_length(seq):
    memo = {}

    def best(i):
        # longest increasing subsequence ending at index i
        if i not in memo:
            memo[i] = 1 + max(
                (best(j) for j in range(i) if seq[j] < seq[i]),
                default=0,
            )
        return memo[i]

    return max((best(i) for i in range(len(seq))), default=0)
`,
    hint: 'best(i) = 1 + max(best(j)) với mọi j < i mà seq[j] < seq[i]; đáp án là max của best(i) trên mọi i. Gọi best theo thứ tự i tăng dần để độ sâu đệ quy nhỏ.',
  },
]
