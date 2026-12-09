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
    explanation: `### Ý tưởng
Chỉ cần áp dụng đúng công thức \`F = C * 9 / 5 + 32\` và **trả về** kết quả. Không có rẽ nhánh hay vòng lặp; điểm mấu chốt là kiểu dữ liệu của kết quả.

### Từng bước
1. \`def c_to_f(c):\` nhận nhiệt độ C (int hoặc float).
2. \`return c * 9 / 5 + 32\`: Python tính từ trái sang phải \`c * 9\`, rồi \`/ 5\` (phép chia thật nên luôn ra \`float\`), cuối cùng cộng 32.
3. Vì có phép \`/\`, \`c_to_f(100)\` trả về \`212.0\` chứ không phải \`212\`.

### Lỗi hay gặp
- Dùng \`//\` thay cho \`/\`: \`37 * 9 // 5 + 32\` cho \`98\` thay vì \`98.6\`, và kết quả là \`int\`.
- Viết \`9 / 5 * c\` vẫn đúng về toán, nhưng có thể sinh sai số dấu phẩy động khác (ví dụ \`98.60000000000001\`); hãy giữ thứ tự \`c * 9 / 5\`.
- Dùng \`print\` trong hàm thay vì \`return\`: bài kiểm tra gọi \`print(c_to_f(...))\` sẽ in thêm \`None\`.

### Độ phức tạp
- Thời gian: O(1) — chỉ vài phép tính số học.
- Bộ nhớ: O(1) — không lưu thêm dữ liệu.`,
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
    explanation: `### Ý tưởng
Đọc ba số nguyên, cộng lại để được tổng, rồi chia tổng cho 3 để được trung bình. Trung bình phải in với đúng 2 chữ số thập phân nên dùng định dạng \`:.2f\`.

### Từng bước
1. \`a = int(input())\`, \`b = int(input())\`, \`c = int(input())\`: mỗi dòng một số, phải ép kiểu vì \`input()\` trả về chuỗi.
2. \`s = a + b + c\` rồi \`print(s)\`: tổng là số nguyên nên in ra dạng \`7\`.
3. \`print(f"{s / 3:.2f}")\`: \`s / 3\` là phép chia thật; \`:.2f\` làm tròn và luôn in đủ 2 chữ số (\`20.00\`, \`2.33\`).

### Lỗi hay gặp
- Quên \`int(...)\`: \`a + b + c\` sẽ nối chuỗi thành \`"124"\`.
- Dùng \`round(s / 3, 2)\`: \`round(20.0, 2)\` in ra \`20.0\` chứ không phải \`20.00\`.
- Dùng \`s // 3\`: mất phần thập phân, và với số âm còn làm tròn xuống (\`-7 // 3 == -3\`).

### Độ phức tạp
- Thời gian: O(1) — đọc ba số và làm vài phép tính.
- Bộ nhớ: O(1) — chỉ vài biến.`,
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
    explanation: `### Ý tưởng
Dùng một chuỗi \`if / elif / else\`. Vì Python chỉ chạy **nhánh đúng đầu tiên**, ta loại trường hợp không hợp lệ trước rồi xét các ngưỡng từ cao xuống thấp; khi đó mỗi nhánh chỉ cần một phép so sánh \`>=\`.

### Từng bước
1. \`if score < 0 or score > 100: return 'Invalid'\`: chặn điểm ngoài đoạn [0, 100] trước tiên.
2. \`elif score >= 90: return 'A'\`: đến đây chắc chắn \`score <= 100\`.
3. \`elif score >= 80\`, \`>= 70\`, \`>= 60\` lần lượt cho \`'B'\`, \`'C'\`, \`'D'\`: nhánh \`>= 80\` chỉ được xét khi \`score < 90\`, nên không cần viết \`80 <= score < 90\`.
4. \`else: return 'F'\`: mọi điểm còn lại (từ 0 đến dưới 60).

### Lỗi hay gặp
- Sắp ngưỡng từ thấp lên cao (\`if score >= 60\` đặt trước): 95 sẽ bị xếp \`'D'\`.
- Dùng \`>\` thay cho \`>=\`: điểm đúng biên như 90 hay 60 bị xếp sai hạng.
- Kiểm tra \`'Invalid'\` sau cùng: 101 đã lọt vào nhánh \`>= 90\` và trả về \`'A'\`.

### Độ phức tạp
- Thời gian: O(1) — tối đa 5 phép so sánh.
- Bộ nhớ: O(1).`,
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
    explanation: `### Ý tưởng
Đây là mẫu **tích luỹ**: duyệt mọi số từ 1 đến \`n - 1\`, số nào chia hết cho 3 *hoặc* cho 5 thì cộng vào tổng. Dùng \`or\` nên số chia hết cho cả hai (như 15) chỉ được cộng một lần.

### Từng bước
1. \`total = 0\`: khởi tạo biến tích luỹ.
2. \`for i in range(1, n):\` duyệt 1, 2, ..., \`n - 1\` (không gồm \`n\` vì đề yêu cầu "nhỏ hơn n"). Khi \`n <= 1\`, \`range\` rỗng nên vòng lặp không chạy và hàm trả về 0 — không cần \`if\` riêng.
3. \`if i % 3 == 0 or i % 5 == 0: total += i\`.
4. \`return total\`.

### Lỗi hay gặp
- Viết \`range(1, n + 1)\`: cộng thừa chính \`n\` khi \`n\` là bội của 3 hoặc 5.
- Cộng riêng bội của 3 rồi bội của 5: số như 15, 30 bị cộng hai lần.
- Đặt \`return total\` thụt lề vào trong vòng \`for\`: hàm trả về ngay sau lần lặp đầu tiên.

### Độ phức tạp
- Thời gian: O(n) — mỗi số dưới \`n\` được kiểm tra một lần.
- Bộ nhớ: O(1) — chỉ có \`total\` và \`i\`.`,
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
    explanation: `### Ý tưởng
Duyệt \`i\` từ 1 đến \`n\` và với mỗi \`i\` chọn đúng **một** thứ để in bằng chuỗi \`if / elif / else\`. Trường hợp đặc biệt nhất (chia hết cho cả 3 và 5, tức chia hết cho 15) phải được xét **đầu tiên**.

### Từng bước
1. \`n = int(input())\`.
2. \`for i in range(1, n + 1):\` — dùng \`n + 1\` để gồm cả \`n\`.
3. \`if i % 15 == 0: print('FizzBuzz')\`.
4. \`elif i % 3 == 0: print('Fizz')\`, \`elif i % 5 == 0: print('Buzz')\`.
5. \`else: print(i)\` — in chính số đó.

### Lỗi hay gặp
- Đặt \`i % 3 == 0\` trước \`i % 15 == 0\`: số 15 in ra \`Fizz\` và không bao giờ đến nhánh \`FizzBuzz\`.
- Dùng nhiều \`if\` độc lập thay vì \`elif\`: số 15 bị in nhiều dòng.
- \`range(n)\` hoặc \`range(1, n)\`: bắt đầu từ 0 hoặc thiếu số \`n\`.

### Độ phức tạp
- Thời gian: O(n) — mỗi số được xử lý một lần.
- Bộ nhớ: O(1) — in trực tiếp, không lưu danh sách.`,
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
    explanation: `### Ý tưởng
Không biết trước cần bao nhiêu bước nên dùng vòng \`while\` với điều kiện dừng \`n == 1\`. Mỗi lần lặp biến đổi \`n\` theo quy tắc chẵn/lẻ và tăng bộ đếm.

### Từng bước
1. \`steps = 0\`.
2. \`while n != 1:\` — nếu \`n\` ban đầu là 1 thì vòng lặp không chạy, trả về 0.
3. \`if n % 2 == 0: n //= 2\` (chia nguyên để \`n\` vẫn là \`int\`), \`else: n = 3 * n + 1\`.
4. \`steps += 1\` nằm **ngoài** \`if/else\` nhưng trong \`while\`, nên mỗi lần thay thế đều được đếm.
5. \`return steps\`.

### Lỗi hay gặp
- Dùng \`n = n / 2\`: \`n\` thành \`float\` (\`3.0\`, \`10.0\`...), dễ gây sai lệch với số lớn.
- Đặt \`steps += 1\` bên trong một nhánh: chỉ đếm bước chẵn hoặc bước lẻ.
- Dùng hai \`if\` riêng (\`if chẵn\` rồi \`if lẻ\`): sau khi chia đôi, \`n\` mới có thể lẻ và bị biến đổi thêm lần nữa trong cùng một vòng.

### Độ phức tạp
- Thời gian: O(số bước) — không có công thức đóng, nhưng với \`n <= 100000\` chỉ vài trăm bước.
- Bộ nhớ: O(1).`,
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
    explanation: `### Ý tưởng
\`n\` là hợp số khi có ước \`d\` với \`2 <= d\` và \`d * d <= n\` (nếu \`n = d * e\` thì một trong hai thừa số không vượt quá căn bậc hai của \`n\`). Vì vậy chỉ cần thử các \`d\` trong khi \`d * d <= n\`; gặp ước là kết luận ngay.

### Từng bước
1. \`if n < 2: return False\` — loại 1, 0 và số âm.
2. \`d = 2\`, rồi \`while d * d <= n:\` — so sánh bằng số nguyên, tránh dùng \`sqrt\` và số thực.
3. \`if n % d == 0: return False\` — thoát hàm ngay khi tìm thấy ước.
4. \`d += 1\` để thử ước kế tiếp.
5. Ra khỏi vòng lặp mà chưa tìm thấy ước nào thì \`return True\`.

### Lỗi hay gặp
- Quên xử lý \`n < 2\`: 1 và 0 bị coi là số nguyên tố vì vòng lặp không chạy.
- Viết \`return True\` trong \`else\` của \`if n % d == 0\` bên trong vòng lặp: 9 bị báo là nguyên tố vì \`9 % 2 != 0\`.
- Dùng \`d * d < n\`: bỏ sót các số chính phương như 25 hay 49.
- Thử mọi \`d\` đến \`n - 1\`: vẫn đúng nhưng chậm với \`n\` cỡ một triệu.

### Độ phức tạp
- Thời gian: O(√n) — vòng lặp chạy tối đa khoảng √n lần.
- Bộ nhớ: O(1).`,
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
    explanation: `### Ý tưởng
\`n % 10\` cho chữ số cuối, \`n // 10\` bỏ chữ số cuối. Lặp lại: "bóc" chữ số cuối của \`n\` và "dán" nó vào bên phải \`result\` bằng \`result * 10 + chữ số\`. Khi \`n\` về 0 thì \`result\` chính là số đảo ngược.

### Từng bước
1. \`result = 0\`.
2. \`while n > 0:\` — với \`n = 0\` vòng lặp không chạy và hàm trả về 0, đúng yêu cầu.
3. \`result = result * 10 + n % 10\`: ví dụ \`n = 1234\`, \`result\` lần lượt là 4, 43, 432, 4321.
4. \`n //= 10\`: bỏ chữ số vừa dùng (1234 → 123 → 12 → 1 → 0).
5. \`return result\`. Với 1200, hai lần đầu \`result\` vẫn là 0 nên số 0 ở cuối tự biến mất, kết quả 21.

### Lỗi hay gặp
- Dùng \`n /= 10\`: \`n\` thành số thực (123.4, 12.34...), \`n % 10\` không còn là một chữ số và vòng lặp chạy hàng trăm lần trước khi \`n\` mới về 0, kết quả sai hoàn toàn.
- Quên nhân \`result * 10\`: kết quả chỉ là tổng các chữ số.
- Dùng \`while n >= 0\`: vòng lặp vô hạn vì \`0 // 10\` vẫn là 0.

### Độ phức tạp
- Thời gian: O(d) — d là số chữ số của \`n\` (khoảng log10 n).
- Bộ nhớ: O(1).`,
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
    explanation: `### Ý tưởng
Không biết trước có bao nhiêu số nên đọc bằng \`while True\` và \`break\` khi gặp lính canh \`0\`. Trong lúc đọc, cập nhật đồng thời bốn đại lượng: số lượng, tổng, nhỏ nhất, lớn nhất. Min/max khởi tạo bằng \`None\` để số đầu tiên luôn được nhận.

### Từng bước
1. \`count = 0\`, \`total = 0\`, \`smallest = None\`, \`largest = None\`.
2. \`while True:\` đọc \`x = int(input())\`; \`if x == 0: break\` — số 0 không được đếm, các dòng sau nó không bao giờ được đọc.
3. \`count += 1\`, \`total += x\`.
4. \`if smallest is None or x < smallest: smallest = x\` (tương tự cho \`largest\`). Nhờ \`or\` đánh giá tắt, lần đầu \`x < None\` không bao giờ được tính.
5. Sau vòng lặp: \`if count == 0\` in \`No numbers\`; ngược lại in bốn dòng, trung bình dùng \`f"Average: {total / count:.2f}"\`.

### Lỗi hay gặp
- Khởi tạo \`smallest = 0\`, \`largest = 0\`: dữ liệu toàn số âm cho \`Max: 0\` (sai), toàn số dương cho \`Min: 0\`.
- Đếm/cộng \`x\` **trước** khi kiểm tra \`x == 0\`: số lượng bị dư 1, trung bình sai.
- Không xử lý trường hợp không có dữ liệu: \`total / count\` gây \`ZeroDivisionError\`.
- In \`round(total / count, 2)\`: ra \`7.0\` thay vì \`7.00\`.

### Độ phức tạp
- Thời gian: O(k) — k là số lượng số trước lính canh, mỗi số xử lý một lần.
- Bộ nhớ: O(1) — không cần lưu danh sách các số.`,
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
    explanation: `### Ý tưởng
Chỉ cần nhớ **hàng hiện tại**. Từ hàng hiện tại tạo hàng kế tiếp: mở đầu bằng 1, phần giữa là tổng từng cặp phần tử liền kề, kết thúc bằng 1. Lặp \`n\` lần, mỗi lần in hàng hiện tại rồi thay bằng hàng mới.

### Từng bước
1. \`row = [1]\` là hàng đầu tiên.
2. \`for _ in range(n):\` — lặp đúng \`n\` lần, biến đếm không dùng nên đặt tên \`_\`.
3. \`print(' '.join(str(x) for x in row))\`: đổi từng số sang chuỗi rồi nối bằng một dấu cách, không có dấu cách thừa ở hai đầu.
4. \`nxt = [1]\`, rồi \`for i in range(len(row) - 1): nxt.append(row[i] + row[i + 1])\` — có \`len(row) - 1\` cặp liền kề.
5. \`nxt.append(1)\` và \`row = nxt\` để chuẩn bị cho lần lặp sau.

### Lỗi hay gặp
- Duyệt \`range(len(row))\`: \`row[i + 1]\` vượt chỉ số ở phần tử cuối, gây \`IndexError\`.
- Sửa trực tiếp \`row\` trong lúc đang đọc nó: các giá trị đã cập nhật bị dùng lại, cho kết quả sai.
- In bằng \`print(row)\`: ra \`[1, 2, 1]\` thay vì \`1 2 1\`.

### Độ phức tạp
- Thời gian: O(n²) — hàng thứ i có i phần tử, tổng cộng khoảng n²/2 phép cộng.
- Bộ nhớ: O(n) — chỉ giữ hai hàng cùng lúc.`,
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
    explanation: `### Ý tưởng
Duyệt danh sách một lần, luôn biết **đoạn tăng đang xét** (độ dài + vị trí bắt đầu) và **đoạn tốt nhất** đã gặp. Nếu phần tử hiện tại lớn hơn phần tử trước thì đoạn hiện tại dài thêm; nếu không, một đoạn mới bắt đầu tại chính vị trí đó.

### Từng bước
1. \`if not nums: return (0, -1)\` — xử lý danh sách rỗng trước.
2. \`best_len, best_start = 1, 0\` và \`cur_len, cur_start = 1, 0\`: phần tử đầu tiên tự nó là một đoạn dài 1.
3. \`for i in range(1, len(nums)):\` so sánh \`nums[i] > nums[i - 1]\` (lớn hơn **hẳn**).
4. Đúng thì \`cur_len += 1\`; sai thì \`cur_len, cur_start = 1, i\`.
5. \`if cur_len > best_len:\` cập nhật đoạn tốt nhất. Dùng \`>\` (không phải \`>=\`) nên khi hoà, đoạn xuất hiện trước được giữ lại.
6. \`return (best_len, best_start)\`.

### Lỗi hay gặp
- Dùng \`>=\` khi so sánh phần tử: \`[2, 2, 2]\` bị coi là đoạn tăng dài 3.
- Dùng \`>=\` khi cập nhật đoạn tốt nhất: trả về đoạn hoà **cuối cùng** thay vì đầu tiên.
- Chỉ cập nhật đoạn tốt nhất khi đoạn bị ngắt: đoạn tăng nằm ở cuối danh sách (như \`[1, 2, 3, 4]\`) không bao giờ được ghi nhận.

### Độ phức tạp
- Thời gian: O(n) — duyệt danh sách đúng một lần.
- Bộ nhớ: O(1) — chỉ bốn biến trạng thái.`,
    hint: 'Duyệt một lần, giữ độ dài và vị trí bắt đầu của đoạn hiện tại; chỉ cập nhật đoạn tốt nhất khi dài hơn hẳn (để ưu tiên đoạn đầu tiên).',
  },
  {
    id: 'ch2-leap-year',
    chapter: 2,
    title: 'Leap year',
    difficulty: 'easy',
    statement: `In the Gregorian calendar a year is a **leap year** if it is divisible by 4, **except** years divisible by 100, which are leap years only if they are also divisible by 400.

Write a function \`is_leap(year)\` that returns \`True\` if \`year\` is a leap year and \`False\` otherwise.

**Example**

\`\`\`python
print(is_leap(2024))   # True
print(is_leap(1900))   # False  (divisible by 100 but not by 400)
print(is_leap(2000))   # True   (divisible by 400)
\`\`\`

Constraint: \`1 <= year <= 10000\`.`,
    starterCode: `def is_leap(year):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'print(is_leap(2024))', expected: 'True' },
      { code: 'print(is_leap(1900))', expected: 'False' },
    ],
    hiddenTests: [
      { code: 'print(is_leap(2000))', expected: 'True' },
      { code: 'print(is_leap(2023))', expected: 'False' },
      { code: 'print(is_leap(2100))', expected: 'False' },
      { code: 'print(is_leap(2400))', expected: 'True' },
      { code: 'print(is_leap(4))', expected: 'True' },
      { code: 'print(is_leap(1))', expected: 'False' },
      { code: 'print(is_leap(1996))', expected: 'True' },
    ],
    solution: `def is_leap(year):
    if year % 400 == 0:
        return True
    elif year % 100 == 0:
        return False
    elif year % 4 == 0:
        return True
    else:
        return False
`,
    explanation: `### Ý tưởng
Quy tắc có ba tầng ngoại lệ lồng nhau, nên xét từ điều kiện **hẹp nhất** đến rộng nhất: chia hết cho 400 → nhuận; nếu không mà chia hết cho 100 → không nhuận; nếu không mà chia hết cho 4 → nhuận; còn lại → không nhuận.

### Từng bước
1. \`if year % 400 == 0: return True\` — 2000, 2400 được nhận ngay.
2. \`elif year % 100 == 0: return False\` — đến đây năm không chia hết cho 400, nên 1900, 2100 bị loại.
3. \`elif year % 4 == 0: return True\` — các năm bình thường như 2024, 1996.
4. \`else: return False\` — mọi năm còn lại.

Cách viết tương đương bằng một biểu thức logic:

\`\`\`python
return year % 4 == 0 and (year % 100 != 0 or year % 400 == 0)
\`\`\`

### Lỗi hay gặp
- Chỉ kiểm tra \`year % 4 == 0\`: 1900 và 2100 bị coi là năm nhuận.
- Xét \`% 4\` hoặc \`% 100\` trước \`% 400\`: năm 2000 rơi vào nhánh "chia hết cho 100" và trả về \`False\`.
- Trả về chuỗi \`'True'\` thay vì giá trị \`bool\` \`True\`: in ra giống nhau nhưng dùng trong \`if\` sẽ sai (\`'False'\` là chuỗi khác rỗng nên luôn đúng).

### Độ phức tạp
- Thời gian: O(1) — tối đa ba phép chia lấy dư.
- Bộ nhớ: O(1).`,
    hint: 'Test the most specific rule first: divisible by 400, then by 100, then by 4.',
  },
  {
    id: 'ch2-triangle-type',
    chapter: 2,
    title: 'Classify a triangle',
    difficulty: 'easy',
    statement: `Read three integers \`a\`, \`b\`, \`c\` (one per line) — the side lengths of a would-be triangle. Print exactly one line:

- \`Not a triangle\` if any side is \`<= 0\`, or if some side is greater than or equal to the sum of the other two;
- otherwise \`Equilateral\` if all three sides are equal,
- \`Isosceles\` if exactly two sides are equal,
- \`Scalene\` if all sides are different.

**Example**

Input:

\`\`\`
5
5
8
\`\`\`

Output:

\`\`\`
Isosceles
\`\`\`

Constraint: \`-1000 <= a, b, c <= 1000\`.`,
    starterCode: `# YOUR CODE HERE
`,
    sampleTests: [
      { stdin: '5\n5\n8\n', code: '', expected: 'Isosceles' },
      { stdin: '3\n4\n5\n', code: '', expected: 'Scalene' },
    ],
    hiddenTests: [
      { stdin: '2\n2\n2\n', code: '', expected: 'Equilateral' },
      { stdin: '1\n2\n3\n', code: '', expected: 'Not a triangle' },
      { stdin: '8\n5\n5\n', code: '', expected: 'Isosceles' },
      { stdin: '5\n8\n5\n', code: '', expected: 'Isosceles' },
      { stdin: '0\n1\n1\n', code: '', expected: 'Not a triangle' },
      { stdin: '-3\n4\n5\n', code: '', expected: 'Not a triangle' },
      { stdin: '10\n1\n1\n', code: '', expected: 'Not a triangle' },
      { stdin: '0\n0\n0\n', code: '', expected: 'Not a triangle' },
    ],
    solution: `a = int(input())
b = int(input())
c = int(input())
if a <= 0 or b <= 0 or c <= 0 or a + b <= c or a + c <= b or b + c <= a:
    print('Not a triangle')
elif a == b == c:
    print('Equilateral')
elif a == b or b == c or a == c:
    print('Isosceles')
else:
    print('Scalene')
`,
    explanation: `### Ý tưởng
Trước hết kiểm tra ba số có tạo thành tam giác không (cạnh dương và **bất đẳng thức tam giác** cho cả ba cạnh). Chỉ khi hợp lệ mới phân loại theo số cạnh bằng nhau, từ trường hợp đặc biệt nhất (ba cạnh bằng nhau) xuống.

### Từng bước
1. Đọc \`a\`, \`b\`, \`c\` bằng \`int(input())\`.
2. \`if a <= 0 or ... or b + c <= a:\` — chỉ cần **một** điều kiện sai là không phải tam giác, nên nối bằng \`or\`. Dùng \`<=\` để loại cả trường hợp "suy biến" như 1, 2, 3 (ba điểm thẳng hàng).
3. \`elif a == b == c:\` — so sánh dây chuyền, tương đương \`a == b and b == c\`.
4. \`elif a == b or b == c or a == c:\` — đến đây không thể cả ba bằng nhau, nên chỉ còn đúng hai cạnh bằng nhau.
5. \`else: print('Scalene')\`.

### Lỗi hay gặp
- Chỉ kiểm tra \`a + b > c\`: bỏ sót bộ 10, 1, 1 khi cạnh dài nhất không nằm ở vị trí \`c\`.
- Dùng \`<\` thay cho \`<=\`: bộ 1, 2, 3 bị coi là tam giác.
- Kiểm tra \`Isosceles\` trước \`Equilateral\`: 2, 2, 2 in ra \`Isosceles\`.
- Quên so sánh \`a == c\`: bộ 5, 8, 5 bị xếp \`Scalene\`.

### Độ phức tạp
- Thời gian: O(1) — số phép so sánh cố định.
- Bộ nhớ: O(1).`,
    hint: 'Check validity first (all sides positive and each pair sums to more than the third side), then test the equilateral case before the isosceles one.',
  },
  {
    id: 'ch2-multiplication-table',
    chapter: 2,
    title: 'Multiplication table',
    difficulty: 'easy',
    statement: `Read an integer \`n\` from standard input and print its multiplication table from 1 to 10, one line per factor, in the form \`n x i = product\` (single spaces around \`x\` and \`=\`).

**Example**

Input:

\`\`\`
3
\`\`\`

Output:

\`\`\`
3 x 1 = 3
3 x 2 = 6
3 x 3 = 9
3 x 4 = 12
3 x 5 = 15
3 x 6 = 18
3 x 7 = 21
3 x 8 = 24
3 x 9 = 27
3 x 10 = 30
\`\`\`

Constraint: \`-1000 <= n <= 1000\`.`,
    starterCode: `# YOUR CODE HERE
`,
    sampleTests: [
      { stdin: '3\n', code: '', expected: '3 x 1 = 3\n3 x 2 = 6\n3 x 3 = 9\n3 x 4 = 12\n3 x 5 = 15\n3 x 6 = 18\n3 x 7 = 21\n3 x 8 = 24\n3 x 9 = 27\n3 x 10 = 30' },
      { stdin: '7\n', code: '', expected: '7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35\n7 x 6 = 42\n7 x 7 = 49\n7 x 8 = 56\n7 x 9 = 63\n7 x 10 = 70' },
    ],
    hiddenTests: [
      { stdin: '1\n', code: '', expected: '1 x 1 = 1\n1 x 2 = 2\n1 x 3 = 3\n1 x 4 = 4\n1 x 5 = 5\n1 x 6 = 6\n1 x 7 = 7\n1 x 8 = 8\n1 x 9 = 9\n1 x 10 = 10' },
      { stdin: '0\n', code: '', expected: '0 x 1 = 0\n0 x 2 = 0\n0 x 3 = 0\n0 x 4 = 0\n0 x 5 = 0\n0 x 6 = 0\n0 x 7 = 0\n0 x 8 = 0\n0 x 9 = 0\n0 x 10 = 0' },
      { stdin: '-4\n', code: '', expected: '-4 x 1 = -4\n-4 x 2 = -8\n-4 x 3 = -12\n-4 x 4 = -16\n-4 x 5 = -20\n-4 x 6 = -24\n-4 x 7 = -28\n-4 x 8 = -32\n-4 x 9 = -36\n-4 x 10 = -40' },
      { stdin: '12\n', code: '', expected: '12 x 1 = 12\n12 x 2 = 24\n12 x 3 = 36\n12 x 4 = 48\n12 x 5 = 60\n12 x 6 = 72\n12 x 7 = 84\n12 x 8 = 96\n12 x 9 = 108\n12 x 10 = 120' },
      { stdin: '1000\n', code: '', expected: '1000 x 1 = 1000\n1000 x 2 = 2000\n1000 x 3 = 3000\n1000 x 4 = 4000\n1000 x 5 = 5000\n1000 x 6 = 6000\n1000 x 7 = 7000\n1000 x 8 = 8000\n1000 x 9 = 9000\n1000 x 10 = 10000' },
    ],
    solution: `n = int(input())
for i in range(1, 11):
    print(n, 'x', i, '=', n * i)
`,
    explanation: `### Ý tưởng
Một vòng \`for\` chạy \`i\` từ 1 đến 10, mỗi lần in một dòng gồm \`n\`, \`i\` và tích \`n * i\`. Hàm \`print\` với nhiều đối số tự chèn **một dấu cách** giữa chúng, đúng định dạng đề yêu cầu.

### Từng bước
1. \`n = int(input())\`.
2. \`for i in range(1, 11):\` — \`range\` không gồm giá trị cuối, nên phải viết 11 để có cả 10.
3. \`print(n, 'x', i, '=', n * i)\` — in ra ví dụ \`3 x 4 = 12\`.

Cách viết tương đương bằng f-string:

\`\`\`python
print(f"{n} x {i} = {n * i}")
\`\`\`

### Lỗi hay gặp
- \`range(10)\` hoặc \`range(1, 10)\`: bắt đầu từ 0 hoặc thiếu dòng \`x 10\`.
- Nối chuỗi bằng \`+\` mà quên \`str()\`: \`n + ' x '\` gây \`TypeError\`.
- Dùng \`print(n, 'x', i, '=', n * i, sep='')\` hoặc ghép chuỗi tay: thiếu/thừa dấu cách nên sai định dạng.

### Độ phức tạp
- Thời gian: O(1) — luôn đúng 10 lần lặp.
- Bộ nhớ: O(1).`,
    hint: 'Loop i over range(1, 11); print() with several arguments puts one space between them.',
  },
  {
    id: 'ch2-gcd-lcm',
    chapter: 2,
    title: 'GCD and LCM (Euclid)',
    difficulty: 'medium',
    statement: `Read two positive integers \`a\` and \`b\` (one per line). Print their greatest common divisor and least common multiple in the format:

\`\`\`
GCD: <gcd>
LCM: <lcm>
\`\`\`

Compute the GCD with a loop using **Euclid's algorithm**: while \`b\` is not 0, replace \`(a, b)\` by \`(b, a % b)\`; when \`b\` becomes 0, \`a\` is the GCD. Then \`LCM = a * b // GCD\` (using the original \`a\` and \`b\`). Do not use \`math.gcd\`.

**Example**

Input:

\`\`\`
12
18
\`\`\`

Output:

\`\`\`
GCD: 6
LCM: 36
\`\`\`

Constraint: \`1 <= a, b <= 10**9\`.`,
    starterCode: `# YOUR CODE HERE
`,
    sampleTests: [
      { stdin: '12\n18\n', code: '', expected: 'GCD: 6\nLCM: 36' },
      { stdin: '7\n13\n', code: '', expected: 'GCD: 1\nLCM: 91' },
    ],
    hiddenTests: [
      { stdin: '1\n1\n', code: '', expected: 'GCD: 1\nLCM: 1' },
      { stdin: '100\n75\n', code: '', expected: 'GCD: 25\nLCM: 300' },
      { stdin: '17\n17\n', code: '', expected: 'GCD: 17\nLCM: 17' },
      { stdin: '21\n6\n', code: '', expected: 'GCD: 3\nLCM: 42' },
      { stdin: '1\n999\n', code: '', expected: 'GCD: 1\nLCM: 999' },
      { stdin: '1000000000\n999999999\n', code: '', expected: 'GCD: 1\nLCM: 999999999000000000' },
    ],
    solution: `a = int(input())
b = int(input())
x, y = a, b
while y != 0:
    x, y = y, x % y
gcd = x
lcm = a * b // gcd
print('GCD:', gcd)
print('LCM:', lcm)
`,
    explanation: `### Ý tưởng
Thuật toán Euclid dựa trên tính chất \`gcd(x, y) = gcd(y, x % y)\`. Mỗi lần thay cặp \`(x, y)\` bằng \`(y, x % y)\` thì \`y\` giảm rất nhanh; khi \`y == 0\` thì \`x\` là ước chung lớn nhất. Sau đó dùng \`a * b = gcd * lcm\` để tính bội chung nhỏ nhất.

### Từng bước
1. Đọc \`a\`, \`b\`; sao chép sang \`x, y = a, b\` để **giữ nguyên** \`a\`, \`b\` cho bước tính LCM.
2. \`while y != 0: x, y = y, x % y\` — phép gán đồng thời: vế phải được tính xong (dùng \`x\`, \`y\` cũ) rồi mới gán. Ví dụ 12, 18 → (18, 12) → (12, 6) → (6, 0).
3. \`gcd = x\`.
4. \`lcm = a * b // gcd\` — dùng \`//\` để kết quả là số nguyên chính xác (số nguyên Python không giới hạn độ lớn).
5. In hai dòng bằng \`print('GCD:', gcd)\` và \`print('LCM:', lcm)\`.

### Lỗi hay gặp
- Viết hai lệnh rời \`x = y\` rồi \`y = x % y\`: lúc tính \`x % y\` thì \`x\` đã bị ghi đè bằng \`y\`, nên \`y\` luôn thành 0 sau một bước và kết quả chỉ là \`b\`.
- Chạy Euclid trực tiếp trên \`a\`, \`b\`: sau vòng lặp \`b == 0\` nên \`a * b // gcd\` ra 0.
- Dùng \`/\` thay cho \`//\`: LCM thành số thực (\`36.0\`), và với số lớn như \`999999999000000000\` còn bị sai số làm tròn.

### Độ phức tạp
- Thời gian: O(log(min(a, b))) — sau mỗi hai bước Euclid, số nhỏ hơn giảm ít nhất một nửa.
- Bộ nhớ: O(1).`,
    hint: 'Use the simultaneous assignment x, y = y, x % y inside a while loop, and keep copies of the original a and b for the LCM.',
  },
  {
    id: 'ch2-perfect-classify',
    chapter: 2,
    title: 'Perfect, abundant or deficient',
    difficulty: 'medium',
    statement: `The *proper divisors* of a positive integer \`n\` are its positive divisors other than \`n\` itself (for example, the proper divisors of 12 are 1, 2, 3, 4, 6). Let \`s\` be their sum. The number \`n\` is:

- \`perfect\` if \`s == n\` (e.g. 6 = 1 + 2 + 3),
- \`abundant\` if \`s > n\`,
- \`deficient\` if \`s < n\`.

Write a function \`classify(n)\` that **returns** one of the strings \`'perfect'\`, \`'abundant'\` or \`'deficient'\`. Note that 1 has no proper divisors, so \`s = 0\` and 1 is deficient.

Your function must be fast: only try divisors \`d\` with \`d * d <= n\` and add both \`d\` and \`n // d\` when \`d\` divides \`n\` (take care not to add the same divisor twice when \`d * d == n\`).

**Example**

\`\`\`python
print(classify(6))    # perfect
print(classify(12))   # abundant  (1+2+3+4+6 = 16)
print(classify(8))    # deficient (1+2+4 = 7)
\`\`\`

Constraint: \`1 <= n <= 10**8\`.`,
    starterCode: `def classify(n):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'print(classify(6))', expected: 'perfect' },
      { code: 'print(classify(12))', expected: 'abundant' },
    ],
    hiddenTests: [
      { code: 'print(classify(8))', expected: 'deficient' },
      { code: 'print(classify(1))', expected: 'deficient' },
      { code: 'print(classify(2))', expected: 'deficient' },
      { code: 'print(classify(28))', expected: 'perfect' },
      { code: 'print(classify(25))', expected: 'deficient' },
      { code: 'print(classify(36))', expected: 'abundant' },
      { code: 'print(classify(945))', expected: 'abundant' },
      { code: 'print(classify(8128))', expected: 'perfect' },
      { code: 'print(classify(33550336))', expected: 'perfect' },
      { code: 'print(classify(997))', expected: 'deficient' },
    ],
    solution: `def classify(n):
    total = 1 if n > 1 else 0
    d = 2
    while d * d <= n:
        if n % d == 0:
            total += d
            if d != n // d:
                total += n // d
        d += 1
    if total == n:
        return 'perfect'
    elif total > n:
        return 'abundant'
    else:
        return 'deficient'
`,
    explanation: `### Ý tưởng
Ước của \`n\` luôn đi theo **cặp** \`d\` và \`n // d\`, trong đó số nhỏ hơn không vượt quá √n. Vì vậy chỉ cần thử \`d\` từ 2 trong khi \`d * d <= n\`, mỗi lần gặp ước thì cộng cả hai số của cặp. Ước 1 được cộng sẵn từ đầu; bản thân \`n\` (cặp của 1) thì không cộng vì nó không phải ước thực sự.

### Từng bước
1. \`total = 1 if n > 1 else 0\` — với \`n > 1\`, 1 luôn là ước thực sự; với \`n = 1\` thì không có ước thực sự nào.
2. \`d = 2\`, \`while d * d <= n:\` — duyệt đến √n.
3. \`if n % d == 0:\` cộng \`d\`, và \`if d != n // d:\` cộng thêm \`n // d\`. Điều kiện này tránh cộng hai lần khi \`n\` là số chính phương (36: \`d = 6\` thì \`n // d\` cũng là 6).
4. \`d += 1\`.
5. So sánh \`total\` với \`n\` bằng \`if / elif / else\` và trả về chuỗi tương ứng.

### Lỗi hay gặp
- Bắt đầu \`total = 0\` và \`d = 1\`: khi \`d = 1\` sẽ cộng cả \`n // 1 = n\`, biến mọi số thành \`abundant\`.
- Quên kiểm tra \`d != n // d\`: số chính phương bị cộng thừa căn bậc hai, ví dụ 16 thành 1 + 2 + 4 + 4 + 8 = 19 và bị xếp \`abundant\` thay vì \`deficient\`.
- Không xử lý \`n = 1\`: cộng sẵn 1 làm \`total == n\` và trả về \`perfect\` sai.
- Duyệt \`d\` đến \`n - 1\`: đúng nhưng quá chậm với \`n = 33550336\`.

### Độ phức tạp
- Thời gian: O(√n) — vòng \`while\` chạy khoảng √n lần.
- Bộ nhớ: O(1).`,
    hint: 'Start the sum at 1 (for n > 1), loop d from 2 while d * d <= n, add d and n // d for each divisor, and skip the duplicate when d == n // d.',
  },
  {
    id: 'ch2-star-pyramid',
    chapter: 2,
    title: 'Star pyramid',
    difficulty: 'medium',
    statement: `Read a positive integer \`n\` and print a centered pyramid of \`*\` with \`n\` rows. Row \`i\` (counting from 1 at the top) consists of \`n - i\` spaces followed by \`2 * i - 1\` stars. Do not print anything after the last star of a row.

**Example**

Input:

\`\`\`
3
\`\`\`

Output:

\`\`\`
  *
 ***
*****
\`\`\`

Constraint: \`1 <= n <= 30\`.`,
    starterCode: `# YOUR CODE HERE
`,
    sampleTests: [
      { stdin: '3\n', code: '', expected: '  *\n ***\n*****' },
      { stdin: '1\n', code: '', expected: '*' },
    ],
    hiddenTests: [
      { stdin: '2\n', code: '', expected: ' *\n***' },
      { stdin: '4\n', code: '', expected: '   *\n  ***\n *****\n*******' },
      { stdin: '5\n', code: '', expected: '    *\n   ***\n  *****\n *******\n*********' },
      { stdin: '6\n', code: '', expected: '     *\n    ***\n   *****\n  *******\n *********\n***********' },
      { stdin: '7\n', code: '', expected: '      *\n     ***\n    *****\n   *******\n  *********\n ***********\n*************' },
    ],
    solution: `n = int(input())
for i in range(1, n + 1):
    spaces = n - i
    stars = 2 * i - 1
    print(' ' * spaces + '*' * stars)
`,
    explanation: `### Ý tưởng
Mỗi hàng chỉ phụ thuộc vào số thứ tự hàng \`i\`: có \`n - i\` dấu cách để căn giữa và \`2 * i - 1\` dấu sao (1, 3, 5, ...). Dùng phép nhân chuỗi \`' ' * k\` để tạo \`k\` ký tự giống nhau mà không cần vòng lặp lồng.

### Từng bước
1. \`n = int(input())\`.
2. \`for i in range(1, n + 1):\` — đánh số hàng từ 1 để khớp công thức trong đề.
3. \`spaces = n - i\` và \`stars = 2 * i - 1\`. Hàng cuối (\`i = n\`) có 0 dấu cách và \`2n - 1\` dấu sao.
4. \`print(' ' * spaces + '*' * stars)\` — nối hai chuỗi rồi in; không thêm dấu cách sau dấu sao.

Cũng có thể in phần dấu cách bằng một vòng lặp lồng, kết quả giống hệt:

\`\`\`python
for j in range(n - i):
    print(' ', end='')
\`\`\`

### Lỗi hay gặp
- Dùng \`range(n)\` mà vẫn tính \`2 * i - 1\`: hàng đầu có \`-1\` dấu sao (chuỗi rỗng) và thiếu hàng cuối.
- Viết \`print(' ' * spaces, '*' * stars)\`: dấu phẩy chèn thêm một dấu cách, cả tháp lệch sang phải.
- Đảo công thức thành \`i\` dấu cách: tháp bị ngược hướng.

### Độ phức tạp
- Thời gian: O(n²) — tổng số ký tự in ra khoảng n².
- Bộ nhớ: O(n) — chuỗi của một hàng dài tối đa \`2n - 1\` ký tự.`,
    hint: "Row i is ' ' * (n - i) + '*' * (2 * i - 1); use + to join them, not a comma in print().",
  },
  {
    id: 'ch2-guess-the-number',
    chapter: 2,
    title: 'Guess the number',
    difficulty: 'medium',
    statement: `Simulate a number-guessing game. The first line of input is the secret number (between 1 and 100). Each following line is one guess. For every guess print one line:

- \`Out of range\` if the guess is less than 1 or greater than 100 (this guess is **not** counted),
- \`Too low\` if it is smaller than the secret,
- \`Too high\` if it is larger than the secret,
- \`Correct! You needed k guesses.\` when it equals the secret, where \`k\` is the number of counted guesses including this one. If \`k\` is 1, print \`Correct! You needed 1 guess.\` (singular).

Stop reading as soon as the guess is correct; ignore any lines after it. The input always contains a correct guess.

**Example**

Input:

\`\`\`
50
25
75
50
\`\`\`

Output:

\`\`\`
Too low
Too high
Correct! You needed 3 guesses.
\`\`\``,
    starterCode: `# YOUR CODE HERE
`,
    sampleTests: [
      { stdin: '50\n25\n75\n50\n', code: '', expected: 'Too low\nToo high\nCorrect! You needed 3 guesses.' },
      { stdin: '7\n7\n', code: '', expected: 'Correct! You needed 1 guess.' },
    ],
    hiddenTests: [
      { stdin: '10\n0\n101\n10\n', code: '', expected: 'Out of range\nOut of range\nCorrect! You needed 1 guess.' },
      { stdin: '1\n2\n1\n5\n', code: '', expected: 'Too high\nCorrect! You needed 2 guesses.' },
      { stdin: '100\n50\n99\n100\n100\n', code: '', expected: 'Too low\nToo low\nCorrect! You needed 3 guesses.' },
      { stdin: '42\n-5\n41\n43\n150\n42\n', code: '', expected: 'Out of range\nToo low\nToo high\nOut of range\nCorrect! You needed 3 guesses.' },
      { stdin: '64\n32\n96\n48\n80\n56\n72\n60\n68\n62\n66\n64\n', code: '', expected: 'Too low\nToo high\nToo low\nToo high\nToo low\nToo high\nToo low\nToo high\nToo low\nToo high\nCorrect! You needed 11 guesses.' },
    ],
    solution: `secret = int(input())
count = 0
while True:
    guess = int(input())
    if guess < 1 or guess > 100:
        print('Out of range')
        continue
    count += 1
    if guess < secret:
        print('Too low')
    elif guess > secret:
        print('Too high')
    else:
        if count == 1:
            print('Correct! You needed 1 guess.')
        else:
            print(f'Correct! You needed {count} guesses.')
        break
`,
    explanation: `### Ý tưởng
Không biết trước người chơi đoán bao nhiêu lần, nên dùng \`while True\` và thoát bằng \`break\` khi đoán đúng. Lượt đoán ngoài phạm vi được bỏ qua bằng \`continue\` **trước** khi tăng bộ đếm, nên không bị tính.

### Từng bước
1. \`secret = int(input())\`, \`count = 0\`.
2. \`while True:\` mỗi vòng đọc một \`guess\`.
3. \`if guess < 1 or guess > 100:\` in \`Out of range\` rồi \`continue\` — nhảy về đầu vòng lặp, bỏ qua \`count += 1\`.
4. \`count += 1\` cho lượt đoán hợp lệ.
5. \`if guess < secret\` → \`Too low\`; \`elif guess > secret\` → \`Too high\`.
6. \`else\` (đoán đúng): \`if count == 1\` in dạng số ít \`guess.\`, ngược lại in \`f'Correct! You needed {count} guesses.'\`; rồi \`break\` để không đọc các dòng còn lại.

### Lỗi hay gặp
- Tăng \`count\` trước khi kiểm tra phạm vi: lượt \`Out of range\` cũng bị đếm.
- Quên \`break\`: chương trình tiếp tục đọc và in thêm dòng (hoặc lỗi \`EOFError\` khi hết input).
- Quên trường hợp số ít: in \`You needed 1 guesses.\` là sai định dạng.
- Dùng \`if\` thay cho \`elif\`/\`else\`: một lượt đoán có thể in nhiều dòng.

### Độ phức tạp
- Thời gian: O(k) — k là số dòng đoán được đọc, mỗi dòng xử lý một lần.
- Bộ nhớ: O(1).`,
    hint: 'Use while True; for an out-of-range guess print the message and continue before incrementing the counter; break on the correct guess.',
  },
  {
    id: 'ch2-prime-factorization',
    chapter: 2,
    title: 'Prime factorization',
    difficulty: 'hard',
    statement: `Read an integer \`n\` (\`n >= 2\`) and print its prime factorization in the form

\`\`\`
n = p1^e1 * p2^e2 * ...
\`\`\`

with primes in increasing order, separated by \` * \` (space, star, space). When an exponent is 1, print just the prime without \`^1\`.

Your program must be fast for large \`n\`: divide out each factor \`d\` while \`d * d <= n\` (for the remaining value); whatever is left above 1 at the end is itself a prime.

**Example**

Input:

\`\`\`
360
\`\`\`

Output:

\`\`\`
360 = 2^3 * 3^2 * 5
\`\`\`

Constraint: \`2 <= n <= 10**9\`.`,
    starterCode: `# YOUR CODE HERE
`,
    sampleTests: [
      { stdin: '360\n', code: '', expected: '360 = 2^3 * 3^2 * 5' },
      { stdin: '97\n', code: '', expected: '97 = 97' },
    ],
    hiddenTests: [
      { stdin: '2\n', code: '', expected: '2 = 2' },
      { stdin: '1024\n', code: '', expected: '1024 = 2^10' },
      { stdin: '30\n', code: '', expected: '30 = 2 * 3 * 5' },
      { stdin: '49\n', code: '', expected: '49 = 7^2' },
      { stdin: '1000000000\n', code: '', expected: '1000000000 = 2^9 * 5^9' },
      { stdin: '999999937\n', code: '', expected: '999999937 = 999999937' },
      { stdin: '999999998\n', code: '', expected: '999999998 = 2 * 691 * 723589' },
      { stdin: '600851475\n', code: '', expected: '600851475 = 3^2 * 5^2 * 7^2 * 54499' },
    ],
    solution: `n = int(input())
m = n
parts = []
d = 2
while d * d <= m:
    if m % d == 0:
        e = 0
        while m % d == 0:
            m //= d
            e += 1
        if e == 1:
            parts.append(str(d))
        else:
            parts.append(f"{d}^{e}")
    d += 1
if m > 1:
    parts.append(str(m))
print(f"{n} = " + " * ".join(parts))
`,
    explanation: `### Ý tưởng
Thử chia lần lượt cho \`d = 2, 3, 4, ...\`. Mỗi khi \`d\` chia hết, **chia hết sạch** \`d\` ra khỏi số (vòng \`while\` lồng) và đếm số mũ. Vì các thừa số nhỏ hơn đã bị chia hết trước, \`d\` nào còn chia hết được thì chắc chắn là số nguyên tố (4 không bao giờ chia hết vì 2 đã bị loại hết). Chỉ cần thử trong khi \`d * d <= m\`; nếu cuối cùng \`m > 1\` thì \`m\` là một thừa số nguyên tố lớn duy nhất còn lại.

### Từng bước
1. \`m = n\` — làm việc trên bản sao để vẫn in được \`n\` ban đầu.
2. \`parts = []\` chứa các phần dạng chuỗi như \`"2^3"\`, \`"5"\`.
3. \`while d * d <= m:\` — điều kiện dùng \`m\` (đang nhỏ dần), nên vòng lặp kết thúc sớm.
4. \`if m % d == 0:\` thì \`e = 0\` và \`while m % d == 0: m //= d; e += 1\`.
5. \`e == 1\` thì thêm \`str(d)\`, ngược lại thêm \`f"{d}^{e}"\`.
6. Sau vòng lặp \`if m > 1: parts.append(str(m))\` — ví dụ 999999998 còn lại 723589.
7. \`print(f"{n} = " + " * ".join(parts))\` — \`join\` đặt \` * \` **giữa** các phần, không thừa ở cuối.

### Lỗi hay gặp
- Quên phần \`if m > 1\`: số nguyên tố như 97 in ra \`97 = \` rỗng.
- Duyệt \`d\` đến \`n\` (không dừng ở \`d * d <= m\`): với \`n = 999999937\` phải lặp gần một tỉ lần.
- Chỉ dùng \`if m % d == 0\` mà không có \`while\` lồng: mỗi thừa số chỉ bị chia một lần, nên 360 ra \`2 * 3 * 4 * 15\` (có cả hợp số).
- Dùng \`m /= d\`: \`m\` thành số thực, in ra \`2.0\` và phép \`%\` trên số lớn có thể sai.

### Độ phức tạp
- Thời gian: O(√n) — vòng ngoài chạy tối đa khoảng √n ≈ 31 623 lần; vòng trong tổng cộng chỉ O(log n) lần.
- Bộ nhớ: O(log n) — số phần tử của \`parts\` không vượt quá số thừa số nguyên tố.`,
    hint: 'Work on a copy m of n; for each d while d * d <= m, divide m by d as many times as possible and count the exponent; a leftover m > 1 is a prime factor.',
  },
  {
    id: 'ch2-happy-numbers',
    chapter: 2,
    title: 'Happy numbers in a range',
    difficulty: 'hard',
    statement: `Take a positive integer and replace it by the sum of the squares of its digits; repeat. A number is **happy** if this process eventually reaches \`1\`. For example 19 is happy: 1² + 9² = 82, 8² + 2² = 68, 6² + 8² = 100, 1² + 0² + 0² = 1.

It is known that every unhappy number eventually reaches \`4\` (and then cycles forever: 4 → 16 → 37 → 58 → 89 → 145 → 42 → 20 → 4). So you can stop as soon as the value becomes \`1\` (happy) or \`4\` (unhappy).

Read two integers \`a\` and \`b\` (one per line, \`a <= b\`). Print:

- on the first line, all happy numbers \`x\` with \`a <= x <= b\` in increasing order, separated by single spaces, or \`None\` if there are none;
- on the second line, \`Count: k\` where \`k\` is how many there are.

Compute digits with \`%\` and \`//\`.

**Example**

Input:

\`\`\`
1
20
\`\`\`

Output:

\`\`\`
1 7 10 13 19
Count: 5
\`\`\`

Constraint: \`1 <= a <= b <= 10000\`.`,
    starterCode: `# YOUR CODE HERE
`,
    sampleTests: [
      { stdin: '1\n20\n', code: '', expected: '1 7 10 13 19\nCount: 5' },
      { stdin: '2\n6\n', code: '', expected: 'None\nCount: 0' },
    ],
    hiddenTests: [
      { stdin: '1\n1\n', code: '', expected: '1\nCount: 1' },
      { stdin: '4\n4\n', code: '', expected: 'None\nCount: 0' },
      { stdin: '20\n30\n', code: '', expected: '23 28\nCount: 2' },
      { stdin: '90\n100\n', code: '', expected: '91 94 97 100\nCount: 4' },
      { stdin: '1\n50\n', code: '', expected: '1 7 10 13 19 23 28 31 32 44 49\nCount: 11' },
      { stdin: '9950\n10000\n', code: '', expected: '9951 9954 9957 9968 9975 9980 9982 9986 10000\nCount: 9' },
      { stdin: '11\n12\n', code: '', expected: 'None\nCount: 0' },
    ],
    solution: `a = int(input())
b = int(input())
line = ''
count = 0
for n in range(a, b + 1):
    x = n
    while x != 1 and x != 4:
        s = 0
        while x > 0:
            digit = x % 10
            s += digit * digit
            x //= 10
        x = s
    if x == 1:
        count += 1
        if line == '':
            line = str(n)
        else:
            line += ' ' + str(n)

if count == 0:
    print('None')
else:
    print(line)
print('Count:', count)
`,
    explanation: `### Ý tưởng
Ba vòng lặp lồng nhau: vòng \`for\` ngoài duyệt từng số \`n\` trong \`[a, b]\`; vòng \`while\` giữa lặp phép "tổng bình phương chữ số" cho đến khi gặp 1 hoặc 4; vòng \`while\` trong tách từng chữ số bằng \`% 10\` và \`// 10\`. Số hạnh phúc được ghép dần vào chuỗi \`line\`.

### Từng bước
1. Đọc \`a\`, \`b\`; \`line = ''\`, \`count = 0\`.
2. \`for n in range(a, b + 1):\` — gồm cả \`b\`.
3. \`x = n\` — biến đổi trên bản sao, vì sau đó còn cần in \`n\`.
4. \`while x != 1 and x != 4:\` — dừng khi đã biết kết quả; nhờ vậy không lặp vô hạn trong chu trình 4 → 16 → ... → 4.
5. Vòng trong: \`s = 0\`, rồi \`while x > 0: digit = x % 10; s += digit * digit; x //= 10\`; xong thì \`x = s\`.
6. \`if x == 1:\` tăng \`count\` và ghép \`n\` vào \`line\` (số đầu tiên không có dấu cách phía trước).
7. In \`None\` nếu \`count == 0\`, ngược lại in \`line\`; cuối cùng \`print('Count:', count)\`.

### Lỗi hay gặp
- Chỉ dừng khi \`x == 1\` (\`while x != 1\`): số không hạnh phúc như 2 khiến chương trình lặp vô hạn.
- Dùng luôn \`n\` trong vòng tách chữ số: \`n\` bị phá huỷ thành 1 hoặc 4 và in sai số.
- Quên đặt lại \`s = 0\` cho mỗi lượt: tổng của lượt trước bị cộng dồn.
- Ghép chuỗi dạng \`line += str(n) + ' '\`: thừa dấu cách cuối (bị bỏ qua khi chấm, nhưng nên tránh), và vẫn phải xử lý trường hợp \`None\`.

### Độ phức tạp
- Thời gian: O((b - a + 1) · L · D) — L là số lượt biến đổi (nhỏ, cỡ chục lượt), D là số chữ số (tối đa 5).
- Bộ nhớ: O(k) — chuỗi \`line\` chứa k số hạnh phúc tìm được.`,
    hint: 'Copy n into x and loop while x is neither 1 nor 4; inside, rebuild x as the sum of squared digits using % 10 and // 10.',
  },
]
