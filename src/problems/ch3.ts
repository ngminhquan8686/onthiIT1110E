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
    explanation: `### Ý tưởng

Dùng **tham số có giá trị mặc định**: nếu nơi gọi không truyền \`exp\`, Python tự gán \`exp = 2\`. Phép lũy thừa đã có sẵn toán tử \`**\`, nên hàm chỉ cần một dòng.

### Từng bước

1. Chữ ký \`def power(base, exp=2):\` khai báo \`exp\` là tham số mặc định. Nó phải đứng **sau** tham số thường \`base\`.
2. \`return base ** exp\` tính và **trả về** kết quả cho nơi gọi. Toán tử \`**\` xử lý luôn số mũ 0 (ra \`1\`) và số mũ âm (ra số thực, ví dụ \`2 ** -1 == 0.5\`).
3. Lời gọi \`power(exp=3, base=4)\` dùng đối số theo tên nên thứ tự không quan trọng, vẫn ra \`64\`.

### Lỗi hay gặp

- Dùng \`print\` trong hàm thay vì \`return\`: test \`print(power(3))\` sẽ in \`9\` rồi thêm dòng \`None\`.
- Viết \`def power(exp=2, base):\`: tham số mặc định đứng trước tham số thường gây \`SyntaxError\`.
- Dùng \`^\` thay cho \`**\`: trong Python \`^\` là phép XOR bit, \`3 ^ 2\` ra \`1\` chứ không phải \`9\`.

### Độ phức tạp

- Thời gian: O(log exp) phép nhân (Python lũy thừa bằng bình phương liên tiếp), với dữ liệu của bài coi như tức thời.
- Bộ nhớ: O(1), không tạo cấu trúc dữ liệu phụ.`,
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
    explanation: `### Ý tưởng

Duyệt danh sách một lần, giữ hai biến "nhỏ nhất đến giờ" và "lớn nhất đến giờ", cập nhật khi gặp phần tử mới. Cuối cùng trả về cả hai cùng lúc bằng \`return a, b\` (Python gói thành tuple).

### Từng bước

1. \`if not nums: return None, None\`: danh sách rỗng không có phần tử nào để so sánh, nên xử lý trước.
2. \`smallest = largest = nums[0]\`: lấy phần tử đầu làm giá trị khởi đầu cho cả hai.
3. \`for x in nums[1:]:\` duyệt các phần tử còn lại; \`if x < smallest\` thì cập nhật \`smallest\`, \`if x > largest\` thì cập nhật \`largest\` (hai \`if\` độc lập).
4. \`return smallest, largest\` trả về tuple \`(smallest, largest)\`, nên nơi gọi có thể viết \`lo, hi = min_max(...)\`.

### Lỗi hay gặp

- Khởi tạo \`smallest = 0\`: sai khi mọi số đều dương (không bao giờ nhỏ hơn 0) hoặc với danh sách toàn số âm cho \`largest\`.
- Quên trường hợp danh sách rỗng: \`nums[0]\` gây \`IndexError\`.
- Trả về list \`[smallest, largest]\` thay vì tuple: in ra \`[1, 5]\` chứ không phải \`(1, 5)\`.

### Độ phức tạp

- Thời gian: O(n), mỗi phần tử được xét đúng một lần.
- Bộ nhớ: O(n) vì lát cắt \`nums[1:]\` tạo bản sao; duyệt bằng chỉ số thì chỉ cần O(1).`,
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
    explanation: `### Ý tưởng

\`n! = n * (n-1)!\`: bài toán cỡ \`n\` được đưa về chính nó với cỡ \`n - 1\`. Lặp lại cho tới khi gặp trường hợp biết ngay đáp án: \`0! = 1! = 1\`.

### Từng bước

1. \`if n <= 1: return 1\` là **trường hợp cơ sở**, gộp cả \`n = 0\` và \`n = 1\`.
2. \`return n * factorial(n - 1)\` là **bước đệ quy**: mỗi lời gọi giảm \`n\` đi 1 nên chắc chắn chạm tới trường hợp cơ sở.
3. Ví dụ \`factorial(3)\` = \`3 * factorial(2)\` = \`3 * 2 * factorial(1)\` = \`3 * 2 * 1\` = \`6\`. Các lời gọi trả kết quả ngược dần lên.

\`\`\`python
factorial(4)  # 4 * 3 * 2 * 1 = 24
\`\`\`

### Lỗi hay gặp

- Chỉ viết \`if n == 1\`: gọi \`factorial(0)\` sẽ đệ quy mãi tới số âm và gây \`RecursionError\`.
- Quên \`return\` trước \`n * factorial(n - 1)\`: hàm trả về \`None\` và phép nhân ở tầng trên báo \`TypeError\`.
- Viết \`factorial(n) - 1\` thay vì \`factorial(n - 1)\`: không bao giờ giảm \`n\`, đệ quy vô hạn.

### Độ phức tạp

- Thời gian: O(n) lời gọi, mỗi lời gọi một phép nhân.
- Bộ nhớ: O(n) cho ngăn xếp đệ quy (mỗi lời gọi đang chờ giữ một khung).`,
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
    explanation: `### Ý tưởng

Trong hàm, câu lệnh gán cho một tên sẽ tạo **biến cục bộ** mới. Muốn sửa biến \`counter\` ở phạm vi toàn cục, phải khai báo \`global counter\` trước khi gán.

### Từng bước

1. \`global counter\` báo cho Python rằng tên \`counter\` trong hàm là biến toàn cục của module.
2. \`counter += step\` cộng dồn vào chính biến toàn cục đó (\`step\` mặc định là \`1\`).
3. \`return counter\` trả giá trị mới, nên \`print(increment(5))\` in ra tổng hiện tại; sau lời gọi, \`print(counter)\` ở ngoài hàm cũng thấy giá trị đã đổi.

### Lỗi hay gặp

- Thiếu \`global counter\`: dòng \`counter += step\` báo \`UnboundLocalError\` vì Python coi \`counter\` là biến cục bộ chưa có giá trị.
- Viết \`counter = 0\` bên trong hàm: mỗi lần gọi lại đặt về 0, không đếm dồn được.
- Chỉ \`print(counter)\` trong hàm mà không \`return\`: \`x = increment(4)\` nhận \`None\`.

### Độ phức tạp

- Thời gian: O(1) cho mỗi lời gọi.
- Bộ nhớ: O(1), chỉ dùng một biến toàn cục.`,
    hint: 'Khai báo "global counter" ở đầu hàm trước khi gán lại counter.',
  },
  {
    id: 'ch3-prime-average',
    chapter: 3,
    title: 'Average of the primes',
    difficulty: 'easy',
    statement: `Write a function \`is_prime(n)\` that returns \`1\` if the integer \`n\` is a prime number and \`0\` otherwise (numbers below 2 are not prime).

Then write the main program that uses \`is_prime\`:

- **Input:** the first line contains an integer \`m\`; the second line contains \`m\` integers separated by spaces (the line is empty when \`m = 0\`).
- **Output:** the average of the prime numbers among them, printed with **exactly 2 digits after the decimal point**. If there is no prime number, print \`No primes\`.

**Example**

Input:

\`\`\`
5
2 3 4 5 6
\`\`\`

Output:

\`\`\`
3.33
\`\`\`

(The primes are 2, 3 and 5; their average is 10 / 3.)

**Constraints:** \`0 <= m <= 1000\`; every value satisfies \`-10**6 <= x <= 10**6\`.`,
    starterCode: `def is_prime(n):
    # YOUR CODE HERE: return 1 if n is prime, otherwise 0
    pass


# YOUR CODE HERE: read the input, then print the average of the primes
`,
    sampleTests: [
      { code: '', stdin: '5\n2 3 4 5 6\n', expected: '3.33' },
      { code: '', stdin: '3\n1 4 9\n', expected: 'No primes' },
    ],
    hiddenTests: [
      { code: '', stdin: '1\n7\n', expected: '7.00' },
      { code: '', stdin: '0\n\n', expected: 'No primes' },
      { code: '', stdin: '4\n-7 0 1 2\n', expected: '2.00' },
      { code: '', stdin: '6\n97 89 1 100 2 3\n', expected: '47.75' },
      { code: '', stdin: '5\n11 11 11 11 11\n', expected: '11.00' },
      { code: '', stdin: '2\n999983 1000000\n', expected: '999983.00' },
      { code: '', stdin: '10\n1 2 3 4 5 6 7 8 9 10\n', expected: '4.25' },
    ],
    solution: `def is_prime(n):
    if n < 2:
        return 0
    d = 2
    while d * d <= n:
        if n % d == 0:
            return 0
        d += 1
    return 1


m = int(input())
nums = [int(x) for x in input().split()]

total = 0
count = 0
for x in nums:
    if is_prime(x):
        total += x
        count += 1

if count == 0:
    print("No primes")
else:
    print(f"{total / count:.2f}")
`,
    explanation: `### Ý tưởng

Tách bài thành hai phần: hàm \`is_prime\` chỉ lo kiểm tra **một** số, còn chương trình chính đọc dữ liệu, gọi hàm cho từng số, cộng dồn tổng và đếm số lượng số nguyên tố rồi chia.

### Từng bước

1. Trong \`is_prime\`: \`if n < 2: return 0\` loại 0, 1 và số âm.
2. Vòng \`while d * d <= n\` thử các ước \`d = 2, 3, ...\` tới căn bậc hai của \`n\`; gặp \`n % d == 0\` thì \`return 0\` ngay. Hết vòng mà không có ước nào thì \`return 1\`.
3. Chương trình chính: \`m = int(input())\`, rồi \`input().split()\` tách dòng thứ hai thành các chuỗi và đổi sang \`int\`.
4. Với mỗi \`x\`, \`if is_prime(x):\` (giá trị \`1\` được coi là đúng) thì cộng vào \`total\` và tăng \`count\`.
5. Nếu \`count == 0\` in \`No primes\`, ngược lại in \`f"{total / count:.2f}"\` để có đúng 2 chữ số thập phân.

### Lỗi hay gặp

- Chia cho \`count\` khi \`count == 0\` gây \`ZeroDivisionError\`; phải kiểm tra trước.
- Coi \`1\` hoặc số âm là số nguyên tố vì quên điều kiện \`n < 2\`.
- In \`total / count\` không định dạng: ra \`3.3333333333333335\` thay vì \`3.33\`.
- Thử ước tới \`n - 1\` thay vì tới căn \`n\`: vẫn đúng nhưng rất chậm với số cỡ \`10**6\`.

### Độ phức tạp

- Thời gian: O(m·√V), với V là giá trị lớn nhất, vì mỗi số cần tối đa √V phép chia.
- Bộ nhớ: O(m) để lưu danh sách số đọc vào.`,
    hint: 'Viết is_prime trước (thử ước d tới khi d * d > n), rồi trong chương trình chính cộng dồn tổng và đếm các số nguyên tố; nhớ trường hợp không có số nào.',
  },
  {
    id: 'ch3-function-factory',
    chapter: 3,
    title: 'Functions that build functions',
    difficulty: 'easy',
    statement: `In Python a function is a value: it can be passed to another function and also **returned** from one.

Write two functions:

- \`make_multiplier(n)\` returns a **new function** that takes one argument \`x\` and returns \`x * n\`.
- \`compose(f, g)\` returns a **new function** that takes one argument \`x\` and returns \`f(g(x))\` (first apply \`g\`, then \`f\`).

Using \`lambda\` is the natural way to write both.

**Example**

\`\`\`python
double = make_multiplier(2)
triple = make_multiplier(3)
print(double(11), triple(11))         # 22 33

inc_then_double = compose(make_multiplier(2), lambda x: x + 1)
print(inc_then_double(5))             # 12   (5 + 1 = 6, then 6 * 2)
\`\`\`

**Constraints:** \`n\` is an int; the functions passed to \`compose\` take one argument.`,
    starterCode: `def make_multiplier(n):
    # YOUR CODE HERE
    pass


def compose(f, g):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      {
        code: 'double = make_multiplier(2)\ntriple = make_multiplier(3)\nprint(double(11), triple(11))',
        expected: '22 33',
      },
      {
        code: 'inc_then_double = compose(make_multiplier(2), lambda x: x + 1)\nprint(inc_then_double(5))',
        expected: '12',
      },
    ],
    hiddenTests: [
      { code: 'print(make_multiplier(0)(99))', expected: '0' },
      { code: "print(make_multiplier(3)('ab'))", expected: 'ababab' },
      { code: 'f = make_multiplier(4)\nprint(f(1), f(2.5))', expected: '4 10.0' },
      { code: 'print(compose(lambda x: x + 1, make_multiplier(3))(4))', expected: '13' },
      { code: "print(compose(str, abs)(-7) + '!')", expected: '7!' },
      { code: 'print(callable(make_multiplier(5)), callable(compose(abs, abs)))', expected: 'True True' },
      {
        code: 'h = compose(make_multiplier(2), make_multiplier(5))\nprint([h(i) for i in range(4)])',
        expected: '[0, 10, 20, 30]',
      },
    ],
    solution: `def make_multiplier(n):
    return lambda x: x * n


def compose(f, g):
    return lambda x: f(g(x))
`,
    explanation: `### Ý tưởng

Hàm trong Python là một giá trị như số hay chuỗi, nên một hàm có thể **trả về** một hàm khác. \`lambda\` tạo nhanh một hàm vô danh; hàm đó "nhớ" các biến \`n\`, \`f\`, \`g\` của lời gọi đã tạo ra nó.

### Từng bước

1. \`make_multiplier(n)\` trả về \`lambda x: x * n\`. Lúc này chưa nhân gì cả; phép nhân chỉ xảy ra khi gọi hàm kết quả, ví dụ \`double(11)\`.
2. Mỗi lời gọi \`make_multiplier\` tạo một hàm riêng: \`double\` nhớ \`n = 2\`, \`triple\` nhớ \`n = 3\`.
3. \`compose(f, g)\` trả về \`lambda x: f(g(x))\`: áp dụng \`g\` trước, lấy kết quả đưa vào \`f\`.

\`\`\`python
h = compose(make_multiplier(2), make_multiplier(5))
h(3)   # make_multiplier(5)(3) = 15, rồi 15 * 2 = 30
\`\`\`

### Lỗi hay gặp

- Trả về giá trị thay vì hàm, ví dụ \`return x * n\` (không có \`x\` nào) hoặc \`return f(g)\`: test gọi \`double(11)\` sẽ lỗi.
- Đảo thứ tự trong \`compose\`: \`g(f(x))\` cho \`13\` thành \`15\` và ngược lại.
- Gọi \`print\` bên trong \`lambda\`: hàm trả về \`None\` thay vì kết quả.

### Độ phức tạp

- Thời gian: O(1) để tạo hàm; mỗi lần gọi hàm kết quả cũng O(1) (cộng chi phí của \`f\`, \`g\`).
- Bộ nhớ: O(1) cho mỗi hàm được tạo.`,
    hint: 'make_multiplier chỉ cần "return lambda x: x * n". compose làm tương tự: trả về một lambda gọi g trước rồi đưa kết quả cho f.',
  },
  {
    id: 'ch3-palindrome-anagram',
    chapter: 3,
    title: 'Palindromes and anagrams',
    difficulty: 'easy',
    statement: `Write two functions that work on strings. Both must **ignore spaces and letter case** (every other character counts as it is).

- \`is_palindrome(s)\` returns \`True\` if \`s\` reads the same forwards and backwards, otherwise \`False\`.
- \`are_anagrams(s1, s2)\` returns \`True\` if \`s1\` and \`s2\` contain exactly the same characters with the same counts (in any order), otherwise \`False\`.

A good design is a small helper function that removes spaces and lowercases a string, reused by both functions.

**Example**

\`\`\`python
print(is_palindrome('A man a plan a canal Panama'))   # True
print(is_palindrome('hello'))                         # False
print(are_anagrams('listen', 'silent'))               # True
print(are_anagrams('Dormitory', 'dirty room'))        # True
\`\`\`

**Constraints:** strings have at most 1000 characters; an empty string is a palindrome.`,
    starterCode: `def is_palindrome(s):
    # YOUR CODE HERE
    pass


def are_anagrams(s1, s2):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: "print(is_palindrome('A man a plan a canal Panama'))", expected: 'True' },
      { code: "print(are_anagrams('listen', 'silent'))", expected: 'True' },
    ],
    hiddenTests: [
      { code: "print(is_palindrome('Racecar'), is_palindrome('hello'))", expected: 'True False' },
      { code: "print(is_palindrome(''), is_palindrome('Ab'))", expected: 'True False' },
      { code: "print(is_palindrome('Never odd or even'))", expected: 'True' },
      { code: "print(are_anagrams('Dormitory', 'dirty room'))", expected: 'True' },
      { code: "print(are_anagrams('abc', 'abd'), are_anagrams('aab', 'abb'))", expected: 'False False' },
      { code: "print(are_anagrams('', '   '))", expected: 'True' },
      { code: "s = 'Top Spot'\nprint(is_palindrome(s), s)", expected: 'True Top Spot' },
    ],
    solution: `def clean(s):
    return s.replace(" ", "").lower()


def is_palindrome(s):
    t = clean(s)
    return t == t[::-1]


def are_anagrams(s1, s2):
    return sorted(clean(s1)) == sorted(clean(s2))
`,
    explanation: `### Ý tưởng

Cả hai hàm đều cần cùng một bước chuẩn hóa: bỏ dấu cách và đổi về chữ thường. Viết riêng một hàm phụ \`clean\` rồi dùng lại, đúng tinh thần "chia nhỏ chương trình thành hàm". Sau khi chuẩn hóa: chuỗi đối xứng khi bằng chuỗi đảo ngược; hai chuỗi là anagram khi sắp xếp các ký tự xong thì giống nhau.

### Từng bước

1. \`clean(s)\` trả về \`s.replace(" ", "").lower()\`: xóa mọi dấu cách rồi hạ chữ thường.
2. \`is_palindrome\`: \`t = clean(s)\`, rồi \`return t == t[::-1]\` (\`[::-1]\` tạo chuỗi đảo ngược). Biểu thức so sánh đã là \`True\`/\`False\` nên trả về trực tiếp.
3. \`are_anagrams\`: \`sorted(...)\` biến chuỗi thành danh sách ký tự đã sắp xếp; hai danh sách bằng nhau nghĩa là cùng ký tự, cùng số lần xuất hiện.

\`\`\`python
sorted(clean('Dormitory'))   # ['d', 'i', 'm', 'o', 'o', 'r', 'r', 't', 'y']
\`\`\`

### Lỗi hay gặp

- Quên \`.lower()\`: \`'Racecar'\` bị coi là không đối xứng vì \`'R' != 'r'\`.
- So sánh \`set(s1) == set(s2)\` cho anagram: bỏ mất số lần xuất hiện, nên \`'aab'\` và \`'abb'\` bị coi là anagram.
- Viết \`if ...: return True else: return False\` dài dòng; trả về thẳng biểu thức so sánh gọn hơn.

### Độ phức tạp

- Thời gian: O(n) cho \`is_palindrome\`, O(n log n) cho \`are_anagrams\` (do sắp xếp).
- Bộ nhớ: O(n) cho chuỗi đã chuẩn hóa và danh sách đã sắp xếp.`,
    hint: 'Viết hàm phụ chuẩn hóa chuỗi (replace(" ", "") rồi lower()). Palindrome: so với t[::-1]. Anagram: so sánh sorted của hai chuỗi.',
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
    explanation: `### Ý tưởng

Đệ quy thẳng theo công thức \`fib(n-1) + fib(n-2)\` tính lại cùng một giá trị rất nhiều lần (số lời gọi tăng theo hàm mũ). **Ghi nhớ** (memoization): lần đầu tính \`fib(n)\` thì lưu vào dict \`memo\`; các lần sau chỉ tra dict.

### Từng bước

1. \`if n < 2: return n\` là hai trường hợp cơ sở \`fib(0) = 0\`, \`fib(1) = 1\` gộp làm một.
2. \`if n not in memo:\` chỉ khi chưa có kết quả mới tính \`memo[n] = fib(n - 1) + fib(n - 2)\`.
3. \`return memo[n]\` trả kết quả đã lưu. Dict \`memo\` khai báo ở mức module nên được giữ lại giữa các lời gọi (đọc/sửa phần tử của dict không cần \`global\`).

\`\`\`python
fib(5)  # tính fib(4), fib(3), ... mỗi giá trị đúng một lần
\`\`\`

### Lỗi hay gặp

- Bỏ memo: \`fib(50)\` cần hàng tỉ lời gọi, bài bị quá thời gian.
- Đặt \`memo = {}\` **bên trong** \`fib\`: mỗi lời gọi đệ quy có dict mới, ghi nhớ vô tác dụng.
- Lưu kết quả nhưng quên \`return memo[n]\` ở cuối, hàm trả về \`None\`.

### Độ phức tạp

- Thời gian: O(n), mỗi \`fib(k)\` với \`k <= n\` chỉ tính một lần.
- Bộ nhớ: O(n) cho dict \`memo\` và cho ngăn xếp đệ quy sâu khoảng \`n\` tầng.`,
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
    explanation: `### Ý tưởng

Xây kết quả như một dây chuyền ba bước, mỗi bước là một hàm bậc cao nhận \`lambda\`: **lọc** số chẵn, **biến đổi** mỗi số thành bình phương, rồi **gộp** tất cả bằng phép cộng.

### Từng bước

1. \`evens = filter(lambda x: x % 2 == 0, nums)\` giữ lại các phần tử chẵn (\`-2 % 2 == 0\` nên số âm chẵn cũng được giữ).
2. \`squares = map(lambda x: x * x, evens)\` bình phương từng số chẵn.
3. \`reduce(lambda acc, x: acc + x, squares, 0)\` cộng dồn: \`acc\` bắt đầu từ \`0\`, lần lượt cộng thêm từng \`x\`.
4. \`filter\` và \`map\` không sửa \`nums\`, nên danh sách gốc giữ nguyên.

\`\`\`python
# cách tương đương, gọn hơn
sum(x * x for x in nums if x % 2 == 0)
\`\`\`

### Lỗi hay gặp

- Gọi \`reduce\` không có giá trị khởi tạo \`0\`: với danh sách rỗng (hoặc không có số chẵn) sẽ gây \`TypeError\`.
- Đảo thứ tự: \`map\` bình phương trước rồi mới lọc chẵn vẫn ra đúng (bình phương giữ tính chẵn lẻ), nhưng lọc trước thì ít việc hơn và dễ đọc hơn.
- Quên \`from functools import reduce\`: \`reduce\` không phải hàm built-in trong Python 3.

### Độ phức tạp

- Thời gian: O(n), mỗi phần tử đi qua dây chuyền một lần.
- Bộ nhớ: O(1) thêm, vì \`filter\` và \`map\` sinh phần tử dần dần, không tạo danh sách trung gian.`,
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
    explanation: `### Ý tưởng

Thử chia \`n\` cho \`d = 2, 3, 4, ...\`. Mỗi khi \`d\` chia hết thì ghi \`d\` vào kết quả và chia \`n\` cho \`d\`, lặp tới khi hết chia được. Vì đã chia hết các ước nhỏ hơn, mọi \`d\` chia hết lúc đó đều là số nguyên tố.

### Từng bước

1. \`factors = []\`, \`d = 2\`.
2. Vòng ngoài \`while d * d <= n:\` chỉ thử \`d\` tới căn bậc hai của \`n\` hiện tại.
3. Vòng trong \`while n % d == 0:\` ghi \`d\` (\`factors.append(d)\`) và \`n //= d\`, nên một thừa số lặp lại đúng số lần nó chia hết \`n\`.
4. \`d += 1\` sang ước tiếp theo. Các hợp số như 4, 6 không bao giờ chia hết vì 2, 3 đã bị chia hết trước đó.
5. Sau vòng lặp, \`if n > 1:\` phần còn lại là một số nguyên tố lớn hơn căn của \`n\` ban đầu, thêm nó vào cuối. Với \`n = 1\`, danh sách vẫn rỗng.

### Lỗi hay gặp

- Dùng \`if\` thay cho vòng \`while\` bên trong: 360 chỉ cho một số 2 thay vì ba số 2.
- Quên bước \`if n > 1\`: \`97\` hoặc \`2 * 643\` mất thừa số nguyên tố lớn cuối cùng.
- Dùng \`n /= d\`: \`n\` thành số thực, kết quả in ra \`643.0\`.

### Độ phức tạp

- Thời gian: O(√n), vì \`d\` chỉ chạy tới căn \`n\`.
- Bộ nhớ: O(log n) cho danh sách thừa số (mỗi thừa số ít nhất là 2).`,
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
    explanation: `### Ý tưởng

\`sorted\` nhận tham số \`key\`: một hàm biến mỗi phần tử thành "khóa" để so sánh. Cho khóa là tuple \`(len(w), w)\`: Python so tuple từ trái sang phải, nên so độ dài trước, độ dài bằng nhau mới so theo bảng chữ cái.

### Từng bước

1. \`key=lambda w: (len(w), w)\` tạo khóa, ví dụ \`'fig'\` có khóa \`(3, 'fig')\`, \`'date'\` có khóa \`(4, 'date')\`.
2. \`sorted(words, key=...)\` sắp xếp theo khóa và **trả về danh sách mới**.
3. Danh sách \`words\` gốc không bị đụng tới, đúng yêu cầu đề.

\`\`\`python
sorted(['bb', 'a', 'aa', 'b'], key=lambda w: (len(w), w))
# ['a', 'b', 'aa', 'bb']
\`\`\`

### Lỗi hay gặp

- Dùng \`words.sort(...)\`: sửa danh sách gốc tại chỗ và trả về \`None\`.
- Chỉ dùng \`key=len\`: các từ cùng độ dài giữ thứ tự ban đầu chứ không theo bảng chữ cái.
- Sắp xếp hai lần theo thứ tự sai (theo độ dài trước, chữ cái sau) làm hỏng tiêu chí chính.

### Độ phức tạp

- Thời gian: O(n log n) phép so sánh (mỗi phép so khóa tốn thêm tối đa độ dài từ).
- Bộ nhớ: O(n) cho danh sách kết quả và các khóa.`,
    hint: 'Cho key trả về một tuple (len(w), w): Python so sánh tuple lần lượt từng phần tử.',
  },
  {
    id: 'ch3-binary-recursive',
    chapter: 3,
    title: 'Decimal to binary, recursively',
    difficulty: 'medium',
    statement: `Write a **recursive** function \`to_binary(n)\` that returns the binary representation of the non-negative integer \`n\` as a **string** of \`0\`s and \`1\`s, without leading zeros. For \`n = 0\` return \`'0'\`.

Do not use \`bin\`, \`format\` or f-string format specs such as \`:b\`.

Idea: the last binary digit of \`n\` is \`n % 2\`, and the digits before it are the binary representation of \`n // 2\`.

**Example**

\`\`\`python
print(to_binary(10))   # 1010
print(to_binary(0))    # 0
\`\`\`

**Constraints:** \`0 <= n <= 10**18\`.`,
    starterCode: `def to_binary(n):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'print(to_binary(10))', expected: '1010' },
      { code: 'print(to_binary(0))', expected: '0' },
    ],
    hiddenTests: [
      { code: 'print(to_binary(1), to_binary(2))', expected: '1 10' },
      { code: 'print(to_binary(255))', expected: '11111111' },
      { code: 'print(to_binary(1024))', expected: '10000000000' },
      { code: 'print(to_binary(2 ** 40))', expected: '10000000000000000000000000000000000000000' },
      {
        code: 'print(to_binary(10 ** 18))',
        expected: '110111100000101101101011001110100111011001000000000000000000',
      },
      { code: 'print(type(to_binary(5)).__name__, len(to_binary(5)))', expected: 'str 3' },
      { code: 'print(int(to_binary(123456789), 2))', expected: '123456789' },
    ],
    solution: `def to_binary(n):
    if n < 2:
        return str(n)
    return to_binary(n // 2) + str(n % 2)
`,
    explanation: `### Ý tưởng

Chữ số nhị phân **cuối cùng** của \`n\` là \`n % 2\`; bỏ chữ số đó đi (chia nguyên cho 2) ta được \`n // 2\`, mà biểu diễn nhị phân của nó chính là phần đứng trước. Vậy \`to_binary(n) = to_binary(n // 2) + str(n % 2)\`, dừng lại khi \`n\` chỉ còn một chữ số (\`0\` hoặc \`1\`).

### Từng bước

1. \`if n < 2: return str(n)\` là trường hợp cơ sở: \`0\` thành \`'0'\`, \`1\` thành \`'1'\`. Nhờ vậy kết quả không có số 0 thừa ở đầu.
2. \`return to_binary(n // 2) + str(n % 2)\`: gọi đệ quy cho phần đầu rồi **nối chuỗi** chữ số cuối vào sau.
3. Ví dụ \`to_binary(10)\` = \`to_binary(5) + '0'\` = \`to_binary(2) + '1' + '0'\` = \`'1' + '0' + '1' + '0'\` = \`'1010'\`.

### Lỗi hay gặp

- Nối sai thứ tự \`str(n % 2) + to_binary(n // 2)\`: được chuỗi bị đảo ngược (\`'0101'\`).
- Cộng số thay vì nối chuỗi (\`to_binary(n // 2) * 10 + n % 2\`): trả về \`int\` chứ không phải \`str\`.
- Cơ sở \`if n == 0: return ''\`: \`to_binary(0)\` ra chuỗi rỗng thay vì \`'0'\`.
- Dùng \`n / 2\`: ra số thực, đệ quy không dừng đúng.

### Độ phức tạp

- Thời gian: O(log n) lời gọi (mỗi lần \`n\` giảm một nửa); việc nối chuỗi làm tổng chi phí cỡ O(log² n), vẫn rất nhỏ.
- Bộ nhớ: O(log n) cho ngăn xếp đệ quy, khoảng 60 tầng với \`n = 10**18\`.`,
    hint: 'Trường hợp cơ sở: n < 2 thì trả về str(n). Bước đệ quy: to_binary(n // 2) + str(n % 2).',
  },
  {
    id: 'ch3-pascal-combination',
    chapter: 3,
    title: "Combinations and a row of Pascal's triangle",
    difficulty: 'medium',
    statement: `The number of ways to choose \`r\` items from \`n\` items, \`C(n, r)\`, satisfies the recursive rule

\`C(n, r) = C(n - 1, r - 1) + C(n - 1, r)\`, with \`C(n, 0) = C(n, n) = 1\`,

and \`C(n, r) = 0\` when \`r < 0\` or \`r > n\`.

1. Write a **recursive** function \`combination(n, r)\` that uses this rule. Store already computed results in the dictionary \`memo\` (key \`(n, r)\`) so that large inputs finish quickly.
2. Write a function \`pascal_row(n)\` that returns row \`n\` of Pascal's triangle as a list: \`[C(n, 0), C(n, 1), ..., C(n, n)]\`. It must call \`combination\`.

**Example**

\`\`\`python
print(combination(5, 2))   # 10
print(pascal_row(4))       # [1, 4, 6, 4, 1]
\`\`\`

**Constraints:** \`0 <= n <= 100\`; \`r\` is any integer.`,
    starterCode: `memo = {}


def combination(n, r):
    # YOUR CODE HERE
    pass


def pascal_row(n):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'print(combination(5, 2))', expected: '10' },
      { code: 'print(pascal_row(4))', expected: '[1, 4, 6, 4, 1]' },
    ],
    hiddenTests: [
      { code: 'print(combination(0, 0), combination(7, 7), combination(7, 0))', expected: '1 1 1' },
      { code: 'print(combination(5, 7), combination(5, -1))', expected: '0 0' },
      { code: 'print(combination(52, 5))', expected: '2598960' },
      { code: 'print(combination(100, 50))', expected: '100891344545564193334812497256' },
      { code: 'print(pascal_row(0), pascal_row(1))', expected: '[1] [1, 1]' },
      { code: 'print(sum(pascal_row(20)))', expected: '1048576' },
      { code: 'print(pascal_row(6))', expected: '[1, 6, 15, 20, 15, 6, 1]' },
    ],
    solution: `memo = {}


def combination(n, r):
    if r < 0 or r > n:
        return 0
    if r == 0 or r == n:
        return 1
    if (n, r) not in memo:
        memo[(n, r)] = combination(n - 1, r - 1) + combination(n - 1, r)
    return memo[(n, r)]


def pascal_row(n):
    return [combination(n, r) for r in range(n + 1)]
`,
    explanation: `### Ý tưởng

Công thức \`C(n, r) = C(n-1, r-1) + C(n-1, r)\` chính là quy tắc của tam giác Pascal: mỗi số bằng tổng hai số ngay phía trên. Đệ quy thẳng sẽ tính lại cùng một \`C\` rất nhiều lần, nên ta ghi nhớ kết quả trong dict \`memo\` với khóa là tuple \`(n, r)\`.

### Từng bước

1. \`if r < 0 or r > n: return 0\`: chọn số phần tử âm hoặc nhiều hơn \`n\` là không thể.
2. \`if r == 0 or r == n: return 1\`: hai cạnh của tam giác Pascal.
3. \`if (n, r) not in memo:\` thì tính \`combination(n - 1, r - 1) + combination(n - 1, r)\` và lưu vào \`memo[(n, r)]\`.
4. \`return memo[(n, r)]\` trả kết quả đã lưu.
5. \`pascal_row(n)\` dùng list comprehension gọi \`combination(n, r)\` cho \`r\` từ \`0\` tới \`n\` (nhớ \`range(n + 1)\`).

### Lỗi hay gặp

- Không ghi nhớ: \`combination(100, 50)\` cần cỡ \`10**29\` lời gọi, không bao giờ chạy xong.
- Thiếu trường hợp \`r < 0 or r > n\`: đệ quy đi xuống các ô ngoài tam giác và không dừng.
- \`range(n)\` thay vì \`range(n + 1)\`: hàng bị thiếu số \`1\` cuối cùng.
- Tính bằng \`factorial(n) / (factorial(r) * factorial(n - r))\`: dùng \`/\` ra số thực (\`10.0\`) và mất chính xác với số lớn.

### Độ phức tạp

- Thời gian: O(n²), vì có tối đa khoảng \`n²/2\` cặp \`(n, r)\` khác nhau và mỗi cặp chỉ tính một lần.
- Bộ nhớ: O(n²) cho \`memo\`, cộng O(n) cho ngăn xếp đệ quy.`,
    hint: 'Xử lý r < 0 hoặc r > n (trả về 0) và r == 0 hoặc r == n (trả về 1) trước, rồi dùng memo[(n, r)] để lưu kết quả của bước đệ quy.',
  },
  {
    id: 'ch3-list-stats',
    chapter: 3,
    title: 'Median, mode and range',
    difficulty: 'medium',
    statement: `Write three functions that each take a **non-empty** list of numbers \`lst\` and must **not modify** it:

- \`find_median(lst)\`: the middle value after sorting. If the length is odd, return the middle element itself. If it is even, return the average of the two middle elements computed with \`/\` (so it is a float, e.g. \`2.5\` or \`3.0\`).
- \`find_mode(lst)\`: the value that occurs most often. If several values tie, return the **smallest** of them.
- \`find_range(lst)\`: the largest value minus the smallest value.

The tests print the returned values directly with \`print\`.

**Example**

\`\`\`python
data = [3, 1, 4, 1, 5]
print(find_median(data), find_mode(data), find_range(data))   # 3 1 4
print(find_median([4, 1, 3, 2]))                              # 2.5
\`\`\`

**Constraints:** \`1 <= len(lst) <= 1000\`; values are ints or floats.`,
    starterCode: `def find_median(lst):
    # YOUR CODE HERE
    pass


def find_mode(lst):
    # YOUR CODE HERE
    pass


def find_range(lst):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      {
        code: 'data = [3, 1, 4, 1, 5]\nprint(find_median(data), find_mode(data), find_range(data))',
        expected: '3 1 4',
      },
      { code: 'print(find_median([4, 1, 3, 2]))', expected: '2.5' },
    ],
    hiddenTests: [
      { code: 'print(find_median([7]), find_mode([7]), find_range([7]))', expected: '7 7 0' },
      { code: 'print(find_median([2, 4]))', expected: '3.0' },
      { code: 'print(find_median([10, -10, 0, 5, 5, 5]))', expected: '5.0' },
      { code: 'print(find_mode([5, 3, 5, 3, 1]))', expected: '3' },
      { code: 'print(find_mode([-1, -1, 2, 2, 0]))', expected: '-1' },
      { code: 'print(find_range([-5, 10, 0]), find_range([2.5, 2.5]))', expected: '15 0.0' },
      {
        code: 'd = [3, 1, 2]\nfind_median(d)\nfind_mode(d)\nfind_range(d)\nprint(d)',
        expected: '[3, 1, 2]',
      },
    ],
    solution: `def find_median(lst):
    s = sorted(lst)
    n = len(s)
    mid = n // 2
    if n % 2 == 1:
        return s[mid]
    return (s[mid - 1] + s[mid]) / 2


def find_mode(lst):
    counts = {}
    for x in lst:
        counts[x] = counts.get(x, 0) + 1
    best = None
    for x in sorted(counts):
        if best is None or counts[x] > counts[best]:
            best = x
    return best


def find_range(lst):
    return max(lst) - min(lst)
`,
    explanation: `### Ý tưởng

Mỗi đại lượng thống kê là một hàm nhỏ, độc lập. Trung vị cần dữ liệu đã sắp xếp (dùng \`sorted\` để có **bản sao**, không đụng list gốc). Mốt cần đếm số lần xuất hiện, dùng dict \`giá trị -> số lần\`. Khoảng biến thiên chỉ là \`max - min\`.

### Từng bước

1. \`find_median\`: \`s = sorted(lst)\`, \`mid = n // 2\`. Nếu \`n\` lẻ, \`s[mid]\` là phần tử giữa. Nếu \`n\` chẵn, hai phần tử giữa là \`s[mid - 1]\` và \`s[mid]\`; trả về \`(s[mid - 1] + s[mid]) / 2\`.
2. \`find_mode\`: vòng \`for x in lst\` đếm bằng \`counts[x] = counts.get(x, 0) + 1\`.
3. Sau đó duyệt các giá trị theo thứ tự **tăng dần** (\`sorted(counts)\`) và chỉ thay \`best\` khi số lần **lớn hơn hẳn** (\`>\`). Khi hòa, giá trị nhỏ hơn đã đứng trước nên được giữ lại.
4. \`find_range\`: \`return max(lst) - min(lst)\`.

\`\`\`python
counts = {5: 2, 3: 2, 1: 1}
# duyệt 1, 3, 5: best = 1 -> 3 (2 > 1) -> giữ 3 (2 không > 2)
\`\`\`

### Lỗi hay gặp

- Dùng \`lst.sort()\` trong \`find_median\`: sắp xếp luôn list của người gọi, vi phạm yêu cầu "không sửa".
- Lấy \`s[n // 2]\` cho cả trường hợp chẵn: \`[4, 1, 3, 2]\` ra \`3\` thay vì \`2.5\`.
- Dùng \`>=\` khi chọn mốt: khi hòa sẽ lấy giá trị **lớn** nhất.
- Dùng \`//\` thay cho \`/\` ở trung vị: \`[2, 5]\` ra \`3\` thay vì \`3.5\`.

### Độ phức tạp

- Thời gian: O(n log n) cho \`find_median\` và \`find_mode\` (do sắp xếp), O(n) cho \`find_range\`.
- Bộ nhớ: O(n) cho bản sao đã sắp xếp và dict đếm.`,
    hint: 'Median: sorted(lst) rồi xét n chẵn/lẻ. Mode: đếm bằng dict, duyệt khóa theo thứ tự tăng dần và chỉ cập nhật khi số lần lớn hơn hẳn. Range: max - min.',
  },
  {
    id: 'ch3-trapezoid-integral',
    chapter: 3,
    title: 'Trapezoidal rule integration',
    difficulty: 'medium',
    statement: `Functions can be passed to other functions as arguments. Use this to approximate a definite integral with the **trapezoidal rule**.

Write a function \`integral(f, a, b, n=1000)\` where \`f\` is a function of one variable. Split \`[a, b]\` into \`n\` equal parts of width \`h = (b - a) / n\` and **return**

\`h * ( (f(a) + f(b)) / 2 + f(a + h) + f(a + 2h) + ... + f(a + (n-1)h) )\`

The tests print the result with **exactly 4 digits after the decimal point** (\`f"{value:.4f}"\`).

**Example**

\`\`\`python
print(f"{integral(lambda x: x * x, 0, 3):.4f}")      # 9.0000
print(f"{integral(lambda x: x * x, 0, 2, 4):.4f}")   # 2.7500
\`\`\`

In the second call \`h = 0.5\` and the sum is \`(0 + 4) / 2 + 0.25 + 1 + 2.25 = 5.5\`, so the result is \`5.5 * 0.5 = 2.75\`.

**Constraints:** \`1 <= n <= 10**4\`; \`a\` and \`b\` are numbers (\`a\` may be greater than or equal to \`b\`; just apply the formula).`,
    starterCode: `def integral(f, a, b, n=1000):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'print(f"{integral(lambda x: x * x, 0, 3):.4f}")', expected: '9.0000' },
      { code: 'print(f"{integral(lambda x: x * x, 0, 2, 4):.4f}")', expected: '2.7500' },
    ],
    hiddenTests: [
      { code: 'import math\nprint(f"{integral(math.sin, 0, math.pi):.4f}")', expected: '2.0000' },
      { code: 'print(f"{integral(lambda x: 2 * x + 1, 1, 4):.4f}")', expected: '18.0000' },
      { code: 'print(f"{integral(lambda x: x ** 3, 0, 2, 1):.4f}")', expected: '8.0000' },
      { code: 'print(f"{integral(lambda x: x ** 3, 0, 2, n=2):.4f}")', expected: '5.0000' },
      { code: 'print(f"{integral(lambda x: 5, 2, 2):.4f}")', expected: '0.0000' },
      { code: 'print(f"{integral(lambda x: x * x, 3, 0):.4f}")', expected: '-9.0000' },
      { code: 'import math\nprint(f"{integral(math.exp, 0, 1):.4f}")', expected: '1.7183' },
      { code: 'import math\nprint(f"{integral(lambda x: 1 / x, 1, math.e, 10):.4f}")', expected: '1.0021' },
    ],
    solution: `def integral(f, a, b, n=1000):
    h = (b - a) / n
    total = (f(a) + f(b)) / 2
    for i in range(1, n):
        total += f(a + i * h)
    return total * h
`,
    explanation: `### Ý tưởng

Chia đoạn \`[a, b]\` thành \`n\` khúc bằng nhau rộng \`h\`, xấp xỉ diện tích mỗi khúc bằng một hình thang. Cộng lại, hai đầu mút được tính một nửa, các điểm bên trong được tính đủ. Hàm \`f\` được **truyền vào như một đối số**, nên cùng một \`integral\` dùng được cho \`math.sin\`, \`math.exp\` hay bất kỳ \`lambda\` nào.

### Từng bước

1. \`h = (b - a) / n\` là bề rộng mỗi khúc (\`n\` có giá trị mặc định \`1000\`).
2. \`total = (f(a) + f(b)) / 2\` cộng trước nửa giá trị ở hai đầu mút.
3. \`for i in range(1, n):\` duyệt các điểm bên trong \`a + i * h\` (từ \`i = 1\` tới \`n - 1\`) và cộng \`f(...)\` vào \`total\`.
4. \`return total * h\` nhân với bề rộng để ra diện tích. Hàm **trả về** số thực; việc làm tròn 4 chữ số là của phần in.

### Lỗi hay gặp

- Viết \`range(n)\` hoặc \`range(n + 1)\`: cộng lại \`f(a)\` hoặc \`f(b)\` thêm một lần đầy đủ, kết quả lệch.
- Gọi \`f\` khi truyền vào (\`integral(f(x), a, b)\`) thay vì truyền chính hàm \`f\`.
- Tự \`print\` bên trong hàm: test \`f"{integral(...):.4f}"\` nhận \`None\` và báo lỗi định dạng.
- Đặt \`h = (b - a) // n\`: chia nguyên làm \`h\` thành \`0\` với \`[0, 3]\` và \`n = 1000\`.

### Độ phức tạp

- Thời gian: O(n) lần gọi \`f\`.
- Bộ nhớ: O(1), chỉ giữ biến cộng dồn \`total\`.`,
    hint: 'h = (b - a) / n; bắt đầu total = (f(a) + f(b)) / 2, cộng thêm f(a + i * h) với i từ 1 tới n - 1, cuối cùng nhân total với h.',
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
    explanation: `### Ý tưởng

Gọi \`p(total, largest)\` là số cách viết \`total\` thành tổng các phần **không vượt quá** \`largest\`. Mọi cách chia rơi vào đúng một trong hai nhóm: có dùng phần \`largest\` (bỏ một phần đó đi, còn lại \`total - largest\`, vẫn được dùng tiếp \`largest\`), hoặc không dùng nó (chỉ dùng phần tối đa \`largest - 1\`). Đáp án là \`p(n, n)\`.

### Từng bước

1. Hàm lồng \`p(total, largest)\` nằm trong \`count_partitions\`, nên dùng chung dict \`memo\` của lần gọi đó.
2. \`if total == 0: return 1\`: đã chia hết, đây là một cách hợp lệ.
3. \`if total < 0 or largest == 0: return 0\`: lấy quá tay hoặc hết phần để dùng thì không có cách nào.
4. Với khóa \`(total, largest)\` chưa có trong \`memo\`, tính \`p(total - largest, largest) + p(total, largest - 1)\` và lưu lại.
5. \`return p(n, n)\`: phần lớn nhất có thể là chính \`n\`. Với \`n = 0\`, cơ sở \`total == 0\` cho ngay \`1\`.

\`\`\`python
# p(4, 4) = p(0, 4) + p(4, 3) = 1 + 4 = 5
\`\`\`

### Lỗi hay gặp

- Đếm cả thứ tự (coi \`3+1\` và \`1+3\` là hai cách): đó là lý do phải có tham số \`largest\` giảm dần.
- Quên cơ sở \`total < 0 or largest == 0\`: \`p(total - largest, largest)\` đi xuống số âm và đệ quy không dừng.
- Không ghi nhớ: \`count_partitions(60)\` phải duyệt gần một triệu nhánh, rất chậm.

### Độ phức tạp

- Thời gian: O(n²), có khoảng \`n²\` trạng thái \`(total, largest)\`, mỗi trạng thái tính O(1).
- Bộ nhớ: O(n²) cho \`memo\`, ngăn xếp đệ quy sâu tối đa khoảng \`2n\` tầng.`,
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
    explanation: `### Ý tưởng

Muốn chuyển \`n\` đĩa từ \`src\` sang \`dst\`, đĩa lớn nhất phải đi đúng một bước \`src->dst\`, và lúc đó \`n - 1\` đĩa nhỏ phải nằm hết ở cọc phụ. Vậy: chuyển \`n - 1\` đĩa sang \`aux\`, chuyển đĩa lớn nhất, rồi chuyển \`n - 1\` đĩa từ \`aux\` sang \`dst\`. Hai bài toán con cùng dạng, nhỏ hơn một đĩa.

### Từng bước

1. \`if n == 0: return []\`: không có đĩa thì không cần bước nào (trường hợp cơ sở).
2. \`hanoi(n - 1, src, aux, dst)\`: danh sách bước đưa \`n - 1\` đĩa sang cọc phụ, dùng \`dst\` làm cọc trung gian.
3. \`[f"{src}->{dst}"]\`: một bước di chuyển đĩa lớn nhất.
4. \`hanoi(n - 1, aux, dst, src)\`: đưa \`n - 1\` đĩa từ cọc phụ về đích, lần này \`src\` làm cọc trung gian.
5. Nối ba danh sách bằng \`+\` và trả về. Số bước thỏa \`T(n) = 2T(n-1) + 1\`, nên đúng \`2**n - 1\`.

### Lỗi hay gặp

- Hoán đổi sai vai trò các cọc trong hai lời gọi đệ quy: ra dãy bước vi phạm luật hoặc không kết thúc ở \`dst\`.
- \`print\` từng bước thay vì **trả về** danh sách: test \`len(hanoi(...))\` báo lỗi.
- Dùng \`append\` lên kết quả của lời gọi đệ quy rồi trả về kết quả của \`append\` (là \`None\`).

### Độ phức tạp

- Thời gian: O(n·2ⁿ): có \`2ⁿ - 1\` bước, và việc nối list ở mỗi tầng sao chép lại các bước.
- Bộ nhớ: O(2ⁿ) cho danh sách kết quả, ngăn xếp đệ quy sâu \`n\` tầng.`,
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
    explanation: `### Ý tưởng

Xét dãy con tăng dài nhất **kết thúc tại** vị trí \`i\`: phần tử đứng ngay trước \`seq[i]\` phải là một \`seq[j]\` với \`j < i\` và \`seq[j] < seq[i]\`. Vậy \`best(i) = 1 + max(best(j))\` trên các \`j\` hợp lệ (nếu không có \`j\` nào thì \`best(i) = 1\`). Đáp án là giá trị \`best(i)\` lớn nhất. Ghi nhớ trong dict \`memo\` để mỗi \`best(i)\` chỉ tính một lần.

### Từng bước

1. \`memo = {}\` được tạo mới mỗi lần gọi \`lis_length\`; hàm lồng \`best\` dùng chung dict đó.
2. Trong \`best(i)\`: nếu \`i\` chưa có trong \`memo\`, duyệt bộ sinh \`best(j) for j in range(i) if seq[j] < seq[i]\`.
3. \`max(..., default=0)\` trả về \`0\` khi không có \`j\` nào, nên \`memo[i] = 1 + 0 = 1\` (dãy chỉ gồm \`seq[i]\`).
4. Dòng cuối \`max((best(i) for i in range(len(seq))), default=0)\` gọi \`best\` theo \`i\` tăng dần và lấy giá trị lớn nhất; danh sách rỗng cho \`0\`.

### Lỗi hay gặp

- Dùng \`<=\` thay cho \`<\`: \`[3, 3, 3]\` ra \`3\` thay vì \`1\` (đề yêu cầu tăng **nghiêm ngặt**).
- Trả về \`best(len(seq) - 1)\`: đó chỉ là dãy kết thúc ở phần tử cuối, chưa chắc dài nhất.
- Quên \`default=0\`: \`max\` của dãy rỗng gây \`ValueError\` (với phần tử đầu tiên hoặc danh sách rỗng).

### Độ phức tạp

- Thời gian: O(n²), mỗi \`best(i)\` duyệt tối đa \`i\` chỉ số trước nó.
- Bộ nhớ: O(n) cho \`memo\`; vì gọi theo \`i\` tăng dần, các giá trị nhỏ đã có sẵn nên đệ quy chỉ sâu vài tầng.`,
    hint: 'best(i) = 1 + max(best(j)) với mọi j < i mà seq[j] < seq[i]; đáp án là max của best(i) trên mọi i. Gọi best theo thứ tự i tăng dần để độ sâu đệ quy nhỏ.',
  },
  {
    id: 'ch3-permutations',
    chapter: 3,
    title: 'All distinct permutations',
    difficulty: 'hard',
    statement: `Write a **recursive** function \`permutations(s)\` that returns a list of all **distinct** rearrangements of the characters of the string \`s\`, sorted in **alphabetical order**. When \`s\` contains repeated characters, each different arrangement must appear only once.

For the empty string return \`['']\`. Do not use the \`itertools\` module.

Idea: choose the first character, then append every permutation of the remaining characters. Choosing the same character twice as "first" produces duplicates, so skip a character equal to one already chosen at this level.

**Example**

\`\`\`python
print(permutations('abc'))   # ['abc', 'acb', 'bac', 'bca', 'cab', 'cba']
print(permutations('aab'))   # ['aab', 'aba', 'baa']
\`\`\`

**Constraints:** \`0 <= len(s) <= 7\`; \`s\` contains lowercase letters only.`,
    starterCode: `def permutations(s):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: "print(permutations('abc'))", expected: "['abc', 'acb', 'bac', 'bca', 'cab', 'cba']" },
      { code: "print(permutations('aab'))", expected: "['aab', 'aba', 'baa']" },
    ],
    hiddenTests: [
      { code: "print(permutations(''), permutations('z'))", expected: "[''] ['z']" },
      { code: "print(permutations('ba'))", expected: "['ab', 'ba']" },
      { code: "print(permutations('baa'))", expected: "['aab', 'aba', 'baa']" },
      { code: "print(permutations('aaa'))", expected: "['aaa']" },
      { code: "print(len(permutations('abcdefg')))", expected: '5040' },
      { code: "print(len(permutations('aabbcc')))", expected: '90' },
      { code: "p = permutations('mississ')\nprint(len(p), p[0], p[-1])", expected: '105 iimssss ssssmii' },
    ],
    solution: `def permutations(s):
    if len(s) <= 1:
        return [s]
    chars = sorted(s)
    result = []
    for i in range(len(chars)):
        if i > 0 and chars[i] == chars[i - 1]:
            continue  # same first character as before: would repeat
        rest = "".join(chars[:i] + chars[i + 1:])
        for p in permutations(rest):
            result.append(chars[i] + p)
    return result
`,
    explanation: `### Ý tưởng

Mỗi hoán vị gồm một **ký tự đứng đầu** và một hoán vị của các ký tự còn lại, nên bài toán độ dài \`k\` đưa về bài toán độ dài \`k - 1\`. Sắp xếp ký tự trước khi chọn giúp hai việc cùng lúc: kết quả sinh ra đã theo thứ tự chữ cái, và các ký tự giống nhau nằm cạnh nhau nên dễ bỏ qua để tránh trùng.

### Từng bước

1. \`if len(s) <= 1: return [s]\`: chuỗi rỗng hoặc một ký tự chỉ có một hoán vị là chính nó.
2. \`chars = sorted(s)\` cho danh sách ký tự tăng dần, ví dụ \`'baa'\` thành \`['a', 'a', 'b']\`.
3. Vòng \`for i in range(len(chars))\` thử lần lượt từng ký tự làm ký tự đầu. Nếu \`chars[i] == chars[i - 1]\` thì \`continue\`: ký tự đầu này đã được thử, thử lại chỉ sinh hoán vị trùng.
4. \`rest = "".join(chars[:i] + chars[i + 1:])\` là các ký tự còn lại (bỏ vị trí \`i\`).
5. Với mỗi \`p\` trong \`permutations(rest)\` (đã đúng thứ tự, không trùng), thêm \`chars[i] + p\` vào \`result\`. Vì ký tự đầu tăng dần và mỗi nhóm con đã sắp xếp, \`result\` tự động theo thứ tự chữ cái.

### Lỗi hay gặp

- Không bỏ ký tự trùng: \`'aab'\` cho 6 kết quả thay vì 3.
- Khử trùng bằng \`if x not in result\`: đúng nhưng rất chậm với chuỗi dài (mỗi lần kiểm tra duyệt cả danh sách).
- Cơ sở \`if len(s) == 0: return []\`: mọi lời gọi phía trên sẽ nhận danh sách rỗng, kết quả cuối cùng rỗng.
- Duyệt trên \`s\` chưa sắp xếp rồi quên sắp xếp kết quả: sai thứ tự đầu ra.

### Độ phức tạp

- Thời gian: O(k·k!) với \`k = len(s)\`, vì có tối đa \`k!\` hoán vị, mỗi hoán vị dài \`k\` được dựng qua các tầng.
- Bộ nhớ: O(k·k!) cho danh sách kết quả; ngăn xếp đệ quy chỉ sâu \`k\` tầng.`,
    hint: 'Sắp xếp các ký tự, chọn lần lượt từng ký tự làm ký tự đầu (bỏ qua ký tự giống ký tự vừa chọn), rồi ghép nó với mọi hoán vị của phần còn lại.',
  },
  {
    id: 'ch3-n-queens',
    chapter: 3,
    title: 'Counting N-Queens solutions',
    difficulty: 'hard',
    statement: `Place \`n\` queens on an \`n x n\` chessboard so that no two queens attack each other: no two queens share a row, a column, or a diagonal.

Write a function \`count_queens(n)\` that **returns** the number of different valid placements.

Suggested approach (backtracking): put exactly one queen in each row, from row 0 downward. A recursive helper \`place(row)\` tries every column of \`row\` that is still safe, marks it as used, counts the solutions for the next rows, then removes the mark before trying the next column. When \`row == n\` a full placement has been found.

**Example**

\`\`\`python
print(count_queens(4))   # 2
print(count_queens(1))   # 1
\`\`\`

**Constraints:** \`1 <= n <= 9\`.`,
    starterCode: `def count_queens(n):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'print(count_queens(4))', expected: '2' },
      { code: 'print(count_queens(1))', expected: '1' },
    ],
    hiddenTests: [
      { code: 'print(count_queens(2), count_queens(3))', expected: '0 0' },
      { code: 'print(count_queens(5))', expected: '10' },
      { code: 'print(count_queens(6))', expected: '4' },
      { code: 'print(count_queens(8))', expected: '92' },
      { code: 'print(count_queens(9))', expected: '352' },
      { code: 'print([count_queens(i) for i in range(1, 8)])', expected: '[1, 0, 0, 2, 10, 4, 40]' },
    ],
    solution: `def count_queens(n):
    col_used = [False] * n
    diag_used = [False] * (2 * n)   # cells with the same row + col
    anti_used = [False] * (2 * n)   # cells with the same row - col

    def place(row):
        if row == n:
            return 1
        count = 0
        for col in range(n):
            d = row + col
            a = row - col + n
            if not col_used[col] and not diag_used[d] and not anti_used[a]:
                col_used[col] = diag_used[d] = anti_used[a] = True
                count += place(row + 1)
                col_used[col] = diag_used[d] = anti_used[a] = False
        return count

    return place(0)
`,
    explanation: `### Ý tưởng

Mỗi hàng có đúng một quân hậu, nên ta đặt lần lượt từng hàng (quay lui, *backtracking*). Hai quân cùng đường chéo khi có cùng \`row + col\` (chéo xuôi) hoặc cùng \`row - col\` (chéo ngược). Ba danh sách đánh dấu cho biết cột/đường chéo nào đã có hậu, nên kiểm tra một ô chỉ mất O(1).

### Từng bước

1. \`col_used\`, \`diag_used\`, \`anti_used\` là các list \`False\`. \`row - col\` có thể âm nên cộng thêm \`n\` để thành chỉ số hợp lệ (\`a = row - col + n\`).
2. Hàm lồng \`place(row)\` trả về số cách đặt tiếp từ hàng \`row\`. Cơ sở: \`if row == n: return 1\`, đã đặt đủ \`n\` quân.
3. Với mỗi \`col\` an toàn, đánh dấu cả ba danh sách là \`True\`, cộng \`place(row + 1)\` vào \`count\`, rồi **gỡ đánh dấu** (\`False\`) để thử cột tiếp theo.
4. \`place\` sửa phần tử của các list bên ngoài, không gán lại tên, nên không cần \`global\` hay \`nonlocal\` (list là đối tượng thay đổi được).
5. \`return place(0)\` bắt đầu từ hàng đầu tiên.

\`\`\`python
# hai ô (1, 2) và (3, 0): 1 + 2 == 3 + 0 -> cùng đường chéo
\`\`\`

### Lỗi hay gặp

- Quên gỡ đánh dấu sau lời gọi đệ quy: các nhánh sau thấy cột/chéo "đã bị chiếm" và đếm thiếu.
- Chỉ kiểm tra cột mà bỏ qua đường chéo: \`count_queens(4)\` ra \`24\` (mọi hoán vị) thay vì \`2\`.
- Dùng \`row - col\` làm chỉ số trực tiếp: chỉ số âm trong Python lấy phần tử từ cuối list, gây đánh dấu nhầm.
- Đặt \`count\` là biến toàn cục rồi quên đặt lại: gọi \`count_queens\` nhiều lần cộng dồn sai.

### Độ phức tạp

- Thời gian: O(n!) trong trường hợp xấu (mỗi hàng ít lựa chọn hơn hàng trước); nhờ cắt nhánh sớm, \`n = 9\` chỉ duyệt vài nghìn trạng thái.
- Bộ nhớ: O(n) cho ba danh sách đánh dấu và ngăn xếp đệ quy sâu \`n\` tầng.`,
    hint: 'Đặt mỗi hàng một quân hậu. Hai ô cùng đường chéo khi cùng row + col hoặc cùng row - col; giữ ba list đánh dấu và nhớ gỡ đánh dấu sau khi gọi đệ quy.',
  },
]
