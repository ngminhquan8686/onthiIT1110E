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
    hint: 'Với mỗi i, xét mọi j < i có nums[j] < nums[i]: nếu length[j]+1 lớn hơn length[i] thì gán lại count[i] = count[j]; nếu bằng thì cộng dồn count[i] += count[j].',
  },
  {
    id: 'ch5-longest-consecutive',
    chapter: 5,
    title: 'Longest run of consecutive values',
    difficulty: 'hard',
    statement: `Write a function \`longest_run(nums)\` that takes an **unsorted** list of integers and finds the longest group of values that form a run of consecutive integers (\`x, x+1, x+2, ...\`) when the list is considered as a **set** (order and duplicates are irrelevant).

**Return** a tuple \`(length, start)\` where \`length\` is the length of the longest run and \`start\` is its smallest value. If several runs have the same maximum length, return the one with the **smallest start**. For an empty list return \`(0, None)\`.

The list can be long (up to 100000 elements), so repeatedly searching a list with \`in\` will be too slow: use a \`set\`.

**Example**

\`\`\`python
print(longest_run([100, 4, 200, 1, 3, 2]))   # (4, 1)
print(longest_run([10, 5, 11, 6]))           # (2, 5)
\`\`\`

**Constraints:** \`0 <= len(nums) <= 100000\`; integers may be negative.`,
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
      { code: 'print(longest_run(list(range(50000, 0, -1))))', expected: '(50000, 1)' },
      { code: 'print(longest_run(list(range(0, 60000, 2))))', expected: '(1, 0)' },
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
    hint: 'Xây dict word -> set các chỉ số tài liệu (dùng .lower().split()), rồi lấy giao (&) các set của từng từ trong query; nhớ xử lý query rỗng và từ không có trong index.',
  },
]
