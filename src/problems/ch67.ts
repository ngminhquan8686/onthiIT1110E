import type { Problem } from './types'

// Python snippet that creates a text file inside the test's working directory.
// JSON string escapes (\n, \", ...) are valid Python string-literal escapes.
const mk = (name: string, text: string): string =>
  `with open(${JSON.stringify(name)}, "w") as f:\n    f.write(${JSON.stringify(text)})\n`

export const ch67: Problem[] = [
  {
    id: 'ch67-count-lines',
    chapter: 67,
    title: 'Count the lines of a file',
    difficulty: 'easy',
    statement: `Write a function \`count_lines(filename)\` that opens the text file called \`filename\` (it is in the current directory) and **returns** the number of lines it contains, as an integer.

* Blank lines count as lines.
* A last line without a trailing newline still counts.
* An empty file has 0 lines.

The file \`notes.txt\` is provided; its content is

\`\`\`
alpha
beta

gamma
\`\`\`

**Example**

\`\`\`python
print(count_lines("notes.txt"))   # 4
\`\`\`

**Constraints:** the file exists and is at most 1000 lines long.`,
    starterCode: `def count_lines(filename):
    # YOUR CODE HERE
    pass
`,
    files: { 'notes.txt': 'alpha\nbeta\n\ngamma\n' },
    sampleTests: [
      { code: 'print(count_lines("notes.txt"))', expected: '4' },
      { code: mk('one.txt', 'hello') + 'print(count_lines("one.txt"))', expected: '1' },
    ],
    hiddenTests: [
      { code: mk('empty.txt', '') + 'print(count_lines("empty.txt"))', expected: '0' },
      { code: mk('a.txt', 'a\n') + 'print(count_lines("a.txt"))', expected: '1' },
      { code: mk('b.txt', 'a\n\n\n') + 'print(count_lines("b.txt"))', expected: '3' },
      { code: mk('c.txt', 'a\nb') + 'print(count_lines("c.txt"))', expected: '2' },
      { code: mk('d.txt', '\n') + 'print(count_lines("d.txt"))', expected: '1' },
      {
        code: mk('big.txt', Array.from({ length: 100 }, (_, i) => `line ${i}`).join('\n') + '\n') + 'print(count_lines("big.txt"))',
        expected: '100',
      },
    ],
    solution: `def count_lines(filename):
    count = 0
    with open(filename) as f:
        for line in f:
            count += 1
    return count
`,
    hint: 'Mở file bằng with open(filename) as f rồi duyệt for line in f, mỗi vòng lặp tăng biến đếm lên 1.',
    explanation: `### Ý tưởng
Một file văn bản là một dãy các dòng. Khi duyệt \`for line in f\`, Python trả về lần lượt từng dòng, kể cả dòng trống và dòng cuối không có \`\\n\`, nên chỉ cần đếm số vòng lặp.

### Từng bước
1. \`count = 0\` khởi tạo biến đếm.
2. \`with open(filename) as f:\` mở file ở chế độ đọc (mặc định \`"r"\`); khối \`with\` tự đóng file khi ra khỏi khối.
3. \`for line in f:\` mỗi vòng nhận một dòng và \`count += 1\`.
4. \`return count\`. File rỗng thì vòng lặp không chạy lần nào nên kết quả là 0.

### Lỗi hay gặp
- Dùng \`f.read().split("\\n")\`: file kết thúc bằng \`\\n\` sinh thêm một phần tử rỗng ở cuối nên đếm dư 1 (file rỗng lại ra 1 thay vì 0). \`splitlines()\` hoặc duyệt từng dòng thì không bị.
- Bỏ qua dòng trống bằng \`if line.strip()\`: đề yêu cầu dòng trống vẫn được tính.
- In kết quả bằng \`print\` thay vì \`return\`.

### Độ phức tạp
- Thời gian: O(n) với n là số ký tự của file, mỗi dòng được đọc đúng một lần.
- Bộ nhớ: O(độ dài một dòng), vì duyệt từng dòng chứ không nạp cả file.
`,
  },
  {
    id: 'ch67-read-or-default',
    chapter: 67,
    title: 'Read a file safely',
    difficulty: 'easy',
    statement: `Write a function \`read_or_default(filename, default)\` that **returns** the whole content of the text file \`filename\` as one string (exactly as stored, including newlines).

If the file does **not exist**, the function must not crash: it returns \`default\` instead. An existing but empty file is *not* missing, so it returns \`""\`.

The file \`greeting.txt\` is provided; it contains the single line \`Hello, file!\` followed by a newline.

**Example**

\`\`\`python
print(repr(read_or_default("greeting.txt", "none")))   # 'Hello, file!\\n'
print(read_or_default("nofile.txt", "MISSING"))        # MISSING
\`\`\`

**Constraints:** use \`try\` / \`except\`; \`default\` can be any value.`,
    starterCode: `def read_or_default(filename, default):
    # YOUR CODE HERE
    pass
`,
    files: { 'greeting.txt': 'Hello, file!\n' },
    sampleTests: [
      { code: 'print(repr(read_or_default("greeting.txt", "none")))', expected: "'Hello, file!\\n'" },
      { code: 'print(read_or_default("nofile.txt", "MISSING"))', expected: 'MISSING' },
    ],
    hiddenTests: [
      { code: mk('empty.txt', '') + 'print(repr(read_or_default("empty.txt", "x")))', expected: "''" },
      { code: 'print(read_or_default("other.txt", None))', expected: 'None' },
      { code: 'print(read_or_default("other.txt", 0) + 1)', expected: '1' },
      { code: mk('m.txt', 'a\nb\n') + 'print(repr(read_or_default("m.txt", "")))', expected: "'a\\nb\\n'" },
      { code: 'print(read_or_default("greeting.txt", "no") == "Hello, file!\\n")', expected: 'True' },
      { code: 'print(len(read_or_default("missing.csv", "zzz")))', expected: '3' },
    ],
    solution: `def read_or_default(filename, default):
    try:
        with open(filename) as f:
            return f.read()
    except FileNotFoundError:
        return default
`,
    hint: 'Đặt open() trong khối try và bắt FileNotFoundError; trong except trả về default.',
    explanation: `### Ý tưởng
Mở file có thể thất bại khi file không tồn tại (\`FileNotFoundError\`). Đặt lệnh mở và đọc trong \`try\`, nếu lỗi thì trả về giá trị mặc định. File rỗng vẫn mở được nên trả về chuỗi rỗng \`""\`.

### Từng bước
1. \`try:\` bao quanh \`with open(filename) as f:\`.
2. \`return f.read()\` trả về toàn bộ nội dung, giữ nguyên các ký tự \`\\n\`. Khối \`with\` vẫn đóng file dù hàm \`return\` ngay bên trong.
3. \`except FileNotFoundError: return default\` xử lý trường hợp file không có.

\`\`\`python
try:
    with open(filename) as f:
        return f.read()
except FileNotFoundError:
    return default
\`\`\`

### Lỗi hay gặp
- Dùng \`except:\` trống: nuốt cả các lỗi khác (ví dụ lỗi đánh máy tên biến), khó tìm bug. Nên bắt đúng \`FileNotFoundError\`.
- Kiểm tra "file rỗng" rồi trả về \`default\`: sai, file rỗng phải trả về \`""\`.
- Đọc bằng \`readlines()\` rồi nối lại bằng \`"".join\` mà quên giữ \`\\n\`, hoặc \`strip()\` nội dung làm mất ký tự xuống dòng.

### Độ phức tạp
- Thời gian: O(n) với n là kích thước file.
- Bộ nhớ: O(n) vì cả nội dung được giữ trong một chuỗi.
`,
  },
  {
    id: 'ch67-circle-math',
    chapter: 67,
    title: 'Circle with the math module',
    difficulty: 'easy',
    statement: `Use the \`math\` module to write a function \`circle_stats(r)\` that takes the radius \`r\` of a circle and **returns** a tuple \`(circumference, area, rounded_up_area)\`:

* \`circumference = 2 * pi * r\` (float)
* \`area = pi * r * r\` (float)
* \`rounded_up_area\` is the area rounded **up** to the next integer (an \`int\`).

Do not round the first two values; the tests print them with exactly 2 digits after the decimal point. Do not print inside the function, and do not type the value of pi by hand.

**Example**

\`\`\`python
c, a, up = circle_stats(1)
print("%.2f %.2f %d" % (c, a, up))   # 6.28 3.14 4
\`\`\`

**Constraints:** \`0 <= r <= 1000\`.`,
    starterCode: `import math


def circle_stats(r):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'c, a, up = circle_stats(1)\nprint("%.2f %.2f %d" % (c, a, up))', expected: '6.28 3.14 4' },
      { code: 'c, a, up = circle_stats(10)\nprint("%.2f %.2f %d" % (c, a, up))', expected: '62.83 314.16 315' },
    ],
    hiddenTests: [
      { code: 'c, a, up = circle_stats(0)\nprint("%.2f %.2f %d" % (c, a, up))', expected: '0.00 0.00 0' },
      { code: 'c, a, up = circle_stats(2.5)\nprint("%.2f %.2f %d" % (c, a, up))', expected: '15.71 19.63 20' },
      { code: 'c, a, up = circle_stats(0.5)\nprint("%.2f %.2f %d" % (c, a, up))', expected: '3.14 0.79 1' },
      { code: 'c, a, up = circle_stats(3)\nprint("%.2f %.2f %d" % (c, a, up))', expected: '18.85 28.27 29' },
      { code: 'c, a, up = circle_stats(7)\nprint("%.2f %.2f %d" % (c, a, up))', expected: '43.98 153.94 154' },
      { code: 'print(type(circle_stats(2)[2]))', expected: "<class 'int'>" },
      { code: 'c, a, up = circle_stats(1000)\nprint("%.2f %.2f %d" % (c, a, up))', expected: '6283.19 3141592.65 3141593' },
    ],
    solution: `import math


def circle_stats(r):
    circumference = 2 * math.pi * r
    area = math.pi * r * r
    return circumference, area, math.ceil(area)
`,
    hint: 'Dùng math.pi và math.ceil(); trả về ba giá trị cách nhau bởi dấu phẩy.',
    explanation: `### Ý tưởng
Module \`math\` cung cấp hằng số \`math.pi\` và hàm \`math.ceil\` (làm tròn lên). Chỉ cần áp dụng công thức rồi trả về ba giá trị dưới dạng tuple.

### Từng bước
1. \`import math\` ở đầu file để dùng được \`math.pi\`, \`math.ceil\`.
2. \`circumference = 2 * math.pi * r\` và \`area = math.pi * r * r\`, giữ nguyên kiểu float, không làm tròn.
3. \`return circumference, area, math.ceil(area)\`: dấu phẩy tạo ra một tuple 3 phần tử; \`math.ceil\` trả về \`int\`.

### Lỗi hay gặp
- Gõ tay \`3.14\` thay vì \`math.pi\`: kết quả lệch ở chữ số thứ hai với bán kính lớn (ví dụ r = 1000).
- Dùng \`round(area)\` hoặc \`int(area)\` thay cho \`math.ceil\`: \`round\` làm tròn gần nhất, \`int\` cắt bỏ phần thập phân, đều không phải "làm tròn lên".
- Làm tròn sẵn hai giá trị đầu bằng \`round(..., 2)\` rồi mới tính \`ceil\`, hoặc \`print\` bên trong hàm.

### Độ phức tạp
- Thời gian: O(1), chỉ vài phép tính.
- Bộ nhớ: O(1).
`,
  },
  {
    id: 'ch67-write-numbered',
    chapter: 67,
    title: 'Write numbered lines to a file',
    difficulty: 'easy',
    statement: `Write a function \`write_numbered(lines, filename)\` that **writes** the strings of the list \`lines\` to the text file \`filename\`, one per line, each prefixed with its 1-based position, a colon and a space:

\`\`\`
1: first text
2: second text
\`\`\`

Every line, including the last, ends with a newline character \`\\n\`. If the file already exists (for example the provided \`old.txt\`) its old content is **replaced**. The function returns the number of lines written (an \`int\`); with an empty list the file is created empty and 0 is returned.

**Example**

\`\`\`python
n = write_numbered(["red", "green"], "colors.txt")
print(n)                              # 2
print(repr(open("colors.txt").read()))  # '1: red\\n2: green\\n'
\`\`\`

**Constraints:** \`0 <= len(lines) <= 1000\`; the strings contain no newline characters.`,
    starterCode: `def write_numbered(lines, filename):
    # YOUR CODE HERE
    pass
`,
    files: { 'old.txt': 'old stuff that must disappear\nmore old stuff\n' },
    sampleTests: [
      {
        code: 'n = write_numbered(["red", "green"], "colors.txt")\nprint(n)\nprint(repr(open("colors.txt").read()))',
        expected: "2\n'1: red\\n2: green\\n'",
      },
      {
        code: 'write_numbered(["x"], "old.txt")\nprint(repr(open("old.txt").read()))',
        expected: "'1: x\\n'",
      },
    ],
    hiddenTests: [
      {
        code: 'print(write_numbered([], "e.txt"))\nprint(repr(open("e.txt").read()))',
        expected: "0\n''",
      },
      {
        code: 'write_numbered(["a", "", "c"], "t.txt")\nprint(open("t.txt").read().splitlines())',
        expected: "['1: a', '2: ', '3: c']",
      },
      {
        code: 'write_numbered(["only"], "one.txt")\nprint(repr(open("one.txt").read()))',
        expected: "'1: only\\n'",
      },
      {
        code: 'write_numbered(["q"] * 12, "twelve.txt")\nprint(open("twelve.txt").read().splitlines()[-1])',
        expected: '12: q',
      },
      {
        code: 'write_numbered(["a", "b"], "same.txt")\nprint(write_numbered(["z"], "same.txt"))\nprint(repr(open("same.txt").read()))',
        expected: "1\n'1: z\\n'",
      },
      {
        code: 'items = ["p", "q"]\nwrite_numbered(items, "keep.txt")\nprint(items)',
        expected: "['p', 'q']",
      },
    ],
    solution: `def write_numbered(lines, filename):
    with open(filename, "w") as f:
        for i, text in enumerate(lines, 1):
            f.write(str(i) + ": " + text + "\\n")
    return len(lines)
`,
    hint: 'Mở file ở chế độ "w" (tự ghi đè), dùng enumerate(lines, 1) để lấy số thứ tự và nhớ thêm "\\n" sau mỗi dòng.',
    explanation: `### Ý tưởng
Mở file ở chế độ \`"w"\`: file được tạo mới hoặc bị xoá sạch nội dung cũ. Sau đó ghi từng phần tử kèm số thứ tự lấy từ \`enumerate(lines, 1)\`.

### Từng bước
1. \`with open(filename, "w") as f:\` mở để ghi, tự ghi đè file cũ (ví dụ \`old.txt\`).
2. \`for i, text in enumerate(lines, 1):\` cho cặp (số thứ tự bắt đầu từ 1, chuỗi).
3. \`f.write(str(i) + ": " + text + "\\n")\`: \`write\` chỉ nhận chuỗi nên phải \`str(i)\`, và phải tự thêm \`\\n\`.
4. \`return len(lines)\`; với list rỗng file vẫn được tạo (rỗng) và trả về 0.

### Lỗi hay gặp
- Dùng chế độ \`"a"\`: nội dung cũ của \`old.txt\` không bị xoá.
- Quên \`"\\n"\` vì nghĩ \`write\` tự xuống dòng như \`print\`: mọi dòng dính liền nhau.
- \`f.write(i)\` với \`i\` là số gây \`TypeError\`; phải đổi sang chuỗi.
- Dùng \`"\\n".join(...)\` rồi quên \`\\n\` ở dòng cuối.

### Độ phức tạp
- Thời gian: O(tổng độ dài các chuỗi).
- Bộ nhớ: O(1) ngoài dữ liệu vào, vì ghi lần lượt từng dòng.
`,
  },
  {
    id: 'ch67-find-lines',
    chapter: 67,
    title: 'Search a file for a word',
    difficulty: 'medium',
    statement: `Write a function \`find_lines(filename, word)\` that searches the text file \`filename\` and **returns** a list of tuples \`(line_number, text)\` for every line that **contains** \`word\` as a substring. The search ignores upper/lower case.

* \`line_number\` starts at 1.
* \`text\` is the line exactly as stored, but without the trailing newline character (other whitespace is kept).
* The tuples are in file order. If nothing matches, return an empty list.
* If the file does **not exist**, return an empty list as well (do not crash).

The file \`story.txt\` is provided:

\`\`\`
The quick brown fox
jumps over the lazy dog.

The DOG barks; the fox runs away.
Nothing here.
\`\`\`

**Example**

\`\`\`python
print(find_lines("story.txt", "fox"))
# [(1, 'The quick brown fox'), (4, 'The DOG barks; the fox runs away.')]
\`\`\`

**Constraints:** \`word\` is a non-empty string.`,
    starterCode: `def find_lines(filename, word):
    # YOUR CODE HERE
    pass
`,
    files: { 'story.txt': 'The quick brown fox\njumps over the lazy dog.\n\nThe DOG barks; the fox runs away.\nNothing here.\n' },
    sampleTests: [
      {
        code: 'print(find_lines("story.txt", "fox"))',
        expected: "[(1, 'The quick brown fox'), (4, 'The DOG barks; the fox runs away.')]",
      },
      { code: 'print(find_lines("story.txt", "cat"))', expected: '[]' },
    ],
    hiddenTests: [
      {
        code: 'print(find_lines("story.txt", "dog"))',
        expected: "[(2, 'jumps over the lazy dog.'), (4, 'The DOG barks; the fox runs away.')]",
      },
      {
        code: 'print(find_lines("story.txt", "the"))',
        expected: "[(1, 'The quick brown fox'), (2, 'jumps over the lazy dog.'), (4, 'The DOG barks; the fox runs away.')]",
      },
      { code: 'print(find_lines("story.txt", "AWAY"))', expected: "[(4, 'The DOG barks; the fox runs away.')]" },
      { code: 'print(find_lines("story.txt", "nothing"))', expected: "[(5, 'Nothing here.')]" },
      { code: 'print(find_lines("missing.txt", "a"))', expected: '[]' },
      {
        code: mk('ind.txt', '  indented line\nplain\n\tTab line') + 'print(find_lines("ind.txt", "line"))',
        expected: "[(1, '  indented line'), (3, '\\tTab line')]",
      },
      { code: mk('e.txt', '') + 'print(find_lines("e.txt", "x"))', expected: '[]' },
      { code: 'print(find_lines("story.txt", "e")[-1][0])', expected: '5' },
    ],
    solution: `def find_lines(filename, word):
    result = []
    word = word.lower()
    try:
        with open(filename) as f:
            for number, line in enumerate(f, 1):
                text = line.rstrip("\\n")
                if word in text.lower():
                    result.append((number, text))
    except FileNotFoundError:
        return []
    return result
`,
    hint: 'Duyệt file với enumerate(f, 1), so sánh word.lower() in line.lower(), dùng line.rstrip("\\n") để bỏ ký tự xuống dòng; bọc cả khối open trong try/except FileNotFoundError.',
    explanation: `### Ý tưởng
Duyệt file từng dòng kèm số dòng, so sánh không phân biệt hoa thường bằng cách đưa cả từ cần tìm và dòng về chữ thường. File không tồn tại thì trả về list rỗng.

### Từng bước
1. \`word = word.lower()\` một lần trước vòng lặp.
2. \`try:\` + \`with open(filename) as f:\`; \`except FileNotFoundError: return []\`.
3. \`for number, line in enumerate(f, 1):\` lấy số dòng bắt đầu từ 1.
4. \`text = line.rstrip("\\n")\` chỉ bỏ ký tự xuống dòng, giữ lại khoảng trắng và tab đầu dòng.
5. \`if word in text.lower():\` thì \`result.append((number, text))\`, lưu bản gốc (chưa đổi chữ thường).

### Lỗi hay gặp
- Dùng \`line.strip()\`: xoá luôn khoảng trắng/tab đầu dòng nên sai với dòng \`"  indented line"\`.
- Lưu \`text.lower()\` vào kết quả thay vì dòng gốc.
- Đếm dòng từ 0, hoặc bỏ qua dòng trống làm lệch số dòng.

### Độ phức tạp
- Thời gian: O(n · m) trong trường hợp xấu, n là số ký tự file và m là độ dài \`word\` (phép \`in\` trên chuỗi).
- Bộ nhớ: O(k) cho k dòng khớp.
`,
  },
  {
    id: 'ch67-grade-report',
    chapter: 67,
    title: 'Grade report from a CSV file',
    difficulty: 'medium',
    statement: `A teacher keeps marks in a comma-separated text file. The first line is a header (\`name\` followed by the subject names); every other line holds a student name and one mark per subject. Do **not** use the \`csv\` module: split the lines yourself.

Write a function \`grade_report(filename)\` that **returns** a list of tuples \`(name, average)\`, where \`average\` is the arithmetic mean (float) of all marks of that student. The list is sorted by \`average\` **descending**; students with equal averages are ordered by \`name\` alphabetically.

Details:

* Blank lines (also lines with only spaces) are ignored.
* Spaces around names and marks must be stripped.
* The number of subject columns can differ between files, but all rows of one file have the same number of marks. Marks are integers.
* If the file does **not exist**, return \`None\`. If it has only a header (or is empty), return an empty list.

The file \`grades.csv\` is provided:

\`\`\`
name,math,physics,chemistry
An,8,7,9
Binh,6,6,7
Chi,10,9,9

Dung,5,8,6
\`\`\`

**Example**

\`\`\`python
for name, avg in grade_report("grades.csv"):
    print(name, "%.2f" % avg)
# Chi 9.33
# An 8.00
# Binh 6.33
# Dung 6.33
\`\`\`

**Constraints:** at most 200 students; the tests print averages with exactly 2 digits after the decimal point.`,
    starterCode: `def grade_report(filename):
    # YOUR CODE HERE
    pass
`,
    files: { 'grades.csv': 'name,math,physics,chemistry\nAn,8,7,9\nBinh,6,6,7\nChi,10,9,9\n\nDung,5,8,6\n' },
    sampleTests: [
      {
        code: 'for name, avg in grade_report("grades.csv"):\n    print(name, "%.2f" % avg)',
        expected: 'Chi 9.33\nAn 8.00\nBinh 6.33\nDung 6.33',
      },
      { code: 'print(grade_report("nofile.csv"))', expected: 'None' },
    ],
    hiddenTests: [
      { code: 'print(grade_report("grades.csv")[0][0], len(grade_report("grades.csv")))', expected: 'Chi 4' },
      {
        code: mk('one.csv', 'name,score\nLan,7\nMinh,9\nHoa,7\n') +
          'for n, a in grade_report("one.csv"):\n    print(n, "%.1f" % a)',
        expected: 'Minh 9.0\nHoa 7.0\nLan 7.0',
      },
      {
        code: mk('sp.csv', 'name , m1 , m2\n An , 5 , 6 \n   \nBo,10 ,  9\n') +
          'print(grade_report("sp.csv"))',
        expected: "[('Bo', 9.5), ('An', 5.5)]",
      },
      { code: mk('h.csv', 'name,math\n') + 'print(grade_report("h.csv"))', expected: '[]' },
      { code: mk('e.csv', '') + 'print(grade_report("e.csv"))', expected: '[]' },
      {
        code: mk('t.csv', 'name,a,b\nZed,5,5\nAmy,4,6\nBob,5,5\n') +
          'print([n for n, a in grade_report("t.csv")])',
        expected: "['Amy', 'Bob', 'Zed']",
      },
      {
        code: mk('nolast.csv', 'name,a\nX,1\nY,3') + 'print(grade_report("nolast.csv"))',
        expected: "[('Y', 3.0), ('X', 1.0)]",
      },
    ],
    solution: `def grade_report(filename):
    try:
        with open(filename) as f:
            lines = f.read().splitlines()
    except FileNotFoundError:
        return None

    report = []
    for line in lines[1:]:          # lines[0] is the header
        if line.strip() == "":
            continue
        parts = [p.strip() for p in line.split(",")]
        name = parts[0]
        marks = [int(p) for p in parts[1:]]
        report.append((name, sum(marks) / len(marks)))

    report.sort(key=lambda t: (-t[1], t[0]))
    return report
`,
    hint: 'Đọc các dòng, bỏ dòng đầu và dòng trống, line.split(",") rồi strip từng phần; sắp xếp bằng sort(key=lambda t: (-t[1], t[0])).',
    explanation: `### Ý tưởng
Đọc tất cả các dòng, bỏ dòng tiêu đề và dòng trống, tách mỗi dòng theo dấu phẩy để lấy tên và điểm, tính trung bình, cuối cùng sắp xếp theo khoá kép (điểm giảm dần, tên tăng dần).

### Từng bước
1. \`try: ... f.read().splitlines()\`; \`except FileNotFoundError: return None\`. \`splitlines()\` bỏ sẵn \`\\n\` và không tạo phần tử rỗng ở cuối.
2. \`for line in lines[1:]:\` bỏ dòng tiêu đề; \`if line.strip() == "": continue\` bỏ dòng trống hoặc chỉ có dấu cách.
3. \`parts = [p.strip() for p in line.split(",")]\` tách và xoá khoảng trắng từng ô.
4. \`name = parts[0]\`, \`marks = [int(p) for p in parts[1:]]\`, rồi thêm \`(name, sum(marks) / len(marks))\`.
5. \`report.sort(key=lambda t: (-t[1], t[0]))\`: đổi dấu điểm để có thứ tự giảm dần, hoà thì so tên.

### Lỗi hay gặp
- Quên bỏ dòng tiêu đề: \`int("math")\` gây \`ValueError\`.
- Không \`strip()\` từng ô: \`int(" 6 ")\` vẫn chạy nhưng tên \`" An "\` sẽ sai.
- Sắp xếp bằng \`reverse=True\`: tên cũng bị đảo ngược khi điểm bằng nhau.
- File chỉ có tiêu đề hoặc rỗng phải trả về \`[]\`, không phải \`None\`.

### Độ phức tạp
- Thời gian: O(n log n) cho n học sinh (bước sắp xếp), cộng O(kích thước file) để đọc.
- Bộ nhớ: O(n) cho danh sách các dòng và kết quả.
`,
  },
  {
    id: 'ch67-json-restock',
    chapter: 67,
    title: 'Inventory in JSON',
    difficulty: 'medium',
    statement: `A shop stores its stock in a JSON file with this layout:

\`\`\`json
{"items": [{"name": "pen", "price": 1.5, "qty": 10}, ...]}
\`\`\`

Write a function \`restock_report(filename, threshold)\` using the \`json\` module that

1. reads the inventory from \`filename\`;
2. writes a new file called **\`low_stock.json\`** (replacing it if it exists) that contains a JSON object \`{"threshold": threshold, "items": [...]}\`, where \`items\` is the **alphabetically sorted** list of names of all products whose \`qty\` is **strictly less** than \`threshold\`;
3. **returns** the total value of the whole stock, \`sum(price * qty)\` over all items, as a float.

The file \`inventory.json\` is provided with these items (name, price, qty): pen 1.5 x 10, ruler 2.0 x 3, glue 0.75 x 4, notebook 3.2 x 20, eraser 0.5 x 5. Its total value is 90.5.

**Example**

\`\`\`python
total = restock_report("inventory.json", 5)
print("%.2f" % total)                    # 90.50
print(json.load(open("low_stock.json")))
# {'threshold': 5, 'items': ['glue', 'ruler']}
\`\`\`

**Constraints:** the input file exists and is valid; the tests print the total with exactly 2 digits after the decimal point.`,
    starterCode: `import json


def restock_report(filename, threshold):
    # YOUR CODE HERE
    pass
`,
    files: {
      'inventory.json':
        '{"items": [{"name": "pen", "price": 1.5, "qty": 10}, {"name": "ruler", "price": 2.0, "qty": 3}, {"name": "glue", "price": 0.75, "qty": 4}, {"name": "notebook", "price": 3.2, "qty": 20}, {"name": "eraser", "price": 0.5, "qty": 5}]}',
    },
    sampleTests: [
      {
        code: 'import json\ntotal = restock_report("inventory.json", 5)\nprint("%.2f" % total)\nd = json.load(open("low_stock.json"))\nprint(d["threshold"], d["items"])',
        expected: "90.50\n5 ['glue', 'ruler']",
      },
      {
        code: 'import json\nrestock_report("inventory.json", 10)\nprint(json.load(open("low_stock.json"))["items"])',
        expected: "['eraser', 'glue', 'ruler']",
      },
    ],
    hiddenTests: [
      {
        code: 'import json\nrestock_report("inventory.json", 0)\nd = json.load(open("low_stock.json"))\nprint(d["threshold"], d["items"])',
        expected: '0 []',
      },
      {
        code: 'import json\nrestock_report("inventory.json", 100)\nprint(json.load(open("low_stock.json"))["items"])',
        expected: "['eraser', 'glue', 'notebook', 'pen', 'ruler']",
      },
      {
        code: 'import json\nrestock_report("inventory.json", 4)\nprint(json.load(open("low_stock.json"))["items"])',
        expected: "['ruler']",
      },
      {
        code: mk('none.json', '{"items": []}') +
          'import json\nprint("%.2f" % restock_report("none.json", 3))\nd = json.load(open("low_stock.json"))\nprint(d["threshold"], d["items"])',
        expected: '0.00\n3 []',
      },
      {
        code: mk('two.json', '{"items": [{"name": "b", "price": 10, "qty": 2}, {"name": "a", "price": 0.25, "qty": 1}]}') +
          'import json\nt = restock_report("two.json", 3)\nprint(t)\nprint(json.load(open("low_stock.json"))["items"])',
        expected: "20.25\n['a', 'b']",
      },
      {
        code: 'import json\nrestock_report("inventory.json", 5)\nrestock_report("inventory.json", 4)\nd = json.load(open("low_stock.json"))\nprint(d["threshold"], d["items"])',
        expected: "4 ['ruler']",
      },
      {
        code: 'restock_report("inventory.json", 5)\nprint(open("low_stock.json").read().lstrip()[0])',
        expected: '{',
      },
    ],
    solution: `import json


def restock_report(filename, threshold):
    with open(filename) as f:
        data = json.load(f)

    total = 0
    low = []
    for item in data["items"]:
        total += item["price"] * item["qty"]
        if item["qty"] < threshold:
            low.append(item["name"])
    low.sort()

    with open("low_stock.json", "w") as out:
        json.dump({"threshold": threshold, "items": low}, out)
    return total
`,
    hint: 'json.load(f) trả về dict/list Python; dùng json.dump(obj, out_file) để ghi. Nhớ sort danh sách tên trước khi ghi.',
    explanation: `### Ý tưởng
\`json.load\` biến file JSON thành dict/list của Python. Duyệt danh sách mặt hàng một lần để vừa cộng tổng giá trị, vừa gom tên các mặt hàng sắp hết, rồi ghi kết quả ra file mới bằng \`json.dump\`.

### Từng bước
1. \`with open(filename) as f: data = json.load(f)\`.
2. \`total = 0\`, \`low = []\`; \`for item in data["items"]:\` cộng \`item["price"] * item["qty"]\`.
3. \`if item["qty"] < threshold:\` (nhỏ hơn hẳn) thì thêm \`item["name"]\` vào \`low\`.
4. \`low.sort()\` sắp xếp tên theo thứ tự chữ cái.
5. \`with open("low_stock.json", "w") as out: json.dump({...}, out)\` ghi đè file cũ.
6. \`return total\`.

### Lỗi hay gặp
- Nhầm \`json.dump\` (ghi vào file) với \`json.dumps\` (trả về chuỗi); hoặc \`json.load\` với \`json.loads\`.
- Dùng \`<=\` thay vì \`<\` khi so với ngưỡng.
- Ghi file bằng \`str(dict)\`: ra dấu nháy đơn, không phải JSON hợp lệ.
- Quên sắp xếp danh sách tên trước khi ghi.

### Độ phức tạp
- Thời gian: O(n log n) với n mặt hàng (do sắp xếp tên).
- Bộ nhớ: O(n) cho dữ liệu đọc vào.
`,
  },
  {
    id: 'ch67-median-main',
    chapter: 67,
    title: 'A script with a main block',
    difficulty: 'medium',
    statement: `Write a small program made of **a function and a main block**.

1. Define \`median(nums)\` that **returns** the median of a list of numbers as a float: sort the numbers, take the middle one, or the mean of the two middle ones when the length is even. For an empty list return \`None\`.
2. At the bottom of the file, add an \`if __name__ == "__main__":\` block. When the program is run as a script it reads from standard input:
   * the first line: an integer \`n\`;
   * the second line: \`n\` integers separated by spaces (this line may be empty or missing when \`n = 0\`).

   It prints \`Median: X\` where \`X\` is the median with exactly **1 digit** after the decimal point, or prints \`No data\` when \`n = 0\`.

Each test runs your file as a script with the given standard input, then runs extra test code that calls \`median\` directly; its output appears after your program's output. Keep \`median\` free of \`input()\` and \`print()\`.

**Example** (standard input, then output)

\`\`\`
5
3 1 2 5 4
\`\`\`
\`\`\`
Median: 3.0
\`\`\`

**Constraints:** \`0 <= n <= 1000\`; integers may be negative.`,
    starterCode: `def median(nums):
    # YOUR CODE HERE
    pass


if __name__ == "__main__":
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'print(median([1, 2]))', stdin: '5\n3 1 2 5 4\n', expected: 'Median: 3.0\n1.5' },
      { code: 'print(median([7]))', stdin: '4\n10 20 30 40\n', expected: 'Median: 25.0\n7.0' },
    ],
    hiddenTests: [
      { code: 'print(median([]))', stdin: '0\n', expected: 'No data\nNone' },
      { code: 'print(median([5, 1, 3]))', stdin: '1\n-7\n', expected: 'Median: -7.0\n3.0' },
      { code: 'print(median([4, 2, 8, 6]))', stdin: '0\n\n', expected: 'No data\n5.0' },
      { code: 'print(median([-1, -2]))', stdin: '2\n9 1\n', expected: 'Median: 5.0\n-1.5' },
      { code: 'print(median([2, 2, 2]))', stdin: '6\n6 5 4 3 2 1\n', expected: 'Median: 3.5\n2.0' },
      {
        code: 'a = [3, 1, 2]\nmedian(a)\nprint(a)',
        stdin: '3\n100 -100 0\n',
        expected: 'Median: 0.0\n[3, 1, 2]',
      },
    ],
    solution: `def median(nums):
    if not nums:
        return None
    s = sorted(nums)
    mid = len(s) // 2
    if len(s) % 2 == 1:
        return float(s[mid])
    return (s[mid - 1] + s[mid]) / 2


if __name__ == "__main__":
    n = int(input())
    if n == 0:
        print("No data")
    else:
        values = [int(x) for x in input().split()]
        print("Median: %.1f" % median(values))
`,
    hint: 'Dùng sorted() (không sort tại chỗ để không đổi list gốc); trong khối main đọc n bằng int(input()), chỉ đọc dòng thứ hai khi n > 0.',
    explanation: `### Ý tưởng
Tách phần tính toán (hàm \`median\`) khỏi phần nhập/xuất (khối \`if __name__ == "__main__":\`). Khi file được chạy trực tiếp, \`__name__\` là \`"__main__"\` nên khối này chạy; khi được \`import\`, khối này bị bỏ qua.

### Từng bước
1. \`if not nums: return None\` xử lý list rỗng.
2. \`s = sorted(nums)\` tạo bản sao đã sắp xếp, không làm thay đổi list gốc.
3. \`mid = len(s) // 2\`; số phần tử lẻ thì \`return float(s[mid])\`, chẵn thì \`return (s[mid - 1] + s[mid]) / 2\`.
4. Trong khối main: \`n = int(input())\`; nếu \`n == 0\` in \`No data\` (không đọc dòng thứ hai vì có thể không tồn tại).
5. Ngược lại đọc \`values = [int(x) for x in input().split()]\` và in \`"Median: %.1f" % median(values)\`.

### Lỗi hay gặp
- Dùng \`nums.sort()\`: sắp xếp tại chỗ làm thay đổi list của người gọi.
- Đọc dòng thứ hai khi \`n == 0\`: \`input()\` gặp hết dữ liệu gây \`EOFError\`.
- Đặt \`input()\`/\`print()\` trong \`median\`, hoặc viết code nhập liệu ngoài khối main.
- Quên \`float(...)\` khi số phần tử lẻ nên trả về \`int\`.

### Độ phức tạp
- Thời gian: O(n log n) do sắp xếp.
- Bộ nhớ: O(n) cho bản sao đã sắp xếp.
`,
  },
  {
    id: 'ch67-dice-seed',
    chapter: 67,
    title: 'Two-dice simulation with a seed',
    difficulty: 'medium',
    statement: `Use the \`random\` module to write a function \`roll_stats(n, seed)\` that simulates rolling **two fair six-sided dice** \`n\` times.

* First call \`random.seed(seed)\`, so the same \`seed\` always produces the same result.
* Each roll adds two independent die values (each in 1..6). Use \`random.randint(1, 6)\` for each die.
* **Return** a dictionary that maps each sum that actually occurred (2..12) to the number of times it occurred. Sums that never occurred are not in the dictionary. For \`n = 0\` the result is an empty dictionary.

The checker only tests properties that do not depend on the exact random numbers (total count, valid keys, reproducibility).

**Example**

\`\`\`python
d = roll_stats(1000, 42)
print(sum(d.values()))                  # 1000
print(roll_stats(20, 5) == roll_stats(20, 5))   # True
\`\`\`

**Constraints:** \`0 <= n <= 100000\`; \`seed\` is an integer.`,
    starterCode: `import random


def roll_stats(n, seed):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'd = roll_stats(1000, 42)\nprint(sum(d.values()))', expected: '1000' },
      { code: 'print(roll_stats(20, 5) == roll_stats(20, 5))', expected: 'True' },
    ],
    hiddenTests: [
      { code: 'print(roll_stats(0, 1))', expected: '{}' },
      { code: 'd = roll_stats(1, 3)\nprint(len(d), list(d.values()))', expected: '1 [1]' },
      { code: 'd = roll_stats(500, 9)\nprint(all(2 <= k <= 12 for k in d))', expected: 'True' },
      { code: 'print(roll_stats(50, 7) == roll_stats(50, 8))', expected: 'False' },
      { code: 'd = roll_stats(60000, 1)\nprint(max(d, key=d.get) in (6, 7, 8))', expected: 'True' },
      { code: 'd = roll_stats(60000, 2)\nprint(sorted(d) == list(range(2, 13)))', expected: 'True' },
      { code: 'd = roll_stats(300, 11)\nprint(all(type(k) is int and type(v) is int for k, v in d.items()))', expected: 'True' },
    ],
    solution: `import random


def roll_stats(n, seed):
    random.seed(seed)
    counts = {}
    for _ in range(n):
        total = random.randint(1, 6) + random.randint(1, 6)
        counts[total] = counts.get(total, 0) + 1
    return counts
`,
    hint: 'Gọi random.seed(seed) đầu hàm; đếm bằng dict: counts[total] = counts.get(total, 0) + 1.',
    explanation: `### Ý tưởng
\`random.seed(seed)\` đặt trạng thái ban đầu cho bộ sinh số ngẫu nhiên, nên cùng một seed luôn cho cùng một dãy số. Mỗi lần gieo cộng hai giá trị \`randint(1, 6)\` và đếm tần suất bằng dict.

### Từng bước
1. \`random.seed(seed)\` ở đầu hàm, mỗi lần gọi hàm đều đặt lại seed.
2. \`counts = {}\`; \`for _ in range(n):\` lặp n lần gieo.
3. \`total = random.randint(1, 6) + random.randint(1, 6)\` (cả hai đầu đều được lấy).
4. \`counts[total] = counts.get(total, 0) + 1\`: \`get\` trả về 0 nếu khoá chưa có.
5. \`return counts\`; với \`n = 0\` vòng lặp không chạy nên trả về \`{}\`.

### Lỗi hay gặp
- Gọi \`random.seed\` ngoài hàm hoặc không gọi: hai lần gọi hàm liên tiếp cho kết quả khác nhau.
- Dùng \`randint(2, 12)\` cho tổng hai xúc xắc: phân bố sai (mọi tổng đều đồng khả năng), tổng 7 không còn phổ biến nhất.
- Dùng \`random.randrange(1, 6)\`: không bao giờ ra 6 vì cận trên bị loại.
- Khởi tạo sẵn đủ 11 khoá với giá trị 0: đề yêu cầu chỉ chứa tổng đã xuất hiện.

### Độ phức tạp
- Thời gian: O(n).
- Bộ nhớ: O(1), dict có tối đa 11 khoá.
`,
  },
  {
    id: 'ch67-top-words',
    chapter: 67,
    title: 'Most frequent words in a file',
    difficulty: 'hard',
    statement: `Write a function \`top_words(filename, k, stopwords=())\` that reads a text file and **returns** a list with the \`k\` most frequent words as tuples \`(word, count)\`.

How to get the words:

* Convert the whole text to lower case, split it on whitespace, and strip from **both ends** of every piece all characters in \`string.punctuation\` (so \`"(The\` becomes \`the\`, but \`don't\` and \`well-known\` keep their inner punctuation).
* Pieces that become empty are discarded.
* Words that appear in \`stopwords\` (a collection of lower-case words) are ignored.

Order the result by count **descending**; words with the same count are ordered alphabetically. If there are fewer than \`k\` different words, return all of them; \`k = 0\` gives an empty list. If the file does not exist, return an empty list.

The file \`essay.txt\` is provided:

\`\`\`
The cat and the hat. The cat sat!
And the hat? "Yes," said the cat; (the end)
\`\`\`

**Example**

\`\`\`python
print(top_words("essay.txt", 3))
# [('the', 6), ('cat', 3), ('and', 2)]
print(top_words("essay.txt", 3, {"the", "and"}))
# [('cat', 3), ('hat', 2), ('end', 1)]
\`\`\`

**Constraints:** \`0 <= k <= 1000\`; the file has at most 1000 lines.`,
    starterCode: `import string


def top_words(filename, k, stopwords=()):
    # YOUR CODE HERE
    pass
`,
    files: { 'essay.txt': 'The cat and the hat. The cat sat!\nAnd the hat? "Yes," said the cat; (the end)\n' },
    sampleTests: [
      { code: 'print(top_words("essay.txt", 3))', expected: "[('the', 6), ('cat', 3), ('and', 2)]" },
      {
        code: 'print(top_words("essay.txt", 3, {"the", "and"}))',
        expected: "[('cat', 3), ('hat', 2), ('end', 1)]",
      },
    ],
    hiddenTests: [
      {
        code: 'print(top_words("essay.txt", 4))',
        expected: "[('the', 6), ('cat', 3), ('and', 2), ('hat', 2)]",
      },
      {
        code: 'print(top_words("essay.txt", 100))',
        expected: "[('the', 6), ('cat', 3), ('and', 2), ('hat', 2), ('end', 1), ('said', 1), ('sat', 1), ('yes', 1)]",
      },
      { code: 'print(top_words("essay.txt", 0))', expected: '[]' },
      { code: 'print(top_words("missing.txt", 5))', expected: '[]' },
      {
        code: mk('p.txt', "Don't stop, don't!  Well-known... well-known?\n--- stop\n") +
          'print(top_words("p.txt", 5))',
        expected: "[(\"don't\", 2), ('stop', 2), ('well-known', 2)]",
      },
      { code: mk('e.txt', '') + 'print(top_words("e.txt", 3))', expected: '[]' },
      {
        code: mk('s.txt', 'A a A b B c\n!!! ??\n') + 'print(top_words("s.txt", 2, ["a"]))',
        expected: "[('b', 2), ('c', 1)]",
      },
      {
        code: mk('z.txt', 'zeta alpha mid zeta alpha mid') + 'print(top_words("z.txt", 3))',
        expected: "[('alpha', 2), ('mid', 2), ('zeta', 2)]",
      },
    ],
    solution: `import string


def top_words(filename, k, stopwords=()):
    try:
        with open(filename) as f:
            text = f.read().lower()
    except FileNotFoundError:
        return []

    counts = {}
    for piece in text.split():
        word = piece.strip(string.punctuation)
        if word == "" or word in stopwords:
            continue
        counts[word] = counts.get(word, 0) + 1

    ranked = sorted(counts.items(), key=lambda pair: (-pair[1], pair[0]))
    return ranked[:k]
`,
    hint: 'piece.strip(string.punctuation) bỏ dấu câu hai đầu; đếm bằng dict, rồi sorted(counts.items(), key=lambda p: (-p[1], p[0])) và cắt [:k].',
    explanation: `### Ý tưởng
Đọc cả file, đưa về chữ thường, tách theo khoảng trắng, xoá dấu câu ở hai đầu mỗi mảnh bằng \`strip(string.punctuation)\`, đếm bằng dict, rồi sắp xếp theo (số lần giảm dần, từ tăng dần) và cắt lấy \`k\` phần tử đầu.

### Từng bước
1. \`try: text = f.read().lower()\`; \`except FileNotFoundError: return []\`.
2. \`for piece in text.split():\` tách theo mọi khoảng trắng, kể cả xuống dòng.
3. \`word = piece.strip(string.punctuation)\` chỉ xoá ở hai đầu, nên \`don't\` và \`well-known\` được giữ nguyên.
4. Bỏ qua nếu \`word == ""\` hoặc \`word in stopwords\`; ngược lại \`counts[word] = counts.get(word, 0) + 1\`.
5. \`ranked = sorted(counts.items(), key=lambda pair: (-pair[1], pair[0]))\` rồi \`return ranked[:k]\`; cắt lát tự xử lý trường hợp có ít hơn \`k\` từ và \`k = 0\`.

### Lỗi hay gặp
- Dùng \`replace\` để xoá mọi dấu câu: làm hỏng \`don't\` thành \`dont\`.
- Quên đổi chữ thường nên \`The\` và \`the\` thành hai từ khác nhau.
- Không bỏ mảnh rỗng (ví dụ \`"---"\` sau khi strip thành \`""\`).
- Sắp xếp bằng \`reverse=True\` làm thứ tự chữ cái bị đảo khi số lần bằng nhau.

### Độ phức tạp
- Thời gian: O(n + u log u) với n là số ký tự và u là số từ khác nhau.
- Bộ nhớ: O(n) cho nội dung file và O(u) cho dict.
`,
  },
  {
    id: 'ch67-csv-join',
    chapter: 67,
    title: 'Join two CSV files into a report',
    difficulty: 'hard',
    statement: `Two CSV files describe a course.

* \`students.csv\`: header \`id,name\`, then one student per line.
* \`scores.csv\`: header \`id,score\`, then one integer score per line. A student can appear **several times** (several assignments); ids that are not in \`students.csv\` must be ignored.

Write a function \`build_report(students_file, scores_file, out_file)\` that (splitting lines manually, no \`csv\` module) creates the file \`out_file\` (replacing any old file) with the header \`id,name,total,grade\` and one line per student of \`students_file\`:

* \`total\` is the sum of all that student's scores (0 if there are none);
* \`grade\` is \`A\` if \`total >= 90\`, otherwise \`B\` if \`total >= 70\`, otherwise \`C\` if \`total >= 50\`, otherwise \`F\`.

Rows are sorted by \`total\` **descending**, ties by \`id\` in ascending (string) order. Every line, including the last, ends with a newline. Blank lines in the inputs are ignored. The function **returns** the number of student rows written (the header is not counted).

Files provided:

\`\`\`
students.csv          scores.csv
id,name               id,score
S01,An                S01,40
S02,Binh              S02,95
S03,Chi               S01,35
S04,Dung              S03,60
                      S09,100
                      S03,15
                      S02,0
\`\`\`

**Example**

\`\`\`python
print(build_report("students.csv", "scores.csv", "report.csv"))   # 4
print(open("report.csv").read())
# id,name,total,grade
# S02,Binh,95,A
# S01,An,75,B
# S03,Chi,75,B
# S04,Dung,0,F
\`\`\`

**Constraints:** at most 200 students and 1000 score lines; names contain no commas.`,
    starterCode: `def build_report(students_file, scores_file, out_file):
    # YOUR CODE HERE
    pass
`,
    files: {
      'students.csv': 'id,name\nS01,An\nS02,Binh\nS03,Chi\nS04,Dung\n',
      'scores.csv': 'id,score\nS01,40\nS02,95\nS01,35\nS03,60\nS09,100\nS03,15\nS02,0\n',
    },
    sampleTests: [
      {
        code: 'print(build_report("students.csv", "scores.csv", "report.csv"))\nprint(open("report.csv").read(), end="")',
        expected: '4\nid,name,total,grade\nS02,Binh,95,A\nS01,An,75,B\nS03,Chi,75,B\nS04,Dung,0,F',
      },
      {
        code: 'build_report("students.csv", "scores.csv", "r.csv")\nprint(repr(open("r.csv").read().splitlines()[0]))',
        expected: "'id,name,total,grade'",
      },
    ],
    hiddenTests: [
      {
        code: 'build_report("students.csv", "scores.csv", "r.csv")\nprint(repr(open("r.csv").read()[-9:]))',
        expected: "'Dung,0,F\\n'",
      },
      {
        code: mk('s.csv', 'id,name\nA,Ann\nB,Ben\nC,Cat\nD,Dan\n') +
          mk('sc.csv', 'id,score\nA,90\nB,89\nC,70\nD,69\n') +
          'build_report("s.csv", "sc.csv", "o.csv")\nprint(open("o.csv").read().splitlines())',
        expected: "['id,name,total,grade', 'A,Ann,90,A', 'B,Ben,89,B', 'C,Cat,70,B', 'D,Dan,69,C']",
      },
      {
        code: mk('s.csv', 'id,name\nA,Ann\nB,Ben\nC,Cat\n') +
          mk('sc.csv', 'id,score\nA,50\nB,49\nC,10\nC,10\nC,10\nC,10\n') +
          'build_report("s.csv", "sc.csv", "o.csv")\nprint(open("o.csv").read().splitlines()[1:])',
        expected: "['A,Ann,50,C', 'B,Ben,49,F', 'C,Cat,40,F']",
      },
      {
        code: mk('s.csv', 'id,name\nA,Ann\nB,Ben\n') +
          mk('sc.csv', 'id,score\n') +
          'print(build_report("s.csv", "sc.csv", "o.csv"))\nprint(open("o.csv").read().splitlines()[1:])',
        expected: "2\n['A,Ann,0,F', 'B,Ben,0,F']",
      },
      {
        code: mk('s.csv', 'id,name\n') + mk('sc.csv', 'id,score\nA,5\n') +
          'print(build_report("s.csv", "sc.csv", "o.csv"))\nprint(repr(open("o.csv").read()))',
        expected: "0\n'id,name,total,grade\\n'",
      },
      {
        code: mk('s.csv', 'id,name\n\nB,Ben\n\nA,Ann\n') +
          mk('sc.csv', 'id,score\nA,10\n\nB,10\n') +
          'build_report("s.csv", "sc.csv", "o.csv")\nprint(open("o.csv").read().splitlines()[1:])',
        expected: "['A,Ann,10,F', 'B,Ben,10,F']",
      },
      {
        code: mk('o.csv', 'old junk\nmore junk\nand more junk\n') +
          'build_report("students.csv", "scores.csv", "o.csv")\nprint(len(open("o.csv").read().splitlines()))',
        expected: '5',
      },
    ],
    solution: `def read_rows(filename):
    """Return the data rows of a CSV file as lists of stripped fields."""
    with open(filename) as f:
        lines = f.read().splitlines()
    rows = []
    for line in lines[1:]:                 # skip the header
        if line.strip() == "":
            continue
        rows.append([part.strip() for part in line.split(",")])
    return rows


def letter(total):
    if total >= 90:
        return "A"
    if total >= 70:
        return "B"
    if total >= 50:
        return "C"
    return "F"


def build_report(students_file, scores_file, out_file):
    students = read_rows(students_file)          # [id, name]
    totals = {sid: 0 for sid, _ in students}
    for sid, score in read_rows(scores_file):
        if sid in totals:
            totals[sid] += int(score)

    rows = [(sid, name, totals[sid]) for sid, name in students]
    rows.sort(key=lambda r: (-r[2], r[0]))

    with open(out_file, "w") as out:
        out.write("id,name,total,grade\\n")
        for sid, name, total in rows:
            out.write("%s,%s,%d,%s\\n" % (sid, name, total, letter(total)))
    return len(rows)
`,
    hint: 'Chia nhỏ: một hàm đọc các dòng dữ liệu của file CSV, một dict tổng điểm theo id, rồi sort(key=lambda r: (-r[2], r[0])) và ghi từng dòng.',
    explanation: `### Ý tưởng
Chia bài thành các hàm nhỏ giống cách tổ chức một module: \`read_rows\` đọc dòng dữ liệu của CSV, \`letter\` đổi tổng điểm ra xếp loại, \`build_report\` ghép hai bảng qua dict \`id -> tổng điểm\` rồi ghi file kết quả.

### Từng bước
1. \`read_rows\`: \`splitlines()\`, bỏ \`lines[0]\` (tiêu đề) và dòng trống, tách mỗi dòng bằng \`split(",")\` và \`strip()\` từng ô.
2. \`totals = {sid: 0 for sid, _ in students}\`: mọi học sinh bắt đầu với 0 điểm.
3. Duyệt \`read_rows(scores_file)\`: chỉ cộng \`int(score)\` khi \`sid in totals\`, nên id lạ như \`S09\` bị bỏ qua.
4. Tạo \`rows = [(sid, name, totals[sid]) ...]\` rồi \`rows.sort(key=lambda r: (-r[2], r[0]))\`.
5. \`with open(out_file, "w")\`: ghi tiêu đề \`id,name,total,grade\\n\`, rồi mỗi dòng \`"%s,%s,%d,%s\\n"\` với \`letter(total)\`.
6. \`return len(rows)\`.

### Lỗi hay gặp
- Dùng \`totals[sid] = int(score)\` thay vì \`+=\`: chỉ giữ điểm cuối cùng của học sinh.
- Không kiểm tra \`sid in totals\`: id lạ gây \`KeyError\` hoặc sinh thêm dòng thừa.
- Thứ tự \`if\` xếp loại sai (kiểm tra \`>= 50\` trước \`>= 90\`) làm mọi người thành C.
- Quên \`\\n\` ở dòng cuối, hoặc mở file kết quả bằng \`"a"\` nên nội dung cũ vẫn còn.

### Độ phức tạp
- Thời gian: O(m + n log n) với m dòng điểm và n học sinh.
- Bộ nhớ: O(n + m) cho các dòng đã đọc.
`,
  },
  {
    id: 'ch67-log-summary',
    chapter: 67,
    title: 'Summarise a log file',
    difficulty: 'hard',
    statement: `A server writes one event per line in a log file:

\`\`\`
2024-03-05 12:30:15 ERROR disk full
\`\`\`

Each valid line starts with a date \`YYYY-MM-DD\`, a time \`HH:MM:SS\`, a level word, and then an optional free-text message. Write a function \`analyze_log(filename)\` that uses the \`datetime\` module and **returns** a dictionary with the keys

* \`"counts"\`: a dictionary mapping each level to the number of valid lines with that level;
* \`"first"\` and \`"last"\`: the earliest and the latest timestamp, both as strings in the form \`YYYY-MM-DD HH:MM:SS\` (the lines are **not** necessarily in time order);
* \`"span_seconds"\`: the number of seconds between them (an \`int\`).

A line is **invalid** and must be skipped if it has fewer than 3 words, or its date and time are not a real timestamp (for example hour 25 or month 13). Fields are separated by any amount of whitespace, and leading and trailing whitespace on a line is ignored (so \`line.split()\` works). Levels are **case-sensitive** (\`INFO\` and \`info\` are different levels). Blank lines are skipped too. If the file has no valid line, return \`None\`; if the file does not exist, also return \`None\`.

The file \`server.log\` is provided:

\`\`\`
2024-03-05 12:30:15 ERROR disk full
2024-03-05 12:30:20 INFO started job 7
2024-03-05 12:31:00 WARNING low memory
this line is broken
2024-03-05 12:29:50 INFO boot
2024-03-05 25:00:00 INFO bad hour

2024-03-05 12:35:15 ERROR timeout
\`\`\`

**Example**

\`\`\`python
r = analyze_log("server.log")
print(sorted(r["counts"].items()))   # [('ERROR', 2), ('INFO', 2), ('WARNING', 1)]
print(r["first"], r["last"], r["span_seconds"])
# 2024-03-05 12:29:50 2024-03-05 12:35:15 325
\`\`\`

**Constraints:** at most 1000 lines; the level is just the third word, whatever it is.`,
    starterCode: `from datetime import datetime


def analyze_log(filename):
    # YOUR CODE HERE
    pass
`,
    files: {
      'server.log':
        '2024-03-05 12:30:15 ERROR disk full\n2024-03-05 12:30:20 INFO started job 7\n2024-03-05 12:31:00 WARNING low memory\nthis line is broken\n2024-03-05 12:29:50 INFO boot\n2024-03-05 25:00:00 INFO bad hour\n\n2024-03-05 12:35:15 ERROR timeout\n',
    },
    sampleTests: [
      {
        code: 'r = analyze_log("server.log")\nprint(sorted(r["counts"].items()))',
        expected: "[('ERROR', 2), ('INFO', 2), ('WARNING', 1)]",
      },
      {
        code: 'r = analyze_log("server.log")\nprint(r["first"], r["last"], r["span_seconds"])',
        expected: '2024-03-05 12:29:50 2024-03-05 12:35:15 325',
      },
    ],
    hiddenTests: [
      { code: 'print(analyze_log("none.log"))', expected: 'None' },
      { code: mk('e.log', '') + 'print(analyze_log("e.log"))', expected: 'None' },
      {
        code: mk('bad.log', 'hello world\n2024-13-01 10:00:00 INFO x\n2024-02-30 10:00:00 INFO y\n\n') +
          'print(analyze_log("bad.log"))',
        expected: 'None',
      },
      {
        code: mk('one.log', '2024-01-01 00:00:00 DEBUG') +
          'r = analyze_log("one.log")\nprint(r["counts"], r["first"], r["last"], r["span_seconds"])',
        expected: "{'DEBUG': 1} 2024-01-01 00:00:00 2024-01-01 00:00:00 0",
      },
      {
        code: mk('days.log', '2024-03-02 01:00:00 INFO a\n2024-02-28 23:59:59 INFO b\n2024-03-01 12:00:00 WARN c\n') +
          'r = analyze_log("days.log")\nprint(r["first"], "|", r["last"], "|", r["span_seconds"])',
        expected: '2024-02-28 23:59:59 | 2024-03-02 01:00:00 | 176401',
      },
      {
        code: mk('leap.log', '2024-02-29 08:00:00 INFO ok\n2023-02-29 08:00:00 INFO not a date\n') +
          'r = analyze_log("leap.log")\nprint(r["counts"], r["span_seconds"])',
        expected: "{'INFO': 1} 0",
      },
      {
        code: mk('lv.log', '2024-05-05 10:00:00 info a\n2024-05-05 10:00:01 INFO b\n  2024-05-05 10:00:02   INFO   spaced out  \n') +
          'r = analyze_log("lv.log")\nprint(sorted(r["counts"].items()), r["span_seconds"])',
        expected: "[('INFO', 2), ('info', 1)] 2",
      },
      { code: 'print(type(analyze_log("server.log")["span_seconds"]))', expected: "<class 'int'>" },
    ],
    solution: `from datetime import datetime


def analyze_log(filename):
    try:
        with open(filename) as f:
            lines = f.read().splitlines()
    except FileNotFoundError:
        return None

    counts = {}
    stamps = []
    for line in lines:
        parts = line.split()
        if len(parts) < 3:
            continue
        try:
            when = datetime.strptime(parts[0] + " " + parts[1], "%Y-%m-%d %H:%M:%S")
        except ValueError:
            continue
        stamps.append(when)
        counts[parts[2]] = counts.get(parts[2], 0) + 1

    if not stamps:
        return None
    first = min(stamps)
    last = max(stamps)
    return {
        "counts": counts,
        "first": first.strftime("%Y-%m-%d %H:%M:%S"),
        "last": last.strftime("%Y-%m-%d %H:%M:%S"),
        "span_seconds": int((last - first).total_seconds()),
    }
`,
    hint: 'datetime.strptime(text, "%Y-%m-%d %H:%M:%S") ném ValueError với thời gian không hợp lệ — dùng try/except để bỏ dòng đó; hiệu hai datetime là timedelta, dùng .total_seconds().',
    explanation: `### Ý tưởng
Mỗi dòng hợp lệ có ít nhất 3 từ, và hai từ đầu ghép lại phải là một thời điểm thật. \`datetime.strptime\` vừa kiểm tra vừa chuyển chuỗi thành đối tượng \`datetime\`; nếu không hợp lệ nó ném \`ValueError\`, ta bắt lỗi và bỏ dòng đó.

### Từng bước
1. Đọc \`lines\` trong \`try\`; file không tồn tại thì \`return None\`.
2. \`parts = line.split()\`; \`if len(parts) < 3: continue\` (bỏ cả dòng trống).
3. \`when = datetime.strptime(parts[0] + " " + parts[1], "%Y-%m-%d %H:%M:%S")\` trong \`try\`; \`except ValueError: continue\` loại giờ 25, tháng 13, ngày 30/2...
4. Thêm \`when\` vào \`stamps\` và tăng \`counts[parts[2]]\`.
5. Không có dòng hợp lệ thì \`return None\`; ngược lại \`first = min(stamps)\`, \`last = max(stamps)\` (log không theo thứ tự thời gian).
6. Trả dict với \`strftime(...)\` cho hai mốc và \`int((last - first).total_seconds())\`.

### Lỗi hay gặp
- Lấy dòng đầu/dòng cuối làm mốc sớm nhất/muộn nhất: sai vì các dòng không theo thứ tự.
- Dùng \`(last - first).seconds\`: chỉ là phần giây trong ngày, bỏ mất số ngày; phải dùng \`total_seconds()\`.
- Tự tách số rồi so sánh thủ công nên không bắt được ngày không tồn tại như 2023-02-29.
- Đổi cấp độ về chữ hoa: đề yêu cầu phân biệt \`INFO\` và \`info\`.

### Độ phức tạp
- Thời gian: O(n) với n là số dòng.
- Bộ nhớ: O(n) cho danh sách dòng và các mốc thời gian.
`,
  },
  {
    id: 'ch67-mbox-senders',
    chapter: 67,
    title: 'Senders in a mailbox file',
    difficulty: 'easy',
    statement: `A mailbox file stores many e-mails one after another. Each e-mail has a header line that starts with \`From:\` followed by a space and the sender's address, for example

\`\`\`
From: alice@uni.edu
\`\`\`

Write a function \`get_senders(filename)\` that **returns** the list of sender addresses, in file order, taken from every line that **starts with** \`From:\` (exactly these 5 characters, case-sensitive). The address is the second word of such a line (split on whitespace). Duplicates are kept.

Lines that start with \`From \` (no colon), or that only contain \`From:\` somewhere after the start (for example after a space), are **not** sender lines.

The file \`mbox.txt\` is provided:

\`\`\`
From alice@uni.edu Sat Jan 5 09:14:16 2008
From: alice@uni.edu
Subject: Hello
To: bob@uni.edu

From bob@uni.edu Sat Jan 5 10:02:41 2008
From: bob@uni.edu
Subject: Re: Hello
 From: fake@spam.com
From: alice@uni.edu
\`\`\`

**Example**

\`\`\`python
print(get_senders("mbox.txt"))
# ['alice@uni.edu', 'bob@uni.edu', 'alice@uni.edu']
\`\`\`

**Constraints:** the file exists; every sender line has an address after \`From:\` and at least one space.`,
    starterCode: `def get_senders(filename):
    # YOUR CODE HERE
    pass
`,
    files: {
      'mbox.txt':
        'From alice@uni.edu Sat Jan 5 09:14:16 2008\nFrom: alice@uni.edu\nSubject: Hello\nTo: bob@uni.edu\n\nFrom bob@uni.edu Sat Jan 5 10:02:41 2008\nFrom: bob@uni.edu\nSubject: Re: Hello\n From: fake@spam.com\nFrom: alice@uni.edu\n',
    },
    sampleTests: [
      { code: 'print(get_senders("mbox.txt"))', expected: "['alice@uni.edu', 'bob@uni.edu', 'alice@uni.edu']" },
      { code: mk('one.txt', 'From: x@y.vn\n') + 'print(get_senders("one.txt"))', expected: "['x@y.vn']" },
    ],
    hiddenTests: [
      { code: mk('e.txt', '') + 'print(get_senders("e.txt"))', expected: '[]' },
      { code: mk('none.txt', 'From a@b.c Mon\nSubject: hi\nfrom: low@case.com\n') + 'print(get_senders("none.txt"))', expected: '[]' },
      { code: mk('nl.txt', 'Subject: x\nFrom: last@end.org') + 'print(get_senders("nl.txt"))', expected: "['last@end.org']" },
      { code: mk('sp.txt', 'From:    wide@gap.com   \nFrom:\tt@tab.io extra words\n') + 'print(get_senders("sp.txt"))', expected: "['wide@gap.com', 't@tab.io']" },
      { code: 'print(len(get_senders("mbox.txt")), sorted(set(get_senders("mbox.txt"))))', expected: "3 ['alice@uni.edu', 'bob@uni.edu']" },
      { code: 'print(all("\\n" not in s for s in get_senders("mbox.txt")))', expected: 'True' },
      { code: mk('fwd.txt', 'Subject: Fwd: From: someone@x.com\nFrom: real@x.com\n') + 'print(get_senders("fwd.txt"))', expected: "['real@x.com']" },
    ],
    solution: `def get_senders(filename):
    senders = []
    with open(filename) as f:
        for line in f:
            if line.startswith("From:"):
                words = line.split()
                senders.append(words[1])
    return senders
`,
    hint: 'Loop over the file line by line, test line.startswith("From:"), then take line.split()[1]; split() also removes the newline.',
    explanation: `### Ý tưởng
Giống ví dụ "Searching Through a File" trong slide: duyệt file từng dòng, chỉ xử lý dòng bắt đầu bằng \`From:\`, tách dòng theo khoảng trắng và lấy từ thứ hai làm địa chỉ.

### Từng bước
1. \`senders = []\` chứa kết quả.
2. \`with open(filename) as f:\` rồi \`for line in f:\` duyệt từng dòng.
3. \`if line.startswith("From:"):\` chỉ nhận dòng có đúng 5 ký tự \`From:\` ở đầu, nên \`From alice...\` (không có dấu hai chấm) và \` From: fake...\` (có dấu cách đầu) bị loại.
4. \`words = line.split()\` tách theo mọi khoảng trắng và bỏ luôn \`\\n\` ở cuối; \`senders.append(words[1])\`.
5. \`return senders\`, giữ nguyên thứ tự và các địa chỉ trùng.

### Lỗi hay gặp
- Dùng \`"From:" in line\`: nhận nhầm dòng \`Subject: Fwd: From: ...\` hoặc dòng có dấu cách đầu.
- Dùng \`line.startswith("From")\`: nhận cả dòng phân cách \`From alice@uni.edu Sat ...\`.
- Lấy địa chỉ bằng \`line[6:]\`: còn dính \`\\n\` và khoảng trắng thừa; \`split()\` an toàn hơn.

### Độ phức tạp
- Thời gian: O(n) với n là số ký tự của file.
- Bộ nhớ: O(k) cho k địa chỉ tìm được.
`,
  },
  {
    id: 'ch67-triangle-area',
    chapter: 67,
    title: 'Triangle area with math.sqrt',
    difficulty: 'easy',
    statement: `Write a **program** (not a function) that reads one line from standard input containing three numbers \`a b c\` separated by spaces (they may be floats or negative).

If \`a\`, \`b\`, \`c\` can be the side lengths of a real triangle, that is each side is **strictly less** than the sum of the other two, print its area computed with Heron's formula

\`\`\`
s = (a + b + c) / 2
area = sqrt(s * (s - a) * (s - b) * (s - c))
\`\`\`

as \`Area = X\` with exactly **2 digits** after the decimal point. Otherwise (including flat triangles such as \`1 2 3\`, zero or negative sides) print \`Not a triangle\`.

Use \`math.sqrt\` from the \`math\` module.

**Example 1** (standard input, then output)

\`\`\`
3 4 5
\`\`\`
\`\`\`
Area = 6.00
\`\`\`

**Example 2**

\`\`\`
1 2 3
\`\`\`
\`\`\`
Not a triangle
\`\`\`

**Constraints:** the absolute value of each number is at most 10000.`,
    starterCode: `import math

# YOUR CODE HERE
`,
    sampleTests: [
      { code: '', stdin: '3 4 5\n', expected: 'Area = 6.00' },
      { code: '', stdin: '1 2 3\n', expected: 'Not a triangle' },
    ],
    hiddenTests: [
      { code: '', stdin: '1 1 1\n', expected: 'Area = 0.43' },
      { code: '', stdin: '2.5 2.5 4\n', expected: 'Area = 3.00' },
      { code: '', stdin: '7 8 9\n', expected: 'Area = 26.83' },
      { code: '', stdin: '0 4 5\n', expected: 'Not a triangle' },
      { code: '', stdin: '-3 4 5\n', expected: 'Not a triangle' },
      { code: '', stdin: '10 1 1\n', expected: 'Not a triangle' },
      { code: '', stdin: '1.5 2.5 4\n', expected: 'Not a triangle' },
      { code: '', stdin: '5 3 4', expected: 'Area = 6.00' },
    ],
    solution: `import math

a, b, c = [float(x) for x in input().split()]
if a + b > c and a + c > b and b + c > a:
    s = (a + b + c) / 2
    area = math.sqrt(s * (s - a) * (s - b) * (s - c))
    print("Area = %.2f" % area)
else:
    print("Not a triangle")
`,
    hint: 'Convert the three parts of input().split() with float(), check a + b > c, a + c > b and b + c > a, then apply Heron\'s formula with math.sqrt.',
    explanation: `### Ý tưởng
Ba số là ba cạnh của một tam giác khi mỗi cạnh nhỏ hơn hẳn tổng hai cạnh còn lại. Khi đó diện tích tính bằng công thức Heron với \`math.sqrt\`. Ba bất đẳng thức này đã kéo theo mọi cạnh đều dương (cộng hai bất đẳng thức bất kỳ ta được 2a > 0), nên không cần kiểm tra riêng số âm hay số 0.

### Từng bước
1. \`import math\`.
2. \`a, b, c = [float(x) for x in input().split()]\` đọc ba số trên một dòng.
3. \`if a + b > c and a + c > b and b + c > a:\` dùng \`>\` (nhỏ hơn hẳn) nên tam giác dẹt \`1 2 3\` bị loại.
4. \`s = (a + b + c) / 2\`, \`area = math.sqrt(s * (s - a) * (s - b) * (s - c))\`.
5. \`print("Area = %.2f" % area)\`; ngược lại \`print("Not a triangle")\`.

### Lỗi hay gặp
- Dùng \`>=\`: tam giác dẹt có diện tích 0 bị coi là hợp lệ.
- Chỉ kiểm tra \`a + b > c\` (một bất đẳng thức): \`10 1 1\` lọt qua và \`math.sqrt\` nhận số âm gây \`ValueError\`.
- Dùng \`int(x)\` thay vì \`float(x)\`: lỗi với \`2.5\`.
- \`import math\` nhưng gọi \`sqrt(...)\` không có tiền tố \`math.\` gây \`NameError\`.

### Độ phức tạp
- Thời gian: O(1).
- Bộ nhớ: O(1).
`,
  },
  {
    id: 'ch67-append-entry',
    chapter: 67,
    title: 'Append an entry to a diary file',
    difficulty: 'easy',
    statement: `Write a function \`add_entry(filename, text)\` that adds \`text\` as a **new last line** of the text file \`filename\` and **returns** the number of lines the file has afterwards (an \`int\`).

* The old content must be kept (open the file in append mode \`"a"\`).
* If the file does not exist yet, it is created and will contain just this one line.
* The new line ends with a newline character \`\\n\`.
* If the file is not empty but its last line has **no** trailing newline, first write a \`\\n\` so that \`text\` starts on its own line.

The file \`diary.txt\` is provided; it contains \`Mon: rain\\nTue: sun\\n\`.

**Example**

\`\`\`python
print(add_entry("diary.txt", "Wed: wind"))   # 3
print(repr(open("diary.txt").read()))
# 'Mon: rain\\nTue: sun\\nWed: wind\\n'
\`\`\`

**Constraints:** \`text\` contains no newline characters; files have at most 1000 lines.`,
    starterCode: `def add_entry(filename, text):
    # YOUR CODE HERE
    pass
`,
    files: { 'diary.txt': 'Mon: rain\nTue: sun\n' },
    sampleTests: [
      {
        code: 'print(add_entry("diary.txt", "Wed: wind"))\nprint(repr(open("diary.txt").read()))',
        expected: "3\n'Mon: rain\\nTue: sun\\nWed: wind\\n'",
      },
      {
        code: 'print(add_entry("new.txt", "first"))\nprint(repr(open("new.txt").read()))',
        expected: "1\n'first\\n'",
      },
    ],
    hiddenTests: [
      {
        code: mk('nl.txt', 'a\nb') + 'print(add_entry("nl.txt", "c"))\nprint(repr(open("nl.txt").read()))',
        expected: "3\n'a\\nb\\nc\\n'",
      },
      {
        code: mk('e.txt', '') + 'print(add_entry("e.txt", "x"))\nprint(repr(open("e.txt").read()))',
        expected: "1\n'x\\n'",
      },
      {
        code: 'add_entry("diary.txt", "Wed")\nprint(add_entry("diary.txt", "Thu"))\nprint(open("diary.txt").read().splitlines())',
        expected: "4\n['Mon: rain', 'Tue: sun', 'Wed', 'Thu']",
      },
      {
        code: 'print(add_entry("blank.txt", ""))\nprint(repr(open("blank.txt").read()))',
        expected: "1\n'\\n'",
      },
      {
        code: mk('b.txt', 'x\n\n') + 'print(add_entry("b.txt", "y"))\nprint(repr(open("b.txt").read()))',
        expected: "3\n'x\\n\\ny\\n'",
      },
      { code: 'print(type(add_entry("t.txt", "z")))', expected: "<class 'int'>" },
    ],
    solution: `def add_entry(filename, text):
    try:
        with open(filename) as f:
            old = f.read()
    except FileNotFoundError:
        old = ""

    with open(filename, "a") as f:
        if old != "" and not old.endswith("\\n"):
            f.write("\\n")
        f.write(text + "\\n")

    with open(filename) as f:
        return len(f.readlines())
`,
    hint: 'Read the old content first (treat a missing file as ""), then open with mode "a" and write text + "\\n"; count lines with len(f.readlines()).',
    explanation: `### Ý tưởng
Chế độ \`"a"\` ghi nối vào cuối file và tự tạo file nếu chưa có. Chỉ cần đọc nội dung cũ trước để biết dòng cuối có \`\\n\` hay chưa, rồi đếm lại số dòng sau khi ghi.

### Từng bước
1. Đọc \`old\` trong \`try\`; nếu \`FileNotFoundError\` thì coi như \`old = ""\`.
2. \`with open(filename, "a") as f:\` mở để ghi nối.
3. \`if old != "" and not old.endswith("\\n"): f.write("\\n")\` để dòng mới không bị dính vào dòng cuối cũ.
4. \`f.write(text + "\\n")\`.
5. Mở lại để đọc và \`return len(f.readlines())\`. Lúc này khối \`with\` ghi đã đóng file nên dữ liệu chắc chắn đã được ghi xuống.

### Lỗi hay gặp
- Dùng chế độ \`"w"\`: xoá mất toàn bộ nhật ký cũ.
- Không xử lý file thiếu \`\\n\` cuối: \`"a\\nb"\` thành \`"a\\nbc\\n"\`.
- Đếm dòng khi file vẫn đang mở để ghi (chưa đóng/flush) nên đọc thiếu dữ liệu.
- Trả về số dòng cũ + 1 mà quên trường hợp file vừa được tạo mới.

### Độ phức tạp
- Thời gian: O(n) với n là kích thước file, vì đọc file hai lần.
- Bộ nhớ: O(n) cho nội dung cũ và danh sách dòng.
`,
  },
  {
    id: 'ch67-number-stats',
    chapter: 67,
    title: 'Statistics of the numbers in a file',
    difficulty: 'medium',
    statement: `Write a **program** that asks for a file name and summarises the numbers stored in that file.

1. Read the file name with \`input()\` (strip surrounding spaces).
2. If the file cannot be opened, print \`File cannot be opened: NAME\` (with the name that was typed) and stop.
3. Otherwise split every line on whitespace. A piece is a **number** if \`float(piece)\` succeeds; every other piece is **invalid**. Then print four lines:

\`\`\`
Count: N
Sum: S
Average: A
Invalid: K
\`\`\`

\`S\` and \`A\` are printed with exactly **2 digits** after the decimal point. When there are no numbers at all, print \`Average: N/A\` (the sum is then \`0.00\`).

The file \`data.txt\` is provided:

\`\`\`
12 7.5 abc
-3

4e1 x1 2.5
\`\`\`

**Example** (standard input, then output)

\`\`\`
data.txt
\`\`\`
\`\`\`
Count: 5
Sum: 59.00
Average: 11.80
Invalid: 2
\`\`\`

**Constraints:** at most 1000 lines.`,
    starterCode: `# YOUR CODE HERE
`,
    // Programs run before the test code, so every file a test reads is seeded here.
    files: {
      'data.txt': '12 7.5 abc\n-3\n\n4e1 x1 2.5\n',
      'empty.txt': '',
      'words.txt': 'one two\nthree\n',
      'ints.txt': '1\n2\n3\n4',
      'spaced.txt': '   -1.5\t\t-2.5   \n\n\n0.25 1,5\n',
      'one.txt': '7',
      'big.txt': '1000000 2000000\n3e6 .5\n',
    },
    sampleTests: [
      { code: '', stdin: 'data.txt\n', expected: 'Count: 5\nSum: 59.00\nAverage: 11.80\nInvalid: 2' },
      { code: '', stdin: 'nope.txt\n', expected: 'File cannot be opened: nope.txt' },
    ],
    hiddenTests: [
      { code: '', stdin: 'empty.txt\n', expected: 'Count: 0\nSum: 0.00\nAverage: N/A\nInvalid: 0' },
      { code: '', stdin: 'words.txt\n', expected: 'Count: 0\nSum: 0.00\nAverage: N/A\nInvalid: 3' },
      { code: '', stdin: 'ints.txt\n', expected: 'Count: 4\nSum: 10.00\nAverage: 2.50\nInvalid: 0' },
      { code: '', stdin: '  spaced.txt  \n', expected: 'Count: 3\nSum: -3.75\nAverage: -1.25\nInvalid: 1' },
      { code: '', stdin: 'DATA.TXT_missing\n', expected: 'File cannot be opened: DATA.TXT_missing' },
      { code: '', stdin: 'one.txt\n', expected: 'Count: 1\nSum: 7.00\nAverage: 7.00\nInvalid: 0' },
      { code: '', stdin: 'big.txt\n', expected: 'Count: 4\nSum: 6000000.50\nAverage: 1500000.12\nInvalid: 0' },
    ],
    solution: `fname = input().strip()
try:
    with open(fname) as fhand:
        lines = fhand.readlines()
except FileNotFoundError:
    print("File cannot be opened:", fname)
else:
    count = 0
    total = 0.0
    invalid = 0
    for line in lines:
        for piece in line.split():
            try:
                value = float(piece)
            except ValueError:
                invalid += 1
                continue
            count += 1
            total += value

    print("Count:", count)
    print("Sum: %.2f" % total)
    if count > 0:
        print("Average: %.2f" % (total / count))
    else:
        print("Average: N/A")
    print("Invalid:", invalid)
`,
    hint: 'Use try/except FileNotFoundError around open(); inside the loop wrap float(piece) in its own try/except ValueError to count invalid pieces.',
    explanation: `### Ý tưởng
Theo mẫu "Bad File Names" trong slide: hỏi tên file, mở trong \`try\`, báo lỗi nếu không mở được. Mỗi mảnh văn bản được thử chuyển bằng \`float()\`; nếu ném \`ValueError\` thì mảnh đó không hợp lệ.

### Từng bước
1. \`fname = input().strip()\` bỏ khoảng trắng thừa quanh tên file.
2. \`try: with open(fname) as fhand: lines = fhand.readlines()\`; \`except FileNotFoundError:\` in \`File cannot be opened:\` kèm tên.
3. Khối \`else:\` chỉ chạy khi mở file thành công. Khởi tạo \`count\`, \`total\`, \`invalid\`.
4. Hai vòng lặp lồng nhau: từng dòng, rồi từng \`piece in line.split()\`. \`try: value = float(piece)\`; \`except ValueError: invalid += 1; continue\`.
5. In bốn dòng; \`Average\` chỉ tính khi \`count > 0\`, ngược lại in \`N/A\` để tránh chia cho 0.

\`\`\`python
try:
    value = float(piece)
except ValueError:
    invalid += 1
    continue
\`\`\`

### Lỗi hay gặp
- Tính \`total / count\` khi không có số nào gây \`ZeroDivisionError\`.
- Dùng \`piece.isdigit()\` để kiểm tra: loại nhầm \`-3\`, \`7.5\`, \`4e1\`.
- Dùng \`split(" ")\` thay vì \`split()\`: sinh mảnh rỗng khi có nhiều dấu cách hoặc tab, và mảnh rỗng bị đếm là không hợp lệ.
- Để \`print\` báo lỗi rồi vẫn chạy tiếp phần thống kê (không dùng \`else\` hoặc \`return\`/\`exit\`).

### Độ phức tạp
- Thời gian: O(n) với n là số ký tự của file.
- Bộ nhớ: O(n) vì \`readlines()\` giữ toàn bộ các dòng.
`,
  },
  {
    id: 'ch67-config-parser',
    chapter: 67,
    title: 'Read a key = value settings file',
    difficulty: 'medium',
    statement: `Programs often keep their settings in a simple text file. Write a function \`load_config(filename)\` that reads such a file and **returns** a dictionary.

Rules for each line (after stripping spaces at both ends):

* Blank lines and **comment** lines (starting with \`#\`) are ignored.
* A line without \`=\` is ignored.
* Otherwise split the line at the **first** \`=\`: the left part is the key, the right part is the value; both are stripped. A line whose key is empty is ignored.
* If the value consists only of digits (\`str.isdigit()\`), store it as an \`int\`; otherwise store the string (it can be empty).
* If a key appears again later, the later value wins.

If the file does not exist, return an empty dictionary.

The file \`settings.cfg\` is provided:

\`\`\`
# app settings
host = localhost
port=8080

title = My App = v2
debug = yes
   # indented comment
broken line
port = 9090
= nokey
\`\`\`

**Example**

\`\`\`python
cfg = load_config("settings.cfg")
print(cfg["port"], cfg["title"])   # 9090 My App = v2
print(sorted(cfg))                 # ['debug', 'host', 'port', 'title']
\`\`\`

**Constraints:** at most 500 lines.`,
    starterCode: `def load_config(filename):
    # YOUR CODE HERE
    pass
`,
    files: {
      'settings.cfg': '# app settings\nhost = localhost\nport=8080\n\ntitle = My App = v2\ndebug = yes\n   # indented comment\nbroken line\nport = 9090\n= nokey\n',
    },
    sampleTests: [
      { code: 'cfg = load_config("settings.cfg")\nprint(cfg["port"], cfg["title"])', expected: '9090 My App = v2' },
      { code: 'print(sorted(load_config("settings.cfg")))', expected: "['debug', 'host', 'port', 'title']" },
    ],
    hiddenTests: [
      { code: 'print(load_config("missing.cfg"))', expected: '{}' },
      { code: mk('e.cfg', '') + 'print(load_config("e.cfg"))', expected: '{}' },
      { code: 'print(sorted(load_config("settings.cfg").items(), key=str))', expected: "[('debug', 'yes'), ('host', 'localhost'), ('port', 9090), ('title', 'My App = v2')]" },
      { code: mk('t.cfg', 'n = 042\nneg = -5\nf = 1.5\nempty =\n') + 'c = load_config("t.cfg")\nprint(repr(c["n"]), repr(c["neg"]), repr(c["f"]), repr(c["empty"]))', expected: "42 '-5' '1.5' ''" },
      { code: mk('c.cfg', '#a=1\n  # b = 2\n x # = 3\n') + 'print(load_config("c.cfg"))', expected: "{'x #': 3}" },
      { code: mk('nl.cfg', 'k=v') + 'print(load_config("nl.cfg"))', expected: "{'k': 'v'}" },
      { code: mk('d.cfg', 'a = 1\nb = 2\na = text\n') + 'c = load_config("d.cfg")\nprint(c["a"], c["b"], len(c))', expected: 'text 2 2' },
      { code: 'print(type(load_config("settings.cfg")["port"]))', expected: "<class 'int'>" },
    ],
    solution: `def load_config(filename):
    config = {}
    try:
        with open(filename) as f:
            lines = f.readlines()
    except FileNotFoundError:
        return config

    for line in lines:
        line = line.strip()
        if line == "" or line.startswith("#") or "=" not in line:
            continue
        key, value = line.split("=", 1)
        key = key.strip()
        value = value.strip()
        if key == "":
            continue
        if value.isdigit():
            value = int(value)
        config[key] = value
    return config
`,
    hint: 'Strip each line, skip blank/comment/no-"=" lines, then line.split("=", 1) splits only at the first "="; convert with int() when value.isdigit().',
    explanation: `### Ý tưởng
Xử lý từng dòng theo đúng thứ tự các quy tắc: xoá khoảng trắng hai đầu, bỏ dòng trống/chú thích/không có \`=\`, tách tại dấu \`=\` đầu tiên, đổi giá trị toàn chữ số sang \`int\`, rồi gán vào dict (gán lại thì giá trị sau đè giá trị trước).

### Từng bước
1. \`config = {}\`; đọc \`lines\` trong \`try\`, file thiếu thì \`return config\` (dict rỗng).
2. \`line = line.strip()\` để cả dòng chú thích thụt lề \`   # ...\` cũng bắt đầu bằng \`#\`.
3. \`if line == "" or line.startswith("#") or "=" not in line: continue\`.
4. \`key, value = line.split("=", 1)\`: tham số \`1\` chỉ tách một lần, nên \`title = My App = v2\` giữ nguyên \`My App = v2\` ở vế phải.
5. \`strip()\` cả hai; bỏ qua nếu \`key == ""\`.
6. \`if value.isdigit(): value = int(value)\` rồi \`config[key] = value\`.

### Lỗi hay gặp
- \`line.split("=")\` không giới hạn: dòng có hai dấu \`=\` tách thành 3 phần, gán vào hai biến gây \`ValueError\`.
- Kiểm tra \`#\` trước khi \`strip()\`: dòng chú thích thụt lề bị coi là dữ liệu.
- Dùng \`int(value)\` trong \`try\` cho mọi giá trị: \`-5\` thành số âm, trái với quy tắc \`isdigit()\` của đề.

### Độ phức tạp
- Thời gian: O(n) với n là số ký tự file.
- Bộ nhớ: O(n) cho danh sách dòng và dict kết quả.
`,
  },
  {
    id: 'ch67-random-teams',
    chapter: 67,
    title: 'Random teams from a name list',
    difficulty: 'medium',
    statement: `A teacher wants to split a class into \`k\` teams at random, but reproducibly. Write a function \`make_teams(filename, k, seed)\` using the \`random\` module:

1. Read the names from \`filename\`, one per line; strip spaces and skip blank lines. Keep them in **file order**.
2. Call \`random.seed(seed)\` and then \`random.shuffle(names)\` **once** on that list.
3. Deal the shuffled names into \`k\` teams like cards: the name at position \`i\` (0-based) of the shuffled list goes to team \`i % k\`.
4. Write the file **\`teams.txt\`** (replace it if it exists) with \`k\` lines \`Team j: name1, name2, ...\` (\`j\` from 1 to \`k\`, names in the order they were dealt, separated by a comma and a space). A team with no names is written as \`Team j:\`.
5. **Return** the list of teams (a list of \`k\` lists of names).

The file \`names.txt\` contains the names \`An, Binh, Chi, Dung, Em, Giang, Hoa\` (one per line, with a blank line and some extra spaces).

**Example**

\`\`\`python
teams = make_teams("names.txt", 3, 7)
print(teams)
# [['Giang', 'An', 'Chi'], ['Hoa', 'Dung'], ['Em', 'Binh']]
print(open("teams.txt").read())
# Team 1: Giang, An, Chi
# Team 2: Hoa, Dung
# Team 3: Em, Binh
\`\`\`

**Constraints:** \`1 <= k <= 50\`; the file exists and has at most 200 names.`,
    starterCode: `import random


def make_teams(filename, k, seed):
    # YOUR CODE HERE
    pass
`,
    files: { 'names.txt': 'An\nBinh\n  Chi  \nDung\n\nEm\nGiang\nHoa\n' },
    sampleTests: [
      { code: 'print(make_teams("names.txt", 3, 7))', expected: "[['Giang', 'An', 'Chi'], ['Hoa', 'Dung'], ['Em', 'Binh']]" },
      {
        code: 'make_teams("names.txt", 3, 7)\nprint(open("teams.txt").read(), end="")',
        expected: 'Team 1: Giang, An, Chi\nTeam 2: Hoa, Dung\nTeam 3: Em, Binh',
      },
    ],
    hiddenTests: [
      { code: 'print(make_teams("names.txt", 2, 1))', expected: "[['Dung', 'Giang', 'An', 'Binh'], ['Hoa', 'Chi', 'Em']]" },
      {
        code: 'make_teams("names.txt", 1, 5)\nprint(open("teams.txt").read().splitlines())',
        expected: "['Team 1: Hoa, Dung, Binh, An, Giang, Chi, Em']",
      },
      {
        code: mk('two.txt', 'X\nY') + 'print(make_teams("two.txt", 4, 2))\nprint(open("teams.txt").read().splitlines())',
        expected: "[['Y'], ['X'], [], []]\n['Team 1: Y', 'Team 2: X', 'Team 3:', 'Team 4:']",
      },
      {
        code: mk('e.txt', '\n\n') + 'print(make_teams("e.txt", 2, 0))\nprint(open("teams.txt").read().splitlines())',
        expected: "[[], []]\n['Team 1:', 'Team 2:']",
      },
      { code: 'print(make_teams("names.txt", 3, 8) == make_teams("names.txt", 3, 8))', expected: 'True' },
      {
        code: 't = make_teams("names.txt", 3, 99)\nprint(sorted(n for team in t for n in team))\nprint(sorted(len(team) for team in t))',
        expected: "['An', 'Binh', 'Chi', 'Dung', 'Em', 'Giang', 'Hoa']\n[2, 2, 3]",
      },
      {
        code: mk('teams.txt', 'old\nold\nold\nold\nold\nold\n') + 'make_teams("names.txt", 2, 1)\nprint(len(open("teams.txt").read().splitlines()))',
        expected: '2',
      },
      { code: 'print(make_teams("names.txt", 3, 8))', expected: "[['Em', 'Hoa', 'Binh'], ['Giang', 'Dung'], ['An', 'Chi']]" },
    ],
    solution: `import random


def make_teams(filename, k, seed):
    names = []
    with open(filename) as f:
        for line in f:
            name = line.strip()
            if name != "":
                names.append(name)

    random.seed(seed)
    random.shuffle(names)

    teams = [[] for _ in range(k)]
    for i, name in enumerate(names):
        teams[i % k].append(name)

    with open("teams.txt", "w") as out:
        for j, team in enumerate(teams, 1):
            line = "Team " + str(j) + ":"
            if team:
                line += " " + ", ".join(team)
            out.write(line + "\\n")
    return teams
`,
    hint: 'Collect the stripped non-empty names, call random.seed(seed) right before random.shuffle(names), then teams[i % k].append(name); build each output line with ", ".join(team).',
    explanation: `### Ý tưởng
Kết quả ngẫu nhiên nhưng lặp lại được nhờ \`random.seed\`. Điều kiện để ra đúng đáp án là gọi \`seed\` rồi \`shuffle\` đúng một lần trên danh sách tên theo thứ tự file, sau đó chia như chia bài: người thứ \`i\` vào đội \`i % k\`.

### Từng bước
1. Duyệt file, \`name = line.strip()\`, chỉ thêm khi \`name != ""\`.
2. \`random.seed(seed)\` rồi \`random.shuffle(names)\`; \`shuffle\` trộn tại chỗ và trả về \`None\`.
3. \`teams = [[] for _ in range(k)]\` tạo k list riêng biệt.
4. \`for i, name in enumerate(names): teams[i % k].append(name)\`.
5. Mở \`"teams.txt"\` chế độ \`"w"\`; với mỗi \`j, team in enumerate(teams, 1)\` ghép \`"Team j:"\` và, nếu đội có người, thêm \`" " + ", ".join(team)\`, rồi \`+ "\\n"\`.
6. \`return teams\`.

### Lỗi hay gặp
- \`names = random.shuffle(names)\`: biến thành \`None\` vì \`shuffle\` không trả về list.
- \`teams = [[]] * k\`: k phần tử cùng trỏ tới một list, ai cũng vào mọi đội.
- Sắp xếp tên, gọi \`shuffle\` hai lần, hoặc gọi thêm hàm \`random\` khác trước \`shuffle\`: dãy ngẫu nhiên lệch nên kết quả khác đáp án.
- Không bỏ dòng trống hoặc quên \`strip()\` nên tên \`"  Chi  "\` bị giữ cả dấu cách.

### Độ phức tạp
- Thời gian: O(n) với n là số tên (\`shuffle\` chạy tuyến tính).
- Bộ nhớ: O(n) cho danh sách tên và các đội.
`,
  },
  {
    id: 'ch67-bank-ledger',
    chapter: 67,
    title: 'Apply bank transactions from a file',
    difficulty: 'hard',
    statement: `A small bank keeps balances in \`accounts.csv\` (header \`id,balance\`, then one account per line, balances are non-negative integers) and a day's transactions in a text file, one per line, with fields separated by whitespace:

| Line | Meaning |
|---|---|
| \`DEP id amount\` | deposit \`amount\` into account \`id\` |
| \`WDR id amount\` | withdraw \`amount\` from \`id\` |
| \`TRF src dst amount\` | move \`amount\` from \`src\` to \`dst\` |

Write a function \`process(accounts_file, trans_file, out_file)\` that applies the transactions **in order** and **returns** the list of 1-based line numbers of the **rejected** lines. A line is rejected (and changes nothing) when

* the command is not exactly \`DEP\`, \`WDR\` or \`TRF\`, or it has the wrong number of fields;
* an account id is unknown, or \`src\` equals \`dst\`;
* \`amount\` is not a positive whole number (only digits, value > 0);
* a withdrawal or transfer needs more money than the account has at that moment.

Blank lines are skipped (not rejected) but still count for line numbering. Finally write \`out_file\` (replacing it) in the same format as \`accounts.csv\`: header \`id,balance\`, then the accounts in their **original order** with their new balances, every line ending with a newline.

Files provided:

\`\`\`
accounts.csv        transactions.txt
id,balance          DEP C3 30
A1,100              WDR A1 120
B2,50               TRF A1 B2 60
C3,0                WDR B2 100
                    (blank line)
                    DEP Z9 10
                    TRF B2 B2 5
                    DEP A1 -5
                    PAY A1 5
                    WDR C3 30
                    TRF C3 A1 1
                    DEP A1 abc
                    WDR A1
\`\`\`

**Example**

\`\`\`python
print(process("accounts.csv", "transactions.txt", "new.csv"))
# [2, 6, 7, 8, 9, 11, 12, 13]
print(open("new.csv").read())
# id,balance
# A1,40
# B2,10
# C3,0
\`\`\`

**Constraints:** both input files exist; at most 100 accounts (ids are unique) and 1000 transaction lines.`,
    starterCode: `def process(accounts_file, trans_file, out_file):
    # YOUR CODE HERE
    pass
`,
    files: {
      'accounts.csv': 'id,balance\nA1,100\nB2,50\nC3,0\n',
      'transactions.txt':
        'DEP C3 30\nWDR A1 120\nTRF A1 B2 60\nWDR B2 100\n\nDEP Z9 10\nTRF B2 B2 5\nDEP A1 -5\nPAY A1 5\nWDR C3 30\nTRF C3 A1 1\nDEP A1 abc\nWDR A1\n',
    },
    sampleTests: [
      {
        code: 'print(process("accounts.csv", "transactions.txt", "new.csv"))\nprint(open("new.csv").read(), end="")',
        expected: '[2, 6, 7, 8, 9, 11, 12, 13]\nid,balance\nA1,40\nB2,10\nC3,0',
      },
      {
        code: mk('t1.txt', 'DEP A1 5\nWDR B2 50\n') + 'print(process("accounts.csv", "t1.txt", "o.csv"))\nprint(open("o.csv").read().splitlines())',
        expected: "[]\n['id,balance', 'A1,105', 'B2,0', 'C3,0']",
      },
    ],
    hiddenTests: [
      {
        code: mk('e.txt', '') + 'print(process("accounts.csv", "e.txt", "o.csv"))\nprint(repr(open("o.csv").read()))',
        expected: "[]\n'id,balance\\nA1,100\\nB2,50\\nC3,0\\n'",
      },
      {
        code: mk('t.txt', 'WDR A1 100\nWDR A1 1\nDEP A1 0\nDEP A1 007') +
          'print(process("accounts.csv", "t.txt", "o.csv"))\nprint(open("o.csv").read().splitlines()[1])',
        expected: '[2, 3]\nA1,7',
      },
      {
        code: mk('t.txt', 'TRF A1 C3 100\nTRF C3 B2 100 extra\nTRF C3 B2 100\nTRF B2 A1 151\n') +
          'print(process("accounts.csv", "t.txt", "o.csv"))\nprint(open("o.csv").read().splitlines()[1:])',
        expected: "[2, 4]\n['A1,0', 'B2,150', 'C3,0']",
      },
      {
        code: mk('t.txt', 'dep A1 5\nDEP a1 5\nDEP A1 5.0\n\n\nDEP\nTRF A1 B2\n   DEP   B2   1   \n') +
          'print(process("accounts.csv", "t.txt", "o.csv"))\nprint(open("o.csv").read().splitlines()[2])',
        expected: '[1, 2, 3, 6, 7]\nB2,51',
      },
      {
        code: mk('o.csv', 'junk\njunk\njunk\njunk\njunk\njunk\njunk\n') +
          'process("accounts.csv", "transactions.txt", "o.csv")\nprint(len(open("o.csv").read().splitlines()))',
        expected: '4',
      },
      {
        code: mk('acc.csv', 'id,balance\n\nZ,5\nY,1') + mk('t.txt', 'TRF Z Y 5\nTRF Y Z 7\nWDR Z 1\n') +
          'print(process("acc.csv", "t.txt", "o.csv"))\nprint(open("o.csv").read().splitlines())',
        expected: "[2, 3]\n['id,balance', 'Z,0', 'Y,6']",
      },
      {
        code: 'process("accounts.csv", "transactions.txt", "o.csv")\nprint(open("accounts.csv").read().splitlines()[1])',
        expected: 'A1,100',
      },
    ],
    solution: `def read_accounts(filename):
    """Return a dict id -> balance, keeping the order of the file."""
    balances = {}
    with open(filename) as f:
        lines = f.read().splitlines()
    for line in lines[1:]:                  # skip the header
        if line.strip() == "":
            continue
        acc, balance = line.split(",")
        balances[acc.strip()] = int(balance)
    return balances


def valid_amount(text):
    return text.isdigit() and int(text) > 0


def apply_transaction(balances, parts):
    """Carry out one transaction. Return False if it must be rejected."""
    if len(parts) == 3 and parts[0] in ("DEP", "WDR"):
        command, acc, amount = parts
        if acc not in balances or not valid_amount(amount):
            return False
        amount = int(amount)
        if command == "DEP":
            balances[acc] += amount
        elif amount <= balances[acc]:
            balances[acc] -= amount
        else:
            return False
        return True

    if len(parts) == 4 and parts[0] == "TRF":
        _, src, dst, amount = parts
        if src not in balances or dst not in balances or src == dst:
            return False
        if not valid_amount(amount) or int(amount) > balances[src]:
            return False
        balances[src] -= int(amount)
        balances[dst] += int(amount)
        return True

    return False


def process(accounts_file, trans_file, out_file):
    balances = read_accounts(accounts_file)
    rejected = []
    with open(trans_file) as f:
        for number, line in enumerate(f, 1):
            parts = line.split()
            if not parts:                   # blank line
                continue
            if not apply_transaction(balances, parts):
                rejected.append(number)

    with open(out_file, "w") as out:
        out.write("id,balance\\n")
        for acc, balance in balances.items():
            out.write(acc + "," + str(balance) + "\\n")
    return rejected
`,
    hint: 'Split the work into small functions: read the balances into a dict, validate and apply one line (return True/False), then loop with enumerate(f, 1) and finally write the dict back in order.',
    explanation: `### Ý tưởng
Giữ số dư trong một dict \`id -> balance\` (dict giữ thứ tự chèn nên ghi ra đúng thứ tự file gốc). Mỗi dòng giao dịch được kiểm tra hết điều kiện **trước** khi thay đổi số dư; hàm \`apply_transaction\` trả về \`True\`/\`False\` để vòng lặp chính biết dòng nào bị từ chối.

### Từng bước
1. \`read_accounts\`: bỏ dòng tiêu đề và dòng trống, \`acc, balance = line.split(",")\`, lưu \`int(balance)\`.
2. \`valid_amount(text)\`: \`text.isdigit() and int(text) > 0\`, nên \`-5\`, \`abc\`, \`5.0\`, \`0\` đều bị loại.
3. \`apply_transaction\` với \`DEP\`/\`WDR\` (đúng 3 trường): kiểm tra tài khoản tồn tại và số tiền hợp lệ; \`DEP\` cộng, \`WDR\` chỉ trừ khi \`amount <= balances[acc]\`.
4. Với \`TRF\` (đúng 4 trường): kiểm tra cả hai tài khoản, \`src != dst\`, số tiền hợp lệ và đủ tiền, rồi mới trừ \`src\` và cộng \`dst\`. Mọi trường hợp khác \`return False\`.
5. \`process\`: \`for number, line in enumerate(f, 1)\`; dòng trống (\`not parts\`) bỏ qua nhưng vẫn được đánh số; dòng bị từ chối thêm \`number\` vào \`rejected\`.
6. Mở \`out_file\` chế độ \`"w"\`, ghi tiêu đề và \`acc + "," + str(balance) + "\\n"\` cho từng tài khoản; \`return rejected\`.

### Lỗi hay gặp
- Trừ tiền ở \`src\` rồi mới phát hiện \`dst\` không tồn tại: giao dịch bị từ chối nhưng tiền đã mất. Luôn kiểm tra xong hết rồi mới sửa số dư.
- Dùng \`int(amount)\` trực tiếp: \`"abc"\` gây \`ValueError\` làm chương trình dừng, còn \`"-5"\` lại được chấp nhận.
- Bỏ qua dòng trống bằng cách đọc \`splitlines()\` rồi lọc trước khi \`enumerate\`: số dòng bị lệch.
- Ghi đè lên \`accounts.csv\` thay vì \`out_file\`.

### Độ phức tạp
- Thời gian: O(a + t) với a tài khoản và t dòng giao dịch (tra dict trung bình O(1)).
- Bộ nhớ: O(a) cho dict số dư và O(r) cho danh sách dòng bị từ chối.
`,
  },
  {
    id: 'ch67-word-index',
    chapter: 67,
    title: 'Build a word index file',
    difficulty: 'hard',
    statement: `The index at the back of a book tells on which pages a word appears. Write a function \`build_index(src, dst)\` that builds such an index for the **lines** of the text file \`src\` and writes it to \`dst\`.

How to get the words of a line: convert it to lower case, split it on whitespace, and strip all characters of \`string.punctuation\` from **both ends** of every piece; pieces that become empty are discarded.

Write \`dst\` (replacing it if it exists) with one line per distinct word, words in **alphabetical order**:

\`\`\`
word: n1, n2, n3
\`\`\`

where \`n1 < n2 < ...\` are the 1-based numbers of the lines containing the word, each number listed **once** even if the word appears several times on that line. Blank lines produce no words but still count when numbering. Every output line ends with a newline.

The function **returns** the number of distinct words. If \`src\` does not exist, return \`-1\` and do **not** create \`dst\`.

The file \`poem.txt\` is provided:

\`\`\`
The sun rose; the sky was red.
Red sky at night...

"The night is young," said the sun.
\`\`\`

**Example**

\`\`\`python
print(build_index("poem.txt", "index.txt"))   # 11
print(open("index.txt").read())
# at: 2
# is: 4
# night: 2, 4
# red: 1, 2
# rose: 1
# said: 4
# sky: 1, 2
# sun: 1, 4
# the: 1, 4
# was: 1
# young: 4
\`\`\`

**Constraints:** \`src\` has at most 1000 lines.`,
    starterCode: `import string


def build_index(src, dst):
    # YOUR CODE HERE
    pass
`,
    files: { 'poem.txt': 'The sun rose; the sky was red.\nRed sky at night...\n\n"The night is young," said the sun.\n' },
    sampleTests: [
      {
        code: 'print(build_index("poem.txt", "index.txt"))\nprint(open("index.txt").read(), end="")',
        expected: '11\nat: 2\nis: 4\nnight: 2, 4\nred: 1, 2\nrose: 1\nsaid: 4\nsky: 1, 2\nsun: 1, 4\nthe: 1, 4\nwas: 1\nyoung: 4',
      },
      {
        code: mk('a.txt', 'b a\na\n') + 'print(build_index("a.txt", "i.txt"))\nprint(repr(open("i.txt").read()))',
        expected: "2\n'a: 1, 2\\nb: 1\\n'",
      },
    ],
    hiddenTests: [
      {
        code: 'import os\nprint(build_index("missing.txt", "out.txt"))\nprint(os.path.exists("out.txt"))',
        expected: '-1\nFalse',
      },
      {
        code: mk('e.txt', '') + 'print(build_index("e.txt", "out.txt"))\nprint(repr(open("out.txt").read()))',
        expected: "0\n''",
      },
      {
        code: mk('rep.txt', 'go go GO! go.\n\n\ngo') + 'print(build_index("rep.txt", "o.txt"))\nprint(open("o.txt").read().splitlines())',
        expected: "1\n['go: 1, 4']",
      },
      {
        code: mk('p.txt', "--- ...\n(don't) well-known, it's\n!!!\n") + 'print(build_index("p.txt", "o.txt"))\nprint(open("o.txt").read().splitlines())',
        expected: "3\n[\"don't: 2\", \"it's: 2\", 'well-known: 2']",
      },
      {
        code: mk('o.txt', 'old line\nold line\nold line\n') + 'build_index("poem.txt", "o.txt")\nprint(len(open("o.txt").read().splitlines()))',
        expected: '11',
      },
      {
        code: mk('n.txt', Array.from({ length: 12 }, (_, i) => (i % 5 === 0 ? 'x y' : 'y')).join('\n') + '\n') +
          'build_index("n.txt", "o.txt")\nprint(open("o.txt").read().splitlines())',
        expected: "['x: 1, 6, 11', 'y: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12']",
      },
      {
        code: 'build_index("poem.txt", "o.txt")\nprint(open("poem.txt").read().splitlines()[0])',
        expected: 'The sun rose; the sky was red.',
      },
    ],
    solution: `import string


def build_index(src, dst):
    try:
        with open(src) as f:
            lines = f.readlines()
    except FileNotFoundError:
        return -1

    index = {}                              # word -> set of line numbers
    for number, line in enumerate(lines, 1):
        for piece in line.lower().split():
            word = piece.strip(string.punctuation)
            if word == "":
                continue
            if word not in index:
                index[word] = set()
            index[word].add(number)

    with open(dst, "w") as out:
        for word in sorted(index):
            numbers = sorted(index[word])
            out.write(word + ": " + ", ".join(str(n) for n in numbers) + "\\n")
    return len(index)
`,
    hint: 'Map each word to a set of line numbers (a set removes repeats on the same line); write sorted(index) and sorted(numbers), joining with ", ".',
    explanation: `### Ý tưởng
Xây dict \`từ -> tập số dòng\`. Dùng \`set\` để một từ xuất hiện nhiều lần trên cùng dòng chỉ được ghi số dòng một lần. Cuối cùng sắp xếp các từ và các số dòng rồi ghi ra file.

### Từng bước
1. Đọc \`lines\` bằng \`readlines()\` trong \`try\`; \`except FileNotFoundError: return -1\` (lúc này chưa mở \`dst\` nên file đích không được tạo).
2. \`for number, line in enumerate(lines, 1):\` đánh số từ 1, dòng trống vẫn được đếm.
3. \`for piece in line.lower().split():\` rồi \`word = piece.strip(string.punctuation)\`; bỏ qua \`word == ""\`.
4. \`if word not in index: index[word] = set()\` rồi \`index[word].add(number)\`.
5. \`with open(dst, "w") as out:\` duyệt \`sorted(index)\`, \`numbers = sorted(index[word])\`, ghi \`word + ": " + ", ".join(str(n) for n in numbers) + "\\n"\`.
6. \`return len(index)\`, số từ khác nhau.

### Lỗi hay gặp
- Dùng list thay cho set mà không kiểm tra trùng: \`go go GO!\` trên một dòng cho \`1, 1, 1\`.
- Mở \`dst\` trước khi kiểm tra \`src\` tồn tại: file đích rỗng bị tạo ra dù đề yêu cầu không tạo.
- \`", ".join(numbers)\` với số nguyên gây \`TypeError\`; phải đổi từng số sang chuỗi.
- Ghi tập hợp trực tiếp (\`str(index[word])\`) nên ra \`{1, 4}\` thay vì \`1, 4\`.

### Độ phức tạp
- Thời gian: O(n + u log u + p log p) với n số ký tự, u số từ khác nhau, p tổng số cặp (từ, dòng) khi sắp xếp.
- Bộ nhớ: O(n) cho các dòng đã đọc và O(p) cho chỉ mục.
`,
  },
]
