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
  },
]
