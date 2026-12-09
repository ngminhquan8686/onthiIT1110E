import type { Problem } from './types'

export const ch5: Problem[] = [
  {
    id: 'ch5-list-stats',
    chapter: 5,
    title: 'List statistics',
    difficulty: 'easy',
    statement: `Write a function \`list_stats(nums)\` that takes a **non-empty** list of numbers and **returns** a tuple \`(minimum, maximum, average)\`, where \`average\` is the arithmetic mean (a float).

Do not print inside the function. The tests print the average with exactly 2 digits after the decimal point, so you do not need to round it yourself.

**Example**

\`\`\`python
mn, mx, avg = list_stats([3, 1, 4, 1, 5])
print(mn, mx, "%.2f" % avg)   # 1 5 2.80
\`\`\`

**Constraints:** \`1 <= len(nums) <= 1000\`; the numbers are integers.`,
    starterCode: `def list_stats(nums):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'mn, mx, avg = list_stats([3, 1, 4, 1, 5])\nprint(mn, mx, "%.2f" % avg)', expected: '1 5 2.80' },
      { code: 'mn, mx, avg = list_stats([10, 20])\nprint(mn, mx, "%.2f" % avg)', expected: '10 20 15.00' },
    ],
    hiddenTests: [
      { code: 'mn, mx, avg = list_stats([7])\nprint(mn, mx, "%.2f" % avg)', expected: '7 7 7.00' },
      { code: 'mn, mx, avg = list_stats([-5, -1, -3])\nprint(mn, mx, "%.2f" % avg)', expected: '-5 -1 -3.00' },
      { code: 'mn, mx, avg = list_stats([2, 2, 2, 2])\nprint(mn, mx, "%.2f" % avg)', expected: '2 2 2.00' },
      { code: 'mn, mx, avg = list_stats([1, 2, 3, 4])\nprint(mn, mx, "%.2f" % avg)', expected: '1 4 2.50' },
      { code: 'mn, mx, avg = list_stats([0, 100, 50, 25, 75])\nprint(mn, mx, "%.2f" % avg)', expected: '0 100 50.00' },
      { code: 'print(type(list_stats([1, 2])))', expected: "<class 'tuple'>" },
    ],
    solution: `def list_stats(nums):
    smallest = nums[0]
    largest = nums[0]
    total = 0
    for x in nums:
        if x < smallest:
            smallest = x
        if x > largest:
            largest = x
        total += x
    return smallest, largest, total / len(nums)
`,
    explanation: `### Ý tưởng

Chỉ cần **một lần duyệt** list: vừa đi vừa cập nhật giá trị nhỏ nhất, lớn nhất và tổng. Cuối cùng chia tổng cho số phần tử để có trung bình, rồi trả về ba giá trị dưới dạng tuple.

### Từng bước

1. \`smallest = nums[0]\` và \`largest = nums[0]\`: khởi tạo bằng phần tử đầu (list chắc chắn không rỗng), không dùng \`0\` vì list có thể toàn số âm.
2. \`total = 0\` để cộng dồn.
3. Vòng \`for x in nums\`: nếu \`x < smallest\` thì cập nhật \`smallest\`, nếu \`x > largest\` thì cập nhật \`largest\`, rồi \`total += x\`.
4. \`return smallest, largest, total / len(nums)\`: các giá trị cách nhau bởi dấu phẩy tự động tạo **tuple**; phép \`/\` cho kết quả số thực.

Cách ngắn gọn tương đương: \`return min(nums), max(nums), sum(nums) / len(nums)\`.

### Lỗi hay gặp

- Khởi tạo \`largest = 0\` nên sai với list toàn số âm như \`[-5, -1, -3]\`.
- Trả về list \`[mn, mx, avg]\` thay vì tuple (test kiểm tra kiểu).
- \`print\` trong hàm thay vì \`return\`.

### Độ phức tạp

- Thời gian: O(n), duyệt list một lần.
- Bộ nhớ: O(1), chỉ dùng vài biến.`,
    hint: 'Có thể dùng min(nums), max(nums), sum(nums) / len(nums); trả về ba giá trị cách nhau bởi dấu phẩy để tạo tuple.',
  },
  {
    id: 'ch5-even-squares',
    chapter: 5,
    title: 'Squares of even numbers',
    difficulty: 'easy',
    statement: `Write a function \`even_squares(nums)\` that **returns** a new list containing the square of every **even** number in \`nums\`, in the same order as they appear in \`nums\`. Zero counts as even. Duplicates are kept.

Try to solve it with a single list comprehension.

**Example**

\`\`\`python
print(even_squares([1, 2, 3, 4, 5, 6]))   # [4, 16, 36]
print(even_squares([1, 3, 5]))            # []
\`\`\`

**Constraints:** \`0 <= len(nums) <= 1000\`; integers (possibly negative).`,
    starterCode: `def even_squares(nums):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'print(even_squares([1, 2, 3, 4, 5, 6]))', expected: '[4, 16, 36]' },
      { code: 'print(even_squares([1, 3, 5]))', expected: '[]' },
    ],
    hiddenTests: [
      { code: 'print(even_squares([]))', expected: '[]' },
      { code: 'print(even_squares([-2, -3, 0]))', expected: '[4, 0]' },
      { code: 'print(even_squares([10]))', expected: '[100]' },
      { code: 'print(even_squares([2, 2, 4]))', expected: '[4, 4, 16]' },
      { code: 'print(even_squares(list(range(1, 21))))', expected: '[4, 16, 36, 64, 100, 144, 196, 256, 324, 400]' },
      { code: 'a = [1, 2, 3]\neven_squares(a)\nprint(a)', expected: '[1, 2, 3]' },
    ],
    solution: `def even_squares(nums):
    return [x * x for x in nums if x % 2 == 0]
`,
    explanation: `### Ý tưởng

Đây là mẫu "lọc rồi biến đổi" điển hình, viết gọn nhất bằng **list comprehension có điều kiện**: phần \`if\` lọc số chẵn, biểu thức đứng trước \`for\` tính bình phương.

### Từng bước

1. \`for x in nums\` duyệt theo đúng thứ tự, nên thứ tự và phần tử trùng được giữ nguyên.
2. \`if x % 2 == 0\` giữ lại số chẵn; trong Python, \`-2 % 2 == 0\` và \`0 % 2 == 0\` nên số âm và số 0 đều được xử lý đúng.
3. \`x * x\` là giá trị đưa vào list mới.
4. Comprehension luôn tạo **list mới**, nên \`nums\` không bị thay đổi.

\`\`\`python
# tương đương bằng vòng lặp
result = []
for x in nums:
    if x % 2 == 0:
        result.append(x * x)
\`\`\`

### Lỗi hay gặp

- Đặt \`if\` sai vị trí: \`[x * x if x % 2 == 0 for x in nums]\` là \`SyntaxError\` (dạng \`a if c else b\` mới đứng trước \`for\`).
- Lọc theo chỉ số (\`nums[::2]\`) thay vì theo giá trị.
- Xoá phần tử lẻ khỏi \`nums\` trong khi đang duyệt, vừa sửa dữ liệu đầu vào vừa bỏ sót phần tử.

### Độ phức tạp

- Thời gian: O(n), mỗi phần tử xét một lần.
- Bộ nhớ: O(k) cho list kết quả với k số chẵn.`,
    hint: 'List comprehension có điều kiện: [x * x for x in nums if x % 2 == 0].',
  },
  {
    id: 'ch5-unique-in-order',
    chapter: 5,
    title: 'Remove duplicates, keep order',
    difficulty: 'easy',
    statement: `Write a function \`unique_in_order(items)\` that **returns** a new list with the duplicates removed. Each value must appear only once, at the position of its **first** occurrence, so the original order is preserved. The input list must not be modified.

**Example**

\`\`\`python
print(unique_in_order([3, 1, 3, 2, 1]))      # [3, 1, 2]
print(unique_in_order(list("mississippi")))  # ['m', 'i', 's', 'p']
\`\`\`

**Constraints:** \`0 <= len(items) <= 1000\`; all elements are hashable (numbers or strings) and of the same type.`,
    starterCode: `def unique_in_order(items):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'print(unique_in_order([3, 1, 3, 2, 1]))', expected: '[3, 1, 2]' },
      { code: 'print(unique_in_order(list("mississippi")))', expected: "['m', 'i', 's', 'p']" },
    ],
    hiddenTests: [
      { code: 'print(unique_in_order([]))', expected: '[]' },
      { code: 'print(unique_in_order([5, 5, 5]))', expected: '[5]' },
      { code: 'print(unique_in_order([1, 2, 3]))', expected: '[1, 2, 3]' },
      { code: 'print(unique_in_order(["a", "b", "a"]))', expected: "['a', 'b']" },
      { code: 'x = [1, 1, 2]\nunique_in_order(x)\nprint(x)', expected: '[1, 1, 2]' },
      { code: 'print(unique_in_order([9, 8, 9, 7, 8, 6, 7]))', expected: '[9, 8, 7, 6]' },
    ],
    solution: `def unique_in_order(items):
    seen = set()
    result = []
    for x in items:
        if x not in seen:
            seen.add(x)
            result.append(x)
    return result
`,
    explanation: `### Ý tưởng

Duyệt list từ trái sang phải; phần tử nào **chưa gặp** thì thêm vào kết quả và ghi nhớ nó. Để kiểm tra "đã gặp chưa" thật nhanh, dùng một \`set\` (phép \`in\` trên set là O(1)), còn list \`result\` giữ đúng thứ tự xuất hiện đầu tiên.

### Từng bước

1. \`seen = set()\` (không phải \`{}\`, vì \`{}\` là dict rỗng) và \`result = []\`.
2. \`for x in items\`: nếu \`x not in seen\` thì đây là lần xuất hiện đầu tiên.
3. Khi đó \`seen.add(x)\` và \`result.append(x)\`.
4. \`return result\`. Ta chỉ đọc \`items\`, không sửa nó.

### Lỗi hay gặp

- \`list(set(items))\`: loại trùng được nhưng **mất thứ tự**.
- Kiểm tra \`x not in result\` trên list: đúng nhưng chậm, O(n²).
- Dùng \`items.remove(...)\` trong lúc duyệt: sửa list đầu vào và bỏ sót phần tử.

### Độ phức tạp

- Thời gian: O(n), mỗi thao tác \`in\`/\`add\` trên set trung bình O(1).
- Bộ nhớ: O(n) cho \`seen\` và \`result\`.`,
    hint: 'Dùng một set "seen" để nhớ các giá trị đã gặp; chỉ append vào list kết quả khi giá trị chưa có trong seen.',
  },
  {
    id: 'ch5-char-count',
    chapter: 5,
    title: 'Character counter',
    difficulty: 'easy',
    statement: `Write a function \`char_count(s)\` that **returns** a dictionary mapping every character of the string \`s\` to the number of times it occurs. The count is case-sensitive (\`'a'\` and \`'A'\` are different keys) and spaces count as characters too. For an empty string return an empty dictionary.

The tests print \`sorted(d.items())\`, so the order of keys inside your dictionary does not matter.

**Example**

\`\`\`python
d = char_count("banana")
print(sorted(d.items()))   # [('a', 3), ('b', 1), ('n', 2)]
\`\`\`

**Constraints:** \`0 <= len(s) <= 1000\`.`,
    starterCode: `def char_count(s):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'print(sorted(char_count("banana").items()))', expected: "[('a', 3), ('b', 1), ('n', 2)]" },
      { code: 'print(sorted(char_count("hello").items()))', expected: "[('e', 1), ('h', 1), ('l', 2), ('o', 1)]" },
    ],
    hiddenTests: [
      { code: 'print(sorted(char_count("").items()))', expected: '[]' },
      { code: 'print(sorted(char_count("aAa").items()))', expected: "[('A', 1), ('a', 2)]" },
      { code: 'print(sorted(char_count("a b a").items()))', expected: "[(' ', 2), ('a', 2), ('b', 1)]" },
      { code: 'print(sorted(char_count("zzzz").items()))', expected: "[('z', 4)]" },
      { code: 'print(sorted(char_count("112233 1").items()))', expected: "[(' ', 1), ('1', 3), ('2', 2), ('3', 2)]" },
      { code: 'print(isinstance(char_count("ab"), dict))', expected: 'True' },
    ],
    solution: `def char_count(s):
    counts = {}
    for ch in s:
        counts[ch] = counts.get(ch, 0) + 1
    return counts
`,
    explanation: `### Ý tưởng

Đếm tần suất là bài toán kinh điển cho **dict**: khoá là ký tự, giá trị là số lần xuất hiện. Mỗi ký tự gặp được thì tăng bộ đếm của nó thêm 1.

### Từng bước

1. \`counts = {}\` là dict rỗng.
2. \`for ch in s\` duyệt từng ký tự, kể cả dấu cách; chữ hoa và chữ thường là các khoá khác nhau.
3. \`counts[ch] = counts.get(ch, 0) + 1\`: \`get\` trả về \`0\` nếu \`ch\` chưa là khoá, nên không bị \`KeyError\`.
4. \`return counts\`. Với chuỗi rỗng vòng lặp không chạy, kết quả là \`{}\`.

\`\`\`python
# cách viết khác, kiểm tra trước bằng in
if ch in counts:
    counts[ch] += 1
else:
    counts[ch] = 1
\`\`\`

### Lỗi hay gặp

- Viết \`counts[ch] += 1\` khi khoá chưa tồn tại: \`KeyError\`.
- Dùng \`s.count(ch)\` trong vòng lặp: đúng nhưng O(n²).
- Tự ý \`lower()\` hoặc bỏ dấu cách, trong khi đề yêu cầu phân biệt hoa thường và đếm cả dấu cách.

### Độ phức tạp

- Thời gian: O(n), mỗi ký tự một thao tác dict O(1).
- Bộ nhớ: O(k) với k là số ký tự khác nhau.`,
    hint: 'Dùng counts[ch] = counts.get(ch, 0) + 1 để tăng bộ đếm mà không bị KeyError.',
  },
  {
    id: 'ch5-sort-by-value',
    chapter: 5,
    title: 'Leaderboard: sort a dict by value',
    difficulty: 'medium',
    statement: `A dictionary \`scores\` maps each player's name to a score. Write a function \`leaderboard(scores)\` that **returns** a list of \`(name, score)\` tuples ordered as follows:

1. by score, **highest first**;
2. players with the same score are ordered by name, in **alphabetical (ascending) order**.

The dictionary passed in must not be modified. For an empty dictionary return an empty list.

**Example**

\`\`\`python
print(leaderboard({"An": 8, "Binh": 9, "Cuong": 7}))
# [('Binh', 9), ('An', 8), ('Cuong', 7)]
print(leaderboard({"Zed": 5, "Amy": 5, "Bob": 5}))
# [('Amy', 5), ('Bob', 5), ('Zed', 5)]
\`\`\`

**Constraints:** \`0 <= len(scores) <= 500\`; names are distinct non-empty strings; scores are numbers.`,
    starterCode: `def leaderboard(scores):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'print(leaderboard({"An": 8, "Binh": 9, "Cuong": 7}))', expected: "[('Binh', 9), ('An', 8), ('Cuong', 7)]" },
      { code: 'print(leaderboard({"Zed": 5, "Amy": 5, "Bob": 5}))', expected: "[('Amy', 5), ('Bob', 5), ('Zed', 5)]" },
    ],
    hiddenTests: [
      { code: 'print(leaderboard({}))', expected: '[]' },
      { code: 'print(leaderboard({"X": 1}))', expected: "[('X', 1)]" },
      { code: 'print(leaderboard({"a": 3, "b": 10, "c": 3, "d": 10}))', expected: "[('b', 10), ('d', 10), ('a', 3), ('c', 3)]" },
      { code: 'print(leaderboard({"p": -1, "q": 0, "r": -5}))', expected: "[('q', 0), ('p', -1), ('r', -5)]" },
      { code: 'print(leaderboard({"Mai": 9.5, "Lan": 9.5, "Hoa": 9.75}))', expected: "[('Hoa', 9.75), ('Lan', 9.5), ('Mai', 9.5)]" },
      { code: 'd = {"b": 1, "a": 2}\nleaderboard(d)\nprint(d)', expected: "{'b': 1, 'a': 2}" },
    ],
    solution: `def leaderboard(scores):
    return sorted(scores.items(), key=lambda item: (-item[1], item[0]))
`,
    explanation: `### Ý tưởng

\`scores.items()\` cho các cặp \`(name, score)\`. Ta sắp xếp chúng bằng \`sorted\` với một **khoá là tuple** \`(-score, name)\`: đổi dấu điểm để điểm cao đứng trước, còn tên vẫn tăng dần khi hoà điểm.

### Từng bước

1. \`scores.items()\` trả về các tuple \`(tên, điểm)\`.
2. \`key=lambda item: (-item[1], item[0])\`: \`item[1]\` là điểm, \`item[0]\` là tên. Tuple được so sánh từng thành phần: trước tiên theo \`-điểm\`, hoà thì theo tên.
3. \`sorted(...)\` trả về **list mới** các tuple, không sửa dict gốc. Dict rỗng cho \`[]\`.

\`\`\`python
leaderboard({"a": 3, "b": 10, "c": 3})
# khoá: a -> (-3, 'a'), b -> (-10, 'b'), c -> (-3, 'c')
# thứ tự: b, a, c
\`\`\`

### Lỗi hay gặp

- \`sorted(scores)\` chỉ sắp xếp các **khoá** (tên), không phải theo điểm.
- Dùng \`reverse=True\` với khoá \`(score, name)\`: điểm đúng nhưng tên hoà điểm bị đảo thành Z đến A.
- Xoá hoặc sửa phần tử của \`scores\` trong lúc làm.

### Độ phức tạp

- Thời gian: O(n log n) cho sắp xếp.
- Bộ nhớ: O(n) cho list kết quả.`,
    hint: 'sorted(scores.items(), key=...) với key trả về tuple (-điểm, tên): điểm âm để sắp giảm dần, tên để phá hòa theo bảng chữ cái.',
  },
  {
    id: 'ch5-set-compare',
    chapter: 5,
    title: 'Compare two collections with sets',
    difficulty: 'medium',
    statement: `Write a function \`compare_sets(a, b)\` that takes two lists (which may contain duplicates) and **returns** a tuple of three **sorted lists**:

1. the values that appear in **both** \`a\` and \`b\`,
2. the values that appear **only in \`a\`**,
3. the values that appear **only in \`b\`**.

Each value appears at most once in each result list.

**Example**

\`\`\`python
print(compare_sets([1, 2, 3, 4], [3, 4, 5]))
# ([3, 4], [1, 2], [5])
print(compare_sets([1, 1, 2], [2, 2, 3]))
# ([2], [1], [3])
\`\`\`

**Constraints:** \`0 <= len(a), len(b) <= 1000\`; all values in both lists are of the same type (all integers or all strings), so they can be sorted.`,
    starterCode: `def compare_sets(a, b):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'print(compare_sets([1, 2, 3, 4], [3, 4, 5]))', expected: '([3, 4], [1, 2], [5])' },
      { code: 'print(compare_sets([1, 1, 2], [2, 2, 3]))', expected: '([2], [1], [3])' },
    ],
    hiddenTests: [
      { code: 'print(compare_sets([], [1]))', expected: '([], [], [1])' },
      { code: 'print(compare_sets([], []))', expected: '([], [], [])' },
      { code: 'print(compare_sets([5, 6], [5, 6]))', expected: '([5, 6], [], [])' },
      { code: 'print(compare_sets(["b", "a"], ["c", "a"]))', expected: "(['a'], ['b'], ['c'])" },
      { code: 'print(compare_sets([1, 2], [3, 4]))', expected: '([], [1, 2], [3, 4])' },
      { code: 'print(compare_sets([9, 8, 7, 7], [7, 10]))', expected: '([7], [8, 9], [10])' },
    ],
    solution: `def compare_sets(a, b):
    sa = set(a)
    sb = set(b)
    return sorted(sa & sb), sorted(sa - sb), sorted(sb - sa)
`,
    explanation: `### Ý tưởng

Bài toán là các phép toán tập hợp: **giao** (có ở cả hai), **hiệu** a − b (chỉ có ở a) và b − a (chỉ có ở b). Chuyển hai list thành \`set\` để vừa loại phần tử trùng vừa dùng được các toán tử \`&\` và \`-\`.

### Từng bước

1. \`sa = set(a)\` và \`sb = set(b)\` loại trùng.
2. \`sa & sb\` là giao, \`sa - sb\` là phần chỉ có trong a, \`sb - sa\` là phần chỉ có trong b.
3. Bọc mỗi tập trong \`sorted(...)\`: vừa đổi set thành list, vừa cho thứ tự xác định.
4. \`return x, y, z\` tạo tuple ba list.

### Lỗi hay gặp

- Trả về set thay vì list đã sắp xếp: thứ tự in ra của set không xác định.
- Dùng \`^\` (hiệu đối xứng) cho phần "chỉ có trong a": \`^\` gộp cả hai phía.
- Viết \`{}\` để tạo tập rỗng: đó là dict.

### Độ phức tạp

- Thời gian: O(n + m) cho các phép toán set, cộng O(k log k) để sắp xếp kết quả.
- Bộ nhớ: O(n + m) cho hai set.`,
    hint: 'Chuyển hai list thành set rồi dùng & (giao), - (hiệu); nhớ bọc sorted() vì set không có thứ tự.',
  },
  {
    id: 'ch5-name-sorter',
    chapter: 5,
    title: 'Student name sorter',
    difficulty: 'medium',
    statement: `A teacher keeps a list of full names written as \`"First [Middle ...] Last"\` (two or more words separated by single spaces). Write a function \`sort_names(names)\` that **returns a new list** with the names sorted by:

1. the **last word** (the family name), then
2. the **first word** (the given name),

both compared **ignoring upper/lower case**. If two names are still tied, they keep their original relative order (the sort must be stable). The names themselves are returned exactly as given (their capitalisation is not changed). The input list must not be modified.

**Example**

\`\`\`python
print(sort_names(["John Smith", "Alice Brown", "Bob Smith", "Carl Adams"]))
# ['Carl Adams', 'Alice Brown', 'Bob Smith', 'John Smith']
print(sort_names(["anna lee", "Ben Lee", "Cara lee"]))
# ['anna lee', 'Ben Lee', 'Cara lee']
\`\`\`

**Constraints:** \`0 <= len(names) <= 500\`; each name has at least two words and no leading/trailing/double spaces.`,
    starterCode: `def sort_names(names):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'print(sort_names(["John Smith", "Alice Brown", "Bob Smith", "Carl Adams"]))', expected: "['Carl Adams', 'Alice Brown', 'Bob Smith', 'John Smith']" },
      { code: 'print(sort_names(["anna lee", "Ben Lee", "Cara lee"]))', expected: "['anna lee', 'Ben Lee', 'Cara lee']" },
    ],
    hiddenTests: [
      { code: 'print(sort_names([]))', expected: '[]' },
      { code: 'print(sort_names(["Zoe Quinn"]))', expected: "['Zoe Quinn']" },
      { code: 'print(sort_names(["Tom Mary Jones", "Tom Anne Jones"]))', expected: "['Tom Mary Jones', 'Tom Anne Jones']" },
      { code: 'print(sort_names(["Li Wei Chen", "Wei Li", "Amy Chen"]))', expected: "['Amy Chen', 'Li Wei Chen', 'Wei Li']" },
      { code: 'print(sort_names(["bob Adams", "Bob adams"]))', expected: "['bob Adams', 'Bob adams']" },
      { code: 'n = ["B b", "A a"]\nr = sort_names(n)\nprint(r)\nprint(n)', expected: "['A a', 'B b']\n['B b', 'A a']" },
      { code: 'print(sort_names(["Nam Tran", "An Tran", "Bao Le", "Chi Dang"]))', expected: "['Chi Dang', 'Bao Le', 'An Tran', 'Nam Tran']" },
    ],
    solution: `def sort_names(names):
    def key(full_name):
        words = full_name.split()
        return (words[-1].lower(), words[0].lower())

    return sorted(names, key=key)
`,
    explanation: `### Ý tưởng

Dùng \`sorted\` với một **hàm khoá** trả về tuple \`(họ, tên)\` viết thường. \`sorted\` của Python **ổn định**: những phần tử có khoá bằng nhau giữ nguyên thứ tự ban đầu, đúng như đề yêu cầu.

### Từng bước

1. Hàm lồng \`key(full_name)\`: \`words = full_name.split()\` tách tên thành các từ.
2. \`words[-1]\` là từ cuối (họ), \`words[0]\` là từ đầu (tên); gọi \`.lower()\` để so sánh không phân biệt hoa thường.
3. Trả về tuple \`(words[-1].lower(), words[0].lower())\`: so họ trước, hoà thì so tên.
4. \`sorted(names, key=key)\` trả về list mới; các chuỗi trong list vẫn là chuỗi gốc (khoá chỉ dùng để so sánh).

\`\`\`python
key("Tom Mary Jones")   # ('jones', 'tom')
key("Tom Anne Jones")   # ('jones', 'tom')  -> hoà, giữ thứ tự ban đầu
\`\`\`

### Lỗi hay gặp

- Trả về \`full_name.lower()\` trong kết quả, làm đổi cách viết hoa của tên.
- Lấy họ bằng \`words[1]\`: sai khi có tên đệm.
- Dùng \`names.sort(...)\`: sửa list đầu vào.
- Đưa tên đệm vào khoá, làm mất tính ổn định mà đề yêu cầu.

### Độ phức tạp

- Thời gian: O(n log n) phép so sánh (cộng chi phí tách chuỗi cho mỗi tên).
- Bộ nhớ: O(n) cho list mới và các khoá.`,
    hint: 'sorted() ổn định (stable). Viết key trả về tuple (họ.lower(), tên.lower()) với họ = full_name.split()[-1] và tên = full_name.split()[0].',
  },
  {
    id: 'ch5-grade-report',
    chapter: 5,
    title: 'Class grade report',
    difficulty: 'medium',
    statement: `Exam results are stored as a list of tuples \`(student, subject, score)\`. A student may appear many times (one record per subject).

Write a function \`grade_report(records)\` that **returns** a list of strings, one per student, in the form \`"Name: avg"\` where \`avg\` is the student's average score over all their records, formatted with exactly **2 digits after the decimal point** (e.g. \`7.50\`).

The lines are ordered by average score, **highest first**; students with the same average are ordered by name in alphabetical order. If \`records\` is empty, return an empty list.

**Example**

\`\`\`python
records = [("An", "Math", 8), ("Binh", "Math", 9), ("An", "Phys", 7),
           ("Binh", "Phys", 8), ("Cuong", "Math", 5)]
print(grade_report(records))
# ['Binh: 8.50', 'An: 7.50', 'Cuong: 5.00']
\`\`\`

**Constraints:** \`0 <= len(records) <= 1000\`; scores are numbers between 0 and 10. Compare students by their exact average, then format it (use \`f"{avg:.2f}"\`).`,
    starterCode: `def grade_report(records):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      {
        code: 'records = [("An", "Math", 8), ("Binh", "Math", 9), ("An", "Phys", 7), ("Binh", "Phys", 8), ("Cuong", "Math", 5)]\nprint(grade_report(records))',
        expected: "['Binh: 8.50', 'An: 7.50', 'Cuong: 5.00']",
      },
      {
        code: 'print(grade_report([("Zed", "m", 6), ("Amy", "m", 6), ("Zed", "p", 8), ("Amy", "p", 8)]))',
        expected: "['Amy: 7.00', 'Zed: 7.00']",
      },
    ],
    hiddenTests: [
      { code: 'print(grade_report([]))', expected: '[]' },
      { code: 'print(grade_report([("A", "x", 10)]))', expected: "['A: 10.00']" },
      { code: 'print(grade_report([("A", "x", 7), ("A", "y", 8), ("A", "z", 8)]))', expected: "['A: 7.67']" },
      { code: 'print(grade_report([("B", "x", 1), ("A", "x", 2), ("B", "y", 2)]))', expected: "['A: 2.00', 'B: 1.50']" },
      { code: 'print(grade_report([("A", "x", 9.5), ("A", "y", 8.0)]))', expected: "['A: 8.75']" },
      {
        code: 'r = [("a", "1", 3), ("b", "1", 4), ("c", "1", 5), ("a", "2", 4), ("b", "2", 4), ("c", "2", 4)]\nprint(grade_report(r))',
        expected: "['c: 4.50', 'b: 4.00', 'a: 3.50']",
      },
      { code: 'print(grade_report([("Lan", "m", 0), ("Mai", "m", 0)]))', expected: "['Lan: 0.00', 'Mai: 0.00']" },
    ],
    solution: `def grade_report(records):
    totals = {}
    counts = {}
    for name, subject, score in records:
        totals[name] = totals.get(name, 0) + score
        counts[name] = counts.get(name, 0) + 1

    averages = [(name, totals[name] / counts[name]) for name in totals]
    averages.sort(key=lambda item: (-item[1], item[0]))
    return [f"{name}: {avg:.2f}" for name, avg in averages]
`,
    explanation: `### Ý tưởng

Gom điểm theo từng học sinh bằng **hai dict**: \`totals\` (tổng điểm) và \`counts\` (số bản ghi). Sau đó tính trung bình, sắp xếp theo \`(-trung bình, tên)\` và cuối cùng mới định dạng thành chuỗi.

### Từng bước

1. \`for name, subject, score in records\` **unpack** từng tuple ba phần tử.
2. \`totals[name] = totals.get(name, 0) + score\` và \`counts[name] = counts.get(name, 0) + 1\`.
3. \`averages = [(name, totals[name] / counts[name]) for name in totals]\` tạo list tuple \`(tên, trung bình)\`.
4. \`averages.sort(key=lambda item: (-item[1], item[0]))\`: trung bình giảm dần, hoà thì tên tăng dần.
5. \`[f"{name}: {avg:.2f}" for name, avg in averages]\` tạo list chuỗi kết quả.

### Lỗi hay gặp

- Định dạng thành chuỗi **trước** rồi mới sắp xếp: chuỗi \`"10.00"\` đứng trước \`"9.50"\` khi so sánh chuỗi.
- Làm tròn trước khi so sánh, khiến hai trung bình khác nhau bị coi là bằng nhau.
- Tính trung bình bằng \`//\`, mất phần thập phân.

### Độ phức tạp

- Thời gian: O(r + s log s) với r bản ghi và s học sinh.
- Bộ nhớ: O(s) cho các dict và list kết quả.`,
    hint: 'Dùng hai dict (tổng điểm, số môn) theo tên; tính trung bình, sort theo (-avg, name) rồi mới định dạng f"{avg:.2f}".',
  },
  {
    id: 'ch5-lis-count',
    chapter: 5,
    title: 'Longest increasing subsequence: length and count',
    difficulty: 'hard',
    statement: `A *strictly increasing subsequence* of a list is obtained by deleting zero or more elements (without reordering the rest) so that each remaining element is strictly larger than the previous one.

Write a function \`lis_count(nums)\` that **returns** a tuple \`(length, count)\`:

- \`length\` is the length of the longest strictly increasing subsequence,
- \`count\` is the number of such longest subsequences. Two subsequences are different if they use different **positions** of the list, even if their values are equal.

Solve it with an iterative dynamic programme (two arrays \`length_at[i]\` and \`count_at[i]\` for subsequences **ending** at position \`i\`).

**Example**

\`\`\`python
print(lis_count([1, 3, 5, 4, 7]))   # (4, 2)   -> 1,3,5,7 and 1,3,4,7
print(lis_count([2, 2, 2, 2, 2]))   # (1, 5)   -> each single element
\`\`\`

**Constraints:** \`1 <= len(nums) <= 120\`.`,
    starterCode: `def lis_count(nums):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'print(lis_count([1, 3, 5, 4, 7]))', expected: '(4, 2)' },
      { code: 'print(lis_count([2, 2, 2, 2, 2]))', expected: '(1, 5)' },
    ],
    hiddenTests: [
      { code: 'print(lis_count([5]))', expected: '(1, 1)' },
      { code: 'print(lis_count([1, 2, 3, 4]))', expected: '(4, 1)' },
      { code: 'print(lis_count([4, 3, 2, 1]))', expected: '(1, 4)' },
      { code: 'print(lis_count([10, 9, 2, 5, 3, 7, 101, 18]))', expected: '(4, 4)' },
      { code: 'print(lis_count([1, 1, 2, 2]))', expected: '(2, 4)' },
      { code: 'print(lis_count([3, 1, 2, 1, 2, 3]))', expected: '(3, 3)' },
      { code: 'print(lis_count(list(range(120))))', expected: '(120, 1)' },
      { code: 'print(lis_count(list(range(120, 0, -1))))', expected: '(1, 120)' },
    ],
    solution: `def lis_count(nums):
    n = len(nums)
    length_at = [1] * n   # longest increasing subsequence ending at i
    count_at = [1] * n    # how many of that length end at i
    for i in range(n):
        for j in range(i):
            if nums[j] < nums[i]:
                if length_at[j] + 1 > length_at[i]:
                    length_at[i] = length_at[j] + 1
                    count_at[i] = count_at[j]
                elif length_at[j] + 1 == length_at[i]:
                    count_at[i] += count_at[j]

    best = max(length_at)
    total = 0
    for i in range(n):
        if length_at[i] == best:
            total += count_at[i]
    return best, total
`,
    explanation: `### Ý tưởng

Quy hoạch động trên hai list: \`length_at[i]\` là độ dài dãy con tăng dài nhất **kết thúc tại i**, \`count_at[i]\` là số dãy con như vậy. Mỗi dãy kết thúc tại i được tạo bằng cách nối \`nums[i]\` vào sau một dãy kết thúc tại j < i với \`nums[j] < nums[i]\`.

### Từng bước

1. \`length_at = [1] * n\`, \`count_at = [1] * n\`: riêng phần tử i đã là một dãy độ dài 1 (dùng \`[1] * n\` với số nguyên là an toàn).
2. Hai vòng \`for i in range(n)\` và \`for j in range(i)\`; chỉ xét khi \`nums[j] < nums[i]\` (tăng **ngặt**).
3. Nếu \`length_at[j] + 1 > length_at[i]\`: tìm được dãy dài hơn, gán \`length_at[i]\` mới và **đặt lại** \`count_at[i] = count_at[j]\`.
4. Nếu \`length_at[j] + 1 == length_at[i]\`: thêm cách mới cùng độ dài, \`count_at[i] += count_at[j]\`.
5. \`best = max(length_at)\`, rồi cộng \`count_at[i]\` của mọi i có \`length_at[i] == best\`.

### Lỗi hay gặp

- Khi tìm thấy độ dài lớn hơn lại cộng dồn \`count_at[i] += ...\` thay vì gán lại.
- Chỉ trả về \`count_at\` của vị trí cuối hoặc của một vị trí có độ dài lớn nhất, quên cộng tất cả.
- Dùng \`<=\` thay vì \`<\`, đếm cả dãy không tăng ngặt (\`[2, 2, 2]\` phải ra \`(1, 3)\`).

### Độ phức tạp

- Thời gian: O(n²), hai vòng lặp lồng nhau.
- Bộ nhớ: O(n) cho hai list.`,
    hint: 'Với mỗi i, xét mọi j < i có nums[j] < nums[i]: nếu length[j]+1 lớn hơn length[i] thì gán lại count[i] = count[j]; nếu bằng thì cộng dồn count[i] += count[j].',
  },
  {
    id: 'ch5-longest-consecutive',
    chapter: 5,
    title: 'Longest run of consecutive values',
    difficulty: 'hard',
    statement: `Write a function \`longest_run(nums)\` that takes an **unsorted** list of integers and finds the longest group of values that form a run of consecutive integers (\`x, x+1, x+2, ...\`) when the list is considered as a **set** (order and duplicates are irrelevant).

**Return** a tuple \`(length, start)\` where \`length\` is the length of the longest run and \`start\` is its smallest value. If several runs have the same maximum length, return the one with the **smallest start**. For an empty list return \`(0, None)\`.

The list can be long (up to 5000 elements), so repeatedly searching a list with \`in\` is too slow: use a \`set\`.

**Example**

\`\`\`python
print(longest_run([100, 4, 200, 1, 3, 2]))   # (4, 1)
print(longest_run([10, 5, 11, 6]))           # (2, 5)
\`\`\`

**Constraints:** \`0 <= len(nums) <= 5000\`; integers may be negative.`,
    starterCode: `def longest_run(nums):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'print(longest_run([100, 4, 200, 1, 3, 2]))', expected: '(4, 1)' },
      { code: 'print(longest_run([10, 5, 11, 6]))', expected: '(2, 5)' },
    ],
    hiddenTests: [
      { code: 'print(longest_run([]))', expected: '(0, None)' },
      { code: 'print(longest_run([5]))', expected: '(1, 5)' },
      { code: 'print(longest_run([1, 2, 3, 10, 11, 12]))', expected: '(3, 1)' },
      { code: 'print(longest_run([9, 1, 4, 7, 3, -1, 0, 5, 8, -1, 6]))', expected: '(7, 3)' },
      { code: 'print(longest_run([7, 7, 7]))', expected: '(1, 7)' },
      { code: 'print(longest_run([-3, -2, -1, 5]))', expected: '(3, -3)' },
      { code: 'print(longest_run(list(range(3000, 0, -1))))', expected: '(3000, 1)' },
      { code: 'print(longest_run(list(range(0, 6000, 2))))', expected: '(1, 0)' },
    ],
    solution: `def longest_run(nums):
    values = set(nums)
    best_len = 0
    best_start = None
    for x in sorted(values):
        if x - 1 in values:
            continue          # x is not the beginning of a run
        length = 1
        while x + length in values:
            length += 1
        if length > best_len:
            best_len = length
            best_start = x
    return best_len, best_start
`,
    explanation: `### Ý tưởng

Đưa mọi số vào một \`set\` để kiểm tra "có mặt hay không" trong O(1). Một số \`x\` là **đầu dãy** nếu \`x - 1\` không có trong set; chỉ từ các đầu dãy ta mới đếm tiếp \`x + 1, x + 2, ...\`. Như vậy mỗi số chỉ được "đi qua" một lần.

### Từng bước

1. \`values = set(nums)\` loại trùng.
2. \`best_len = 0\`, \`best_start = None\` cho trường hợp list rỗng.
3. \`for x in sorted(values)\`: duyệt tăng dần để khi hoà độ dài, dãy có start nhỏ hơn được gặp trước.
4. \`if x - 1 in values: continue\` bỏ qua các số không phải đầu dãy.
5. Vòng \`while x + length in values\` đếm độ dài dãy bắt đầu từ x.
6. Chỉ cập nhật khi \`length > best_len\` (lớn hơn **hẳn**), nên giữ được start nhỏ nhất.

### Lỗi hay gặp

- Đếm từ **mọi** x thay vì chỉ đầu dãy: O(n²) với dãy dài.
- Dùng \`x + 1 in nums\` trên list: mỗi lần \`in\` là O(n), quá chậm.
- Cập nhật khi \`length >= best_len\`, trả về start lớn hơn khi hoà.

### Độ phức tạp

- Thời gian: O(n log n) do \`sorted\`; phần đếm chỉ O(n) vì mỗi số thuộc đúng một dãy.
- Bộ nhớ: O(n) cho set.`,
    hint: 'Chuyển sang set. Chỉ bắt đầu đếm từ những x mà x-1 không có trong set (đầu của một dãy), rồi đếm tiếp x+1, x+2, ... Duyệt x tăng dần và chỉ cập nhật khi dài hơn hẳn để giữ start nhỏ nhất.',
  },
  {
    id: 'ch5-search-docs',
    chapter: 5,
    title: 'Mini search engine',
    difficulty: 'hard',
    statement: `A search engine keeps a list of documents (strings, numbered from 0). Words in a document are separated by whitespace, and word comparison is **case-insensitive** and must match **whole words** (\`"cat"\` does not match \`"category"\`).

Write a function \`search_docs(docs, query)\` that **returns a sorted list of the indices** of all documents that contain **every** word of \`query\` (the query is also split on whitespace). A word may be repeated in the query. If the query contains no words, return an empty list.

Hint: build an *inverted index* — a dictionary that maps each word to the set of document indices containing it — and intersect the sets of the query words.

**Example**

\`\`\`python
docs = ["the cat sat", "the dog sat", "a cat and a dog"]
print(search_docs(docs, "cat"))       # [0, 2]
print(search_docs(docs, "cat dog"))   # [2]
print(search_docs(docs, "bird"))      # []
\`\`\`

**Constraints:** \`0 <= len(docs) <= 200\`; each document has at most 200 words. No punctuation handling is needed.`,
    starterCode: `def search_docs(docs, query):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'docs = ["the cat sat", "the dog sat", "a cat and a dog"]\nprint(search_docs(docs, "cat"))', expected: '[0, 2]' },
      { code: 'docs = ["the cat sat", "the dog sat", "a cat and a dog"]\nprint(search_docs(docs, "cat dog"))', expected: '[2]' },
    ],
    hiddenTests: [
      { code: 'docs = ["the cat sat", "the dog sat", "a cat and a dog"]\nprint(search_docs(docs, "bird"))', expected: '[]' },
      { code: 'docs = ["the cat sat", "the dog sat", "a cat and a dog"]\nprint(search_docs(docs, "the sat"))', expected: '[0, 1]' },
      { code: 'docs = ["the cat sat", "the dog sat", "a cat and a dog"]\nprint(search_docs(docs, ""))', expected: '[]' },
      { code: 'docs = ["the cat sat", "the dog sat", "a cat and a dog"]\nprint(search_docs(docs, "CAT"))', expected: '[0, 2]' },
      { code: 'docs = ["the cat sat", "the dog sat", "a cat and a dog"]\nprint(search_docs(docs, "cat cat"))', expected: '[0, 2]' },
      { code: 'print(search_docs([], "x"))', expected: '[]' },
      { code: 'print(search_docs(["category", "cat"], "cat"))', expected: '[1]' },
      { code: 'docs = ["Hello World", "hello"]\nprint(search_docs(docs, "HELLO"))\nprint(search_docs(docs, "world hello"))', expected: '[0, 1]\n[0]' },
    ],
    solution: `def search_docs(docs, query):
    index = {}
    for i, doc in enumerate(docs):
        for word in doc.lower().split():
            if word not in index:
                index[word] = set()
            index[word].add(i)

    words = query.lower().split()
    if not words:
        return []

    result = None
    for word in words:
        found = index.get(word, set())
        if result is None:
            result = set(found)
        else:
            result &= found
    return sorted(result)
`,
    explanation: `### Ý tưởng

Xây **chỉ mục ngược** (inverted index): dict ánh xạ mỗi từ tới \`set\` các chỉ số tài liệu chứa từ đó. Khi tìm kiếm, tài liệu hợp lệ phải nằm trong set của **mọi** từ truy vấn, tức là **giao** các set.

### Từng bước

1. \`for i, doc in enumerate(docs)\`, rồi \`for word in doc.lower().split()\`: chuẩn hoá chữ thường và tách theo khoảng trắng (khớp nguyên từ).
2. Nếu \`word\` chưa có thì \`index[word] = set()\`, sau đó \`index[word].add(i)\`.
3. \`words = query.lower().split()\`; nếu rỗng thì \`return []\`.
4. \`result = None\`; với mỗi từ, \`found = index.get(word, set())\` (từ không có trong index cho set rỗng). Lần đầu gán \`result = set(found)\` (một **bản sao**), các lần sau \`result &= found\`.
5. \`return sorted(result)\` để có list chỉ số tăng dần.

### Lỗi hay gặp

- Gán \`result = found\` rồi \`result &= ...\`: \`&=\` sửa trực tiếp set trong index (aliasing), làm hỏng các lần tìm sau.
- Dùng \`word in doc\` trên chuỗi: \`"cat"\` khớp nhầm \`"category"\`.
- Khởi tạo \`result = set()\` rồi lấy giao: kết quả luôn rỗng.

### Độ phức tạp

- Thời gian: O(W) để xây index với W tổng số từ, cộng O(q · d) cho q từ truy vấn và d tài liệu khi lấy giao.
- Bộ nhớ: O(W) cho chỉ mục.`,
    hint: 'Xây dict word -> set các chỉ số tài liệu (dùng .lower().split()), rồi lấy giao (&) các set của từng từ trong query; nhớ xử lý query rỗng và từ không có trong index.',
  },
  {
    id: 'ch5-numbered-copies',
    chapter: 5,
    title: 'Numbered copies of a list',
    difficulty: 'easy',
    statement: `Write a function \`numbered_copies(items, n)\` that takes a list of strings \`items\` and an integer \`n\` and **returns** a new list built like this: first every element of \`items\` followed by \`1\`, then every element followed by \`2\`, ..., up to \`n\`. The input list must not be modified. If \`n\` is \`0\` or \`items\` is empty, return an empty list.

**Example**

\`\`\`python
print(numbered_copies(["p", "q"], 5))
# ['p1', 'q1', 'p2', 'q2', 'p3', 'q3', 'p4', 'q4', 'p5', 'q5']
print(numbered_copies(["x"], 3))
# ['x1', 'x2', 'x3']
\`\`\`

**Constraints:** \`0 <= len(items) <= 100\`; \`0 <= n <= 100\`.`,
    starterCode: `def numbered_copies(items, n):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'print(numbered_copies(["p", "q"], 5))', expected: "['p1', 'q1', 'p2', 'q2', 'p3', 'q3', 'p4', 'q4', 'p5', 'q5']" },
      { code: 'print(numbered_copies(["x"], 3))', expected: "['x1', 'x2', 'x3']" },
    ],
    hiddenTests: [
      { code: 'print(numbered_copies(["a", "b", "c"], 1))', expected: "['a1', 'b1', 'c1']" },
      { code: 'print(numbered_copies([], 4))', expected: '[]' },
      { code: 'print(numbered_copies(["p", "q"], 0))', expected: '[]' },
      { code: 'print(numbered_copies(["id", "id"], 2))', expected: "['id1', 'id1', 'id2', 'id2']" },
      { code: 'print(numbered_copies(["s"], 12)[-3:])', expected: "['s10', 's11', 's12']" },
      { code: 'print(len(numbered_copies(["a", "b", "c", "d"], 50)))', expected: '200' },
      { code: 'a = ["m", "n"]\nnumbered_copies(a, 2)\nprint(a)', expected: "['m', 'n']" },
    ],
    solution: `def numbered_copies(items, n):
    result = []
    for i in range(1, n + 1):
        for item in items:
            result.append(item + str(i))
    return result
`,
    explanation: `### Ý tưởng

Kết quả gồm \`n\` "đợt": đợt thứ \`i\` (với \`i = 1..n\`) là toàn bộ \`items\`, mỗi phần tử được nối thêm số \`i\`. Vì thứ tự là *theo đợt trước, theo phần tử sau*, vòng lặp **ngoài** phải chạy theo \`i\`, vòng lặp **trong** chạy theo \`items\`.

### Từng bước

1. \`result = []\` tạo một list mới, rỗng (không đụng tới \`items\`).
2. \`for i in range(1, n + 1)\`: chạy \`i = 1, 2, ..., n\`. Chú ý cận trên \`n + 1\` vì \`range\` không lấy đầu mút phải.
3. \`for item in items\`: với mỗi phần tử, \`item + str(i)\` tạo chuỗi mới như \`'p1'\`, rồi \`result.append(...)\`.
4. \`return result\`. Khi \`n == 0\` hoặc \`items\` rỗng, vòng lặp không chạy lần nào nên kết quả là \`[]\`.

Cách viết gọn bằng comprehension (vòng ngoài viết trước):

\`\`\`python
[item + str(i) for i in range(1, n + 1) for item in items]
\`\`\`

### Lỗi hay gặp

- Đảo thứ tự hai vòng lặp, ra \`['p1', 'p2', ..., 'q1', ...]\` thay vì xen kẽ.
- Viết \`range(n)\` nên số bắt đầu từ \`0\` và thiếu số \`n\`.
- \`item + i\` (cộng chuỗi với số) gây \`TypeError\`; phải dùng \`str(i)\`.

### Độ phức tạp

- Thời gian: O(n · m) với m = \`len(items)\`, vì mỗi chuỗi kết quả được tạo đúng một lần.
- Bộ nhớ: O(n · m) cho list kết quả.`,
    hint: 'Hai vòng lặp lồng nhau: vòng ngoài chạy i từ 1 đến n, vòng trong duyệt items; ghép item + str(i) rồi append vào list kết quả.',
  },
  {
    id: 'ch5-divisible-by-any',
    chapter: 5,
    title: 'Numbers divisible by any divisor',
    difficulty: 'easy',
    statement: `Write a function \`divisible_by_any(xs, ys)\` that **returns** a new list of the numbers in \`xs\` that are divisible by **at least one** element of \`ys\`. Keep the order of \`xs\` and keep duplicates. If \`ys\` is empty, nothing qualifies, so return \`[]\`.

Try to solve it with a list comprehension.

**Example**

\`\`\`python
print(divisible_by_any([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], [3, 4, 5]))
# [3, 4, 5, 6, 8, 9, 10]
print(divisible_by_any([7, 11, 13], [2, 5]))
# []
\`\`\`

**Constraints:** \`0 <= len(xs), len(ys) <= 1000\`; all values are integers (possibly negative or zero in \`xs\`); \`ys\` never contains \`0\`.`,
    starterCode: `def divisible_by_any(xs, ys):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'print(divisible_by_any([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], [3, 4, 5]))', expected: '[3, 4, 5, 6, 8, 9, 10]' },
      { code: 'print(divisible_by_any([7, 11, 13], [2, 5]))', expected: '[]' },
    ],
    hiddenTests: [
      { code: 'print(divisible_by_any([], [2]))', expected: '[]' },
      { code: 'print(divisible_by_any([4, 6, 9], []))', expected: '[]' },
      { code: 'print(divisible_by_any([0, 5, -6, -7], [3]))', expected: '[0, -6]' },
      { code: 'print(divisible_by_any([12, 12, 5], [4, 6]))', expected: '[12, 12]' },
      { code: 'print(divisible_by_any([1, 2, 3], [1]))', expected: '[1, 2, 3]' },
      { code: 'print(divisible_by_any([15, 16, 17, 18, 19, 20], [-5, 9]))', expected: '[15, 18, 20]' },
    ],
    solution: `def divisible_by_any(xs, ys):
    return [x for x in xs if any(x % y == 0 for y in ys)]
`,
    explanation: `### Ý tưởng

Một số \`x\` được giữ lại nếu **tồn tại** một \`y\` trong \`ys\` sao cho \`x % y == 0\`. Hàm có sẵn \`any(...)\` trả về \`True\` ngay khi gặp một giá trị đúng, nên ghép nó vào phần \`if\` của list comprehension là đủ.

### Từng bước

1. \`for x in xs\` duyệt theo đúng thứ tự của \`xs\`, nên thứ tự và phần tử trùng được giữ nguyên.
2. \`any(x % y == 0 for y in ys)\` kiểm tra từng ước \`y\`; dừng sớm khi tìm thấy một ước chia hết.
3. Nếu \`ys\` rỗng, \`any\` của dãy rỗng là \`False\`, nên không số nào được chọn: đúng yêu cầu trả về \`[]\`.
4. Comprehension \`[x for x in xs if ...]\` gom các \`x\` thoả điều kiện vào list mới.

Viết bằng vòng lặp thường cũng được:

\`\`\`python
result = []
for x in xs:
    for y in ys:
        if x % y == 0:
            result.append(x)
            break      # tránh thêm x nhiều lần
\`\`\`

### Lỗi hay gặp

- Quên \`break\` trong cách dùng vòng lặp, khiến \`12\` bị thêm hai lần khi \`ys = [4, 6]\`.
- Dùng \`set\` để lọc, làm mất phần tử trùng và mất thứ tự.
- Nhầm \`all\` với \`any\` (đòi chia hết cho *mọi* ước).

### Độ phức tạp

- Thời gian: O(len(xs) · len(ys)) trong trường hợp xấu nhất, vì mỗi x có thể phải thử hết các y.
- Bộ nhớ: O(len(xs)) cho list kết quả.`,
    hint: 'Với mỗi x, kiểm tra any(x % y == 0 for y in ys); đưa điều kiện đó vào phần if của list comprehension.',
  },
  {
    id: 'ch5-mean-median',
    chapter: 5,
    title: 'Mean and median from input',
    difficulty: 'easy',
    statement: `Write a **program** (not a function) that reads one line from standard input containing one or more integers separated by spaces, and prints their mean and median, each with exactly **2 digits after the decimal point**:

\`\`\`
Mean: <mean>
Median: <median>
\`\`\`

The *median* is the middle value after sorting. If the count of numbers is even, the median is the average of the two middle values.

**Example**

Input:

\`\`\`
2 3 3 4 6 8 9
\`\`\`

Output:

\`\`\`
Mean: 5.00
Median: 4.00
\`\`\`

Input \`5 1 4 2\` gives \`Mean: 3.00\` and \`Median: 3.00\` (sorted: \`1 2 4 5\`, median \`(2 + 4) / 2\`).

**Constraints:** between 1 and 1000 integers; the line may contain extra spaces.`,
    starterCode: `# Read the numbers, then print the mean and the median.
# YOUR CODE HERE
`,
    sampleTests: [
      { code: '', stdin: '2 3 3 4 6 8 9', expected: 'Mean: 5.00\nMedian: 4.00' },
      { code: '', stdin: '5 1 4 2', expected: 'Mean: 3.00\nMedian: 3.00' },
    ],
    hiddenTests: [
      { code: '', stdin: '7', expected: 'Mean: 7.00\nMedian: 7.00' },
      { code: '', stdin: '-3 -1 -2', expected: 'Mean: -2.00\nMedian: -2.00' },
      { code: '', stdin: '10 10 10 10', expected: 'Mean: 10.00\nMedian: 10.00' },
      { code: '', stdin: '1 2', expected: 'Mean: 1.50\nMedian: 1.50' },
      { code: '', stdin: '100 -100 50 0 3', expected: 'Mean: 10.60\nMedian: 3.00' },
      { code: '', stdin: '  4   8 15 16 23 42  ', expected: 'Mean: 18.00\nMedian: 15.50' },
    ],
    solution: `nums = [int(t) for t in input().split()]
nums.sort()
n = len(nums)
mean = sum(nums) / n
if n % 2 == 1:
    median = nums[n // 2]
else:
    median = (nums[n // 2 - 1] + nums[n // 2]) / 2
print(f"Mean: {mean:.2f}")
print(f"Median: {median:.2f}")
`,
    explanation: `### Ý tưởng

Đọc cả dòng, tách thành list số nguyên. Trung bình là \`sum / len\`. Trung vị cần list **đã sắp xếp**: nếu số phần tử lẻ thì lấy phần tử chính giữa, nếu chẵn thì lấy trung bình hai phần tử giữa.

### Từng bước

1. \`input().split()\` tách theo khoảng trắng (bỏ qua mọi khoảng trắng thừa), rồi comprehension \`[int(t) for t in ...]\` đổi từng chuỗi sang số.
2. \`nums.sort()\` sắp xếp tại chỗ (không gán \`nums = nums.sort()\`).
3. \`mean = sum(nums) / n\` dùng phép chia \`/\` nên luôn ra số thực.
4. Với \`n\` lẻ, \`nums[n // 2]\` là phần tử giữa (ví dụ n = 7 thì chỉ số 3). Với \`n\` chẵn, hai phần tử giữa ở chỉ số \`n // 2 - 1\` và \`n // 2\`.
5. In bằng f-string \`f"Mean: {mean:.2f}"\` để có đúng 2 chữ số thập phân.

### Lỗi hay gặp

- Viết \`nums = nums.sort()\`: \`sort()\` trả về \`None\`, dòng sau sẽ lỗi.
- Quên sắp xếp trước khi lấy phần tử giữa.
- Với n chẵn dùng \`nums[n // 2]\` luôn, sai với ví dụ \`5 1 4 2\`.
- Dùng \`split(" ")\` nên gặp chuỗi rỗng khi có nhiều dấu cách liền nhau, \`int("")\` gây \`ValueError\`.

### Độ phức tạp

- Thời gian: O(n log n) do sắp xếp; tính tổng chỉ O(n).
- Bộ nhớ: O(n) cho list số.`,
    hint: 'nums = [int(t) for t in input().split()]; sắp xếp rồi lấy phần tử giữa nums[n // 2] (n lẻ) hoặc trung bình hai phần tử giữa (n chẵn).',
  },
  {
    id: 'ch5-matrix-multiply',
    chapter: 5,
    title: 'Matrix multiplication',
    difficulty: 'medium',
    statement: `A matrix is stored as a list of rows, each row a list of numbers. Write a function \`mat_mul(A, B)\` that **returns** the product \`C = A × B\` as a **new** list of lists, where \`A\` has size \`m × n\`, \`B\` has size \`n × p\`, and

\`\`\`
C[i][j] = A[i][0]*B[0][j] + A[i][1]*B[1][j] + ... + A[i][n-1]*B[n-1][j]
\`\`\`

\`C\` has size \`m × p\`. Each row of \`C\` must be a separate list (changing one cell must not change other rows). Do not modify \`A\` or \`B\`.

**Example**

\`\`\`python
C = mat_mul([[1, 2], [3, 4]], [[5, 6], [7, 8]])
for row in C:
    print(row)
# [19, 22]
# [43, 50]
\`\`\`

**Constraints:** \`1 <= m, n, p <= 30\`; the sizes always match (the number of columns of \`A\` equals the number of rows of \`B\`).`,
    starterCode: `def mat_mul(A, B):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'C = mat_mul([[1, 2], [3, 4]], [[5, 6], [7, 8]])\nfor row in C:\n    print(row)', expected: '[19, 22]\n[43, 50]' },
      { code: 'C = mat_mul([[1, 2, 3]], [[1], [0], [2]])\nfor row in C:\n    print(row)', expected: '[7]' },
    ],
    hiddenTests: [
      { code: 'C = mat_mul([[2]], [[3]])\nfor row in C:\n    print(row)', expected: '[6]' },
      { code: 'C = mat_mul([[1], [2], [3]], [[4, 5]])\nfor row in C:\n    print(row)', expected: '[4, 5]\n[8, 10]\n[12, 15]' },
      { code: 'C = mat_mul([[1, 0], [0, 1]], [[9, -8], [7, 6]])\nfor row in C:\n    print(row)', expected: '[9, -8]\n[7, 6]' },
      { code: 'C = mat_mul([[1, 2, 3], [4, 5, 6]], [[7, 8], [9, 10], [11, 12]])\nfor row in C:\n    print(row)', expected: '[58, 64]\n[139, 154]' },
      { code: 'C = mat_mul([[0, 0], [0, 0]], [[1, 2], [3, 4]])\nC[0][0] = 99\nprint(C)', expected: '[[99, 0], [0, 0]]' },
      { code: 'A = [[1, 2], [3, 4]]\nB = [[1, 1], [1, 1]]\nmat_mul(A, B)\nprint(A, B)', expected: '[[1, 2], [3, 4]] [[1, 1], [1, 1]]' },
      { code: 'n = 30\nI = [[1 if i == j else 0 for j in range(n)] for i in range(n)]\nM = [[i * n + j for j in range(n)] for i in range(n)]\nprint(mat_mul(I, M) == M, mat_mul(M, I) == M)', expected: 'True True' },
    ],
    solution: `def mat_mul(A, B):
    m = len(A)
    n = len(B)
    p = len(B[0])
    C = [[0] * p for _ in range(m)]
    for i in range(m):
        for j in range(p):
            total = 0
            for k in range(n):
                total += A[i][k] * B[k][j]
            C[i][j] = total
    return C
`,
    explanation: `### Ý tưởng

Ô \`C[i][j]\` là tích vô hướng của **hàng i của A** với **cột j của B**. Vậy cần duyệt mọi cặp \`(i, j)\` và với mỗi cặp cộng dồn \`A[i][k] * B[k][j]\` qua mọi \`k\`.

### Từng bước

1. Lấy kích thước: \`m = len(A)\` (số hàng của A), \`n = len(B)\` (số hàng của B, bằng số cột của A), \`p = len(B[0])\` (số cột của B).
2. \`C = [[0] * p for _ in range(m)]\` tạo m hàng **độc lập**, mỗi hàng p số 0.
3. Hai vòng \`for i in range(m)\` và \`for j in range(p)\` chọn ô cần tính.
4. Vòng trong \`for k in range(n)\` cộng dồn \`total += A[i][k] * B[k][j]\`, sau đó gán \`C[i][j] = total\`.
5. Trả về \`C\`; A và B chỉ được đọc nên không bị thay đổi.

### Lỗi hay gặp

- \`C = [[0] * p] * m\` tạo m tham chiếu tới **cùng một hàng**: gán \`C[0][0]\` sẽ đổi luôn mọi hàng.
- Nhầm vai trò kích thước, ví dụ lấy \`p = len(A[0])\`, gây \`IndexError\` khi ma trận không vuông.
- Quên đặt lại \`total = 0\` cho mỗi ô, khiến các ô cộng dồn lẫn nhau.

### Độ phức tạp

- Thời gian: O(m · n · p), ba vòng lặp lồng nhau.
- Bộ nhớ: O(m · p) cho ma trận kết quả.`,
    hint: 'Tạo C bằng [[0] * p for _ in range(m)] (không dùng [[0] * p] * m), rồi ba vòng lặp i, j, k cộng dồn A[i][k] * B[k][j].',
  },
  {
    id: 'ch5-two-sum',
    chapter: 5,
    title: 'Two numbers that add up to a target',
    difficulty: 'medium',
    statement: `Write a function \`two_sum(nums, target)\` that finds two **different positions** \`i < j\` such that \`nums[i] + nums[j] == target\`, and **returns** the tuple \`(i, j)\`. If there are several such pairs, return the one with the **smallest \`j\`**; if there is still a tie, the one with the **smallest \`i\`**. If no pair exists, return \`None\`.

The list can be long (up to 5000 elements), so checking every pair with two nested loops is too slow. Use a dictionary that remembers, for each value already seen, the index where it first appeared.

**Example**

\`\`\`python
print(two_sum([2, 7, 11, 15], 9))   # (0, 1)
print(two_sum([3, 2, 4], 6))        # (1, 2)   (not (0, 0): positions must differ)
print(two_sum([1, 2, 3], 100))      # None
\`\`\`

**Constraints:** \`0 <= len(nums) <= 5000\`; integers may be negative.`,
    starterCode: `def two_sum(nums, target):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'print(two_sum([2, 7, 11, 15], 9))', expected: '(0, 1)' },
      { code: 'print(two_sum([3, 2, 4], 6))', expected: '(1, 2)' },
    ],
    hiddenTests: [
      { code: 'print(two_sum([1, 2, 3], 100))', expected: 'None' },
      { code: 'print(two_sum([], 0))', expected: 'None' },
      { code: 'print(two_sum([5], 10))', expected: 'None' },
      { code: 'print(two_sum([3, 3], 6))', expected: '(0, 1)' },
      { code: 'print(two_sum([1, 4, 1, 4], 5))', expected: '(0, 1)' },
      { code: 'print(two_sum([-1, -2, -3, -4, -5], -8))', expected: '(2, 4)' },
      { code: 'print(two_sum([0, 4, 3, 0], 0))', expected: '(0, 3)' },
      { code: 'print(two_sum([1, 1, 4], 5))', expected: '(0, 2)' },
      { code: 'print(two_sum(list(range(5000)), 9997))', expected: '(4998, 4999)' },
    ],
    solution: `def two_sum(nums, target):
    first_index = {}
    for j, x in enumerate(nums):
        need = target - x
        if need in first_index:
            return (first_index[need], j)
        if x not in first_index:
            first_index[x] = j
    return None
`,
    explanation: `### Ý tưởng

Duyệt \`j\` từ trái sang phải. Tại vị trí \`j\`, số cần tìm là \`need = target - nums[j]\`. Nếu \`need\` đã xuất hiện ở **bên trái** \`j\` thì có ngay một cặp. Một dict \`first_index\` (giá trị → chỉ số xuất hiện đầu tiên) trả lời câu hỏi "đã gặp chưa, ở đâu" trong O(1).

### Từng bước

1. \`first_index = {}\` rỗng lúc đầu.
2. \`for j, x in enumerate(nums)\` lấy cả chỉ số lẫn giá trị.
3. \`need = target - x\`; nếu \`need in first_index\` thì \`return (first_index[need], j)\`. Vì duyệt j tăng dần, cặp tìm được đầu tiên có **j nhỏ nhất**; vì dict giữ chỉ số **đầu tiên**, i cũng nhỏ nhất.
4. Chỉ thêm \`x\` vào dict **sau** khi kiểm tra, và chỉ khi \`x not in first_index\`; nhờ vậy một phần tử không ghép với chính nó, và chỉ số đầu tiên không bị ghi đè.
5. Hết vòng lặp mà không tìm thấy thì \`return None\`.

\`\`\`python
two_sum([3, 2, 4], 6)
# j=0: need 3, chưa có -> lưu {3: 0}
# j=1: need 4, chưa có -> lưu {3: 0, 2: 1}
# j=2: need 2, có ở 1  -> (1, 2)
\`\`\`

### Lỗi hay gặp

- Thêm \`x\` vào dict **trước** khi kiểm tra, nên \`[3, 2, 4]\` với target 6 trả về \`(0, 0)\`.
- Ghi đè \`first_index[x] = j\` mỗi lần gặp lại \`x\`, làm mất chỉ số nhỏ nhất: với \`[1, 1, 4]\` và target 5 sẽ ra \`(1, 2)\` thay vì \`(0, 2)\`.
- Dùng hai vòng lặp lồng nhau: đúng nhưng O(n²), chậm với n lớn, và dễ sai thứ tự ưu tiên nếu duyệt i ngoài, j trong.

### Độ phức tạp

- Thời gian: O(n), mỗi phần tử chỉ được xét một lần với thao tác dict O(1).
- Bộ nhớ: O(n) cho dict.`,
    hint: 'Duyệt j từ trái sang phải; tính need = target - nums[j]; nếu need đã có trong dict thì trả về (dict[need], j); chỉ lưu chỉ số đầu tiên của mỗi giá trị.',
  },
  {
    id: 'ch5-group-anagrams',
    chapter: 5,
    title: 'Group anagrams',
    difficulty: 'medium',
    statement: `Two words are *anagrams* if one can be obtained by rearranging the letters of the other (for example \`"tea"\` and \`"eat"\`). Comparison is **case-sensitive**.

Write a function \`group_anagrams(words)\` that groups the words into anagram classes and **returns** a list of groups (each group is a list of words), arranged so the output is deterministic:

- the words inside each group are sorted alphabetically (duplicates are kept);
- the groups themselves are sorted (Python list ordering, i.e. by their first word, then the next...).

**Example**

\`\`\`python
print(group_anagrams(["eat", "tea", "tan", "ate", "nat", "bat"]))
# [['ate', 'eat', 'tea'], ['bat'], ['nat', 'tan']]
\`\`\`

**Constraints:** \`0 <= len(words) <= 1000\`; each word has at most 20 characters.`,
    starterCode: `def group_anagrams(words):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'print(group_anagrams(["eat", "tea", "tan", "ate", "nat", "bat"]))', expected: "[['ate', 'eat', 'tea'], ['bat'], ['nat', 'tan']]" },
      { code: 'print(group_anagrams(["abc"]))', expected: "[['abc']]" },
    ],
    hiddenTests: [
      { code: 'print(group_anagrams([]))', expected: '[]' },
      { code: 'print(group_anagrams(["listen", "silent", "enlist", "google"]))', expected: "[['enlist', 'listen', 'silent'], ['google']]" },
      { code: 'print(group_anagrams(["a", "b", "a"]))', expected: "[['a', 'a'], ['b']]" },
      { code: 'print(group_anagrams(["ab", "ba", "abc", "cab", "bca", "x"]))', expected: "[['ab', 'ba'], ['abc', 'bca', 'cab'], ['x']]" },
      { code: 'print(group_anagrams(["Tea", "eat"]))', expected: "[['Tea'], ['eat']]" },
      { code: 'print(group_anagrams(["", ""]))', expected: "[['', '']]" },
    ],
    solution: `def group_anagrams(words):
    groups = {}
    for w in words:
        key = "".join(sorted(w))
        if key not in groups:
            groups[key] = []
        groups[key].append(w)
    result = [sorted(g) for g in groups.values()]
    result.sort()
    return result
`,
    explanation: `### Ý tưởng

Sắp xếp các chữ cái của một từ cho ra một "chữ ký": mọi anagram của nhau có cùng chữ ký (\`"tea"\`, \`"eat"\`, \`"ate"\` đều thành \`"aet"\`). Dùng chữ ký làm **khoá dict**, gom từ vào list tương ứng.

### Từng bước

1. \`groups = {}\`: khoá là chữ ký, giá trị là list các từ.
2. Với mỗi \`w\`, \`key = "".join(sorted(w))\`. \`sorted(w)\` trả về list ký tự, \`"".join\` ghép lại thành chuỗi để làm khoá (list không làm khoá được vì không hashable).
3. Nếu khoá chưa có thì tạo \`groups[key] = []\`, rồi \`groups[key].append(w)\`.
4. \`result = [sorted(g) for g in groups.values()]\` sắp xếp từ trong từng nhóm.
5. \`result.sort()\` sắp các nhóm; Python so sánh list theo thứ tự từ điển (phần tử đầu, rồi phần tử tiếp theo).

### Lỗi hay gặp

- Dùng \`sorted(w)\` (một list) trực tiếp làm khoá: \`TypeError: unhashable type: 'list'\`. Cần đổi sang chuỗi hoặc \`tuple(sorted(w))\`.
- Dùng \`set(w)\` làm chữ ký: \`"aab"\` và \`"abb"\` bị coi là anagram.
- Quên sắp xếp trong nhóm hoặc giữa các nhóm nên thứ tự in ra phụ thuộc thứ tự đầu vào.

### Độ phức tạp

- Thời gian: O(N · L log L) với N từ, mỗi từ dài tối đa L (sắp xếp chữ cái), cộng thêm chi phí sắp xếp kết quả.
- Bộ nhớ: O(N · L) cho dict và kết quả.`,
    hint: 'Hai từ là anagram khi "".join(sorted(w)) giống nhau; dùng chuỗi đó làm khoá dict, giá trị là list các từ.',
  },
  {
    id: 'ch5-sort-people',
    chapter: 5,
    title: 'Sort (name, age, score) records',
    difficulty: 'medium',
    statement: `Each record is a tuple \`(name, age, score)\` where \`name\` is a string, \`age\` an integer and \`score\` a float. Write a function \`sort_people(records)\` that **returns a new list** of the records sorted by:

1. \`name\` in **ascending** order (ordinary string comparison, so uppercase letters come before lowercase),
2. then \`age\` in **descending** order,
3. then \`score\` in **descending** order.

The input list must not be modified.

**Example**

\`\`\`python
print(sort_people([("Binh", 20, 8.5), ("An", 19, 7.0), ("Binh", 22, 6.0)]))
# [('An', 19, 7.0), ('Binh', 22, 6.0), ('Binh', 20, 8.5)]
\`\`\`

**Constraints:** \`0 <= len(records) <= 1000\`.`,
    starterCode: `def sort_people(records):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'print(sort_people([("Binh", 20, 8.5), ("An", 19, 7.0), ("Binh", 22, 6.0)]))', expected: "[('An', 19, 7.0), ('Binh', 22, 6.0), ('Binh', 20, 8.5)]" },
      { code: 'print(sort_people([("Lan", 20, 7.5), ("Lan", 20, 9.0), ("Lan", 21, 5.0)]))', expected: "[('Lan', 21, 5.0), ('Lan', 20, 9.0), ('Lan', 20, 7.5)]" },
    ],
    hiddenTests: [
      { code: 'print(sort_people([]))', expected: '[]' },
      { code: 'print(sort_people([("Solo", 30, 1.0)]))', expected: "[('Solo', 30, 1.0)]" },
      { code: 'print(sort_people([("b", 1, 1.0), ("a", 1, 1.0), ("C", 1, 1.0)]))', expected: "[('C', 1, 1.0), ('a', 1, 1.0), ('b', 1, 1.0)]" },
      { code: 'print(sort_people([("x", 18, 9.25), ("x", 18, 9.5), ("x", 25, 0.0), ("w", 99, 0.5)]))', expected: "[('w', 99, 0.5), ('x', 25, 0.0), ('x', 18, 9.5), ('x', 18, 9.25)]" },
      { code: 'r = [("b", 2, 2.0), ("a", 1, 1.0)]\nsort_people(r)\nprint(r)', expected: "[('b', 2, 2.0), ('a', 1, 1.0)]" },
      { code: 'print(sort_people([("Mai", 20, 8.0), ("Mai", 20, 8.0), ("Hoa", 21, 8.0)]))', expected: "[('Hoa', 21, 8.0), ('Mai', 20, 8.0), ('Mai', 20, 8.0)]" },
    ],
    solution: `def sort_people(records):
    return sorted(records, key=lambda r: (r[0], -r[1], -r[2]))
`,
    explanation: `### Ý tưởng

\`sorted\` so sánh các khoá là tuple **theo từng thành phần**: thành phần đầu trước, hoà thì xét thành phần sau. Ta cần tên tăng dần nhưng tuổi và điểm giảm dần, nên dùng khoá \`(name, -age, -score)\`: đổi dấu một số biến thứ tự "giảm dần" thành "tăng dần".

### Từng bước

1. \`lambda r: (r[0], -r[1], -r[2])\` nhận một bản ghi và trả về tuple khoá.
2. \`sorted(records, key=...)\` tạo **list mới**, \`records\` giữ nguyên.
3. Ví dụ hai bản ghi \`("Binh", 22, 6.0)\` và \`("Binh", 20, 8.5)\` có khoá \`("Binh", -22, -6.0)\` và \`("Binh", -20, -8.5)\`; vì \`-22 < -20\` nên người 22 tuổi đứng trước.

### Lỗi hay gặp

- Dùng \`reverse=True\` cho cả list: đảo luôn thứ tự tên.
- Dùng \`records.sort(...)\`: sửa trực tiếp list đầu vào (vi phạm đề) và trả về \`None\`.
- Đổi dấu tên (\`-r[0]\`) không được vì chuỗi không có dấu âm, gây \`TypeError\`.

### Độ phức tạp

- Thời gian: O(n log n) cho sắp xếp.
- Bộ nhớ: O(n) cho list mới và các khoá.`,
    hint: 'sorted(records, key=lambda r: (r[0], -r[1], -r[2])): đổi dấu tuổi và điểm để sắp giảm dần trong khi tên vẫn tăng dần.',
  },
  {
    id: 'ch5-count-inversions',
    chapter: 5,
    title: 'Count inversions',
    difficulty: 'hard',
    statement: `A pair of positions \`(i, j)\` in a list \`a\` is an **inversion** if \`i < j\` and \`a[i] > a[j]\` (equal values are not an inversion). The number of inversions measures how far a list is from being sorted.

Write a function \`count_inversions(nums)\` that **returns** the number of inversions in \`nums\`. The input list must not be modified.

The list can contain up to **10 000** elements, so checking every pair (about 50 million pairs) is too slow. Use *divide and conquer*: split the list in two halves, count the inversions inside each half recursively while sorting it, then count the pairs that cross the two halves while **merging** the sorted halves.

**Example**

\`\`\`python
print(count_inversions([2, 4, 1, 3, 5]))   # 3  -> (2,1), (4,1), (4,3)
print(count_inversions([1, 2, 3]))         # 0
\`\`\`

**Constraints:** \`0 <= len(nums) <= 10000\`.`,
    starterCode: `def count_inversions(nums):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'print(count_inversions([2, 4, 1, 3, 5]))', expected: '3' },
      { code: 'print(count_inversions([1, 2, 3]))', expected: '0' },
    ],
    hiddenTests: [
      { code: 'print(count_inversions([]))', expected: '0' },
      { code: 'print(count_inversions([7]))', expected: '0' },
      { code: 'print(count_inversions([5, 4, 3, 2, 1]))', expected: '10' },
      { code: 'print(count_inversions([2, 2, 2]))', expected: '0' },
      { code: 'print(count_inversions([3, 1, 2, 1]))', expected: '4' },
      { code: 'a = [3, 2, 1]\ncount_inversions(a)\nprint(a)', expected: '[3, 2, 1]' },
      { code: 'print(count_inversions(list(range(10000, 0, -1))))', expected: '49995000' },
      { code: 'print(count_inversions([(i * 37) % 10007 for i in range(10000)]))', expected: '24347637' },
    ],
    solution: `def count_inversions(nums):
    def sort_count(a):
        if len(a) <= 1:
            return a, 0
        mid = len(a) // 2
        left, inv_left = sort_count(a[:mid])
        right, inv_right = sort_count(a[mid:])
        merged = []
        inv = inv_left + inv_right
        i = j = 0
        while i < len(left) and j < len(right):
            if left[i] <= right[j]:
                merged.append(left[i])
                i += 1
            else:
                merged.append(right[j])
                inv += len(left) - i
                j += 1
        merged.extend(left[i:])
        merged.extend(right[j:])
        return merged, inv

    return sort_count(list(nums))[1]
`,
    explanation: `### Ý tưởng

Dựa trên **sắp xếp trộn** (merge sort). Mỗi nghịch thế \`(i, j)\` hoặc nằm gọn trong nửa trái, hoặc gọn trong nửa phải, hoặc "vắt ngang" (i ở trái, j ở phải). Hai loại đầu đếm bằng đệ quy; loại thứ ba đếm được rất nhanh khi trộn hai nửa **đã sắp xếp**.

### Từng bước

1. Hàm trong \`sort_count(a)\` trả về **tuple** \`(list đã sắp xếp, số nghịch thế)\`.
2. Trường hợp cơ sở: \`len(a) <= 1\` thì không có nghịch thế, trả về \`(a, 0)\`.
3. Chia đôi tại \`mid\`, gọi đệ quy cho \`a[:mid]\` và \`a[mid:]\` (lát cắt tạo list mới), nhận \`left, inv_left\` và \`right, inv_right\`.
4. Trộn bằng hai con trỏ \`i\`, \`j\`. Nếu \`left[i] <= right[j]\` thì lấy \`left[i]\` (bằng nhau không phải nghịch thế). Ngược lại \`right[j]\` nhỏ hơn **mọi** phần tử \`left[i:]\` (vì left đã sắp xếp), nên cộng \`inv += len(left) - i\`.
5. Sau vòng \`while\`, nối phần còn dư bằng \`extend\`.
6. Hàm ngoài gọi \`sort_count(list(nums))[1]\`; \`list(nums)\` tạo bản sao nên \`nums\` không bị đổi.

### Lỗi hay gặp

- Dùng \`<\` thay vì \`<=\` khi so sánh: các giá trị bằng nhau bị đếm thành nghịch thế (\`[2, 2, 2]\` phải ra 0).
- Cộng \`1\` thay vì \`len(left) - i\` khi lấy phần tử từ nửa phải.
- Hai vòng lặp lồng nhau O(n²): đúng nhưng quá chậm với 10 000 phần tử.
- Sắp xếp trực tiếp \`nums\` bằng \`nums.sort()\` làm thay đổi dữ liệu của người gọi.

### Độ phức tạp

- Thời gian: O(n log n), mỗi tầng đệ quy trộn tổng cộng n phần tử và có khoảng log n tầng.
- Bộ nhớ: O(n) cho các list tạm khi trộn (độ sâu đệ quy chỉ O(log n)).`,
    hint: 'Khi trộn hai nửa đã sắp xếp left và right: nếu right[j] < left[i] thì right[j] tạo nghịch thế với mọi phần tử còn lại của left, tức cộng thêm len(left) - i.',
  },
  {
    id: 'ch5-sparse-multiply',
    chapter: 5,
    title: 'Sparse matrix multiplication with dicts',
    difficulty: 'hard',
    statement: `A *sparse* matrix has very few non-zero cells, so it is stored as a dictionary whose keys are \`(row, col)\` tuples and whose values are the **non-zero** numbers. Any cell that is not a key equals \`0\`.

Write a function \`sparse_multiply(A, B)\` that **returns** the matrix product \`C = A × B\` in the same format:

\`\`\`
C[(i, j)] = sum of A[(i, k)] * B[(k, j)] over every k
\`\`\`

Only cells whose final value is **non-zero** may appear in the result (if products cancel out to \`0\`, that key must not be present). Do not modify \`A\` or \`B\`.

The matrices can have thousands of rows, so building full lists of lists is not acceptable: work only with the stored entries. Tip: first group the entries of \`B\` by their row.

The tests print \`sorted(C.items())\`, or the dict itself when it is empty.

**Example**

\`\`\`python
A = {(0, 0): 1, (0, 1): 2, (1, 1): 3}
B = {(0, 0): 4, (1, 0): 5, (1, 2): 6}
print(sorted(sparse_multiply(A, B).items()))
# [((0, 0), 14), ((0, 2), 12), ((1, 0), 15), ((1, 2), 18)]
\`\`\`

**Constraints:** at most 5000 entries in each dictionary; indices are non-negative integers below 10 000; values are integers.`,
    starterCode: `def sparse_multiply(A, B):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'A = {(0, 0): 1, (0, 1): 2, (1, 1): 3}\nB = {(0, 0): 4, (1, 0): 5, (1, 2): 6}\nprint(sorted(sparse_multiply(A, B).items()))', expected: '[((0, 0), 14), ((0, 2), 12), ((1, 0), 15), ((1, 2), 18)]' },
      { code: 'print(sorted(sparse_multiply({(0, 0): 2}, {(0, 3): 5}).items()))', expected: '[((0, 3), 10)]' },
    ],
    hiddenTests: [
      { code: 'print(sparse_multiply({}, {(0, 0): 1}))', expected: '{}' },
      { code: 'print(sparse_multiply({(0, 1): 2}, {(0, 0): 3}))', expected: '{}' },
      { code: 'A = {(0, 0): 1, (0, 1): 1}\nB = {(0, 0): 2, (1, 0): -2}\nprint(sparse_multiply(A, B))', expected: '{}' },
      { code: 'A = {(5, 2): -1, (1, 2): 4}\nB = {(2, 7): 3, (2, 0): 1}\nprint(sorted(sparse_multiply(A, B).items()))', expected: '[((1, 0), 4), ((1, 7), 12), ((5, 0), -1), ((5, 7), -3)]' },
      { code: 'A = {(0, 0): 1}\nB = {(0, 0): 1}\nsparse_multiply(A, B)\nprint(A, B)', expected: '{(0, 0): 1} {(0, 0): 1}' },
      { code: 'A = {(i, i): 2 for i in range(2000)}\nB = {(i, (i + 1) % 2000): 3 for i in range(2000)}\nC = sparse_multiply(A, B)\nprint(len(C), C[(0, 1)], C[(1999, 0)])', expected: '2000 6 6' },
      { code: 'A = {(0, 0): 1, (0, 1): 2, (1, 0): 3, (1, 1): 4}\nB = {(0, 0): 5, (0, 1): 6, (1, 0): 7, (1, 1): 8}\nprint(sorted(sparse_multiply(A, B).items()))', expected: '[((0, 0), 19), ((0, 1), 22), ((1, 0), 43), ((1, 1), 50)]' },
    ],
    solution: `def sparse_multiply(A, B):
    rows_of_b = {}
    for (k, j), value in B.items():
        if k not in rows_of_b:
            rows_of_b[k] = []
        rows_of_b[k].append((j, value))

    C = {}
    for (i, k), a in A.items():
        for j, b in rows_of_b.get(k, []):
            C[(i, j)] = C.get((i, j), 0) + a * b

    return {pos: v for pos, v in C.items() if v != 0}
`,
    explanation: `### Ý tưởng

Chỉ các cặp \`A[(i, k)]\` và \`B[(k, j)]\` có **cùng k** mới góp vào tích. Nếu với mỗi ô của A ta lấy được ngay các ô của B nằm ở hàng \`k\`, ta chỉ phải nhân những cặp thực sự khác 0. Vì vậy trước tiên dựng dict \`rows_of_b\`: hàng \`k\` → list các \`(j, giá trị)\`.

### Từng bước

1. Duyệt \`for (k, j), value in B.items()\`: khoá tuple được **unpack** ngay trong vòng for. Thêm \`(j, value)\` vào \`rows_of_b[k]\` (tạo list rỗng nếu chưa có).
2. Duyệt \`for (i, k), a in A.items()\`, rồi \`for j, b in rows_of_b.get(k, [])\`: dùng \`.get(k, [])\` để hàng không tồn tại trong B không gây \`KeyError\`.
3. Cộng dồn \`C[(i, j)] = C.get((i, j), 0) + a * b\`.
4. Cuối cùng \`{pos: v for pos, v in C.items() if v != 0}\` (dict comprehension) loại các ô bị triệt tiêu về 0.

### Lỗi hay gặp

- Dựng ma trận đầy đủ \`[[0] * 10000 for ...]\`: tốn bộ nhớ và thời gian khổng lồ.
- Duyệt mọi cặp (ô của A, ô của B) rồi kiểm tra \`k\` khớp: O(|A| · |B|), chậm với dữ liệu lớn.
- Quên bỏ các ô bằng 0 sau khi cộng (ví dụ \`1·2 + 1·(-2) = 0\`).
- Dùng \`C[(i, j)] += ...\` khi khoá chưa có, gây \`KeyError\`.

### Độ phức tạp

- Thời gian: O(|A| + |B| + số cặp khớp k), vì mỗi phép nhân thực hiện đều đóng góp vào kết quả.
- Bộ nhớ: O(|B| + |C|) cho dict gom hàng và dict kết quả.`,
    hint: 'Gom B theo hàng: rows_of_b[k] = list các (j, giá trị). Với mỗi ô (i, k) của A, nhân với từng (j, b) trong rows_of_b.get(k, []) và cộng dồn vào C[(i, j)]; cuối cùng bỏ các ô bằng 0.',
  },
]
