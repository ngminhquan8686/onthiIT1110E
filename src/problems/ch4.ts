import type { Problem } from './types'

export const ch4: Problem[] = [
  {
    id: 'ch4-count-vowels',
    chapter: 4,
    title: 'Count the vowels',
    difficulty: 'easy',
    statement: `Write a function \`count_vowels(s)\` that **returns** how many vowels the string \`s\` contains. The vowels are \`a, e, i, o, u\`, and the check is **case-insensitive** (\`A\` counts as well). The letter \`y\` is not a vowel. Every other character (digits, spaces, punctuation) is ignored.

Do not use \`print\` inside the function.

**Example**

\`\`\`python
print(count_vowels("Hello World"))   # 3
print(count_vowels("PYTHON"))        # 1
print(count_vowels("rhythm"))        # 0
\`\`\`

**Constraints:** \`0 <= len(s) <= 1000\`.`,
    starterCode: `def count_vowels(s):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'print(count_vowels("Hello World"))', expected: '3' },
      { code: 'print(count_vowels("PYTHON"))', expected: '1' },
    ],
    hiddenTests: [
      { code: 'print(count_vowels(""))', expected: '0' },
      { code: 'print(count_vowels("rhythm"))', expected: '0' },
      { code: 'print(count_vowels("AEIOUaeiou"))', expected: '10' },
      { code: 'print(count_vowels("123 !? xyz"))', expected: '0' },
      { code: 'print(count_vowels("Programming is fun"))', expected: '5' },
      { code: 'print(count_vowels("a" * 1000))', expected: '1000' },
    ],
    solution: `def count_vowels(s):
    count = 0
    for ch in s.lower():
        if ch in "aeiou":
            count += 1
    return count
`,
    hint: 'Đưa chuỗi về chữ thường bằng s.lower() rồi duyệt từng ký tự, kiểm tra ch in "aeiou".',
  },
  {
    id: 'ch4-palindrome',
    chapter: 4,
    title: 'Palindrome check',
    difficulty: 'easy',
    statement: `A string is a *palindrome* if it reads the same forwards and backwards once we ignore upper/lower case and every character that is not a letter or a digit.

Write a function \`is_palindrome(s)\` that **returns** \`True\` if \`s\` is a palindrome under this rule and \`False\` otherwise. An empty string (or one with no letters/digits) counts as a palindrome.

**Example**

\`\`\`python
print(is_palindrome("A man, a plan, a canal: Panama"))  # True
print(is_palindrome("Hello"))                           # False
print(is_palindrome("No 'x' in Nixon"))                 # True
\`\`\`

**Constraints:** \`0 <= len(s) <= 1000\`. Use \`str.isalnum()\` to test a character.`,
    starterCode: `def is_palindrome(s):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'print(is_palindrome("A man, a plan, a canal: Panama"))', expected: 'True' },
      { code: 'print(is_palindrome("Hello"))', expected: 'False' },
    ],
    hiddenTests: [
      { code: 'print(is_palindrome(""))', expected: 'True' },
      { code: 'print(is_palindrome("a"))', expected: 'True' },
      { code: 'print(is_palindrome("No \'x\' in Nixon"))', expected: 'True' },
      { code: 'print(is_palindrome("12321"))', expected: 'True' },
      { code: 'print(is_palindrome("12345"))', expected: 'False' },
      { code: 'print(is_palindrome(".,! ?"))', expected: 'True' },
      { code: 'print(is_palindrome("ab"))', expected: 'False' },
      { code: 'print(is_palindrome("Was it a car or a cat I saw?"))', expected: 'True' },
    ],
    solution: `def is_palindrome(s):
    cleaned = ""
    for ch in s:
        if ch.isalnum():
            cleaned += ch.lower()
    return cleaned == cleaned[::-1]
`,
    hint: 'Tạo chuỗi mới chỉ gồm chữ/số (viết thường), rồi so sánh với chính nó đảo ngược bằng [::-1].',
  },
  {
    id: 'ch4-clean-name',
    chapter: 4,
    title: 'Tidy up a full name',
    difficulty: 'easy',
    statement: `Names typed into a form are often messy. Write a function \`clean_name(s)\` that **returns** a tidy version of \`s\`:

- remove leading and trailing whitespace,
- replace every run of whitespace between words by a single space,
- make each word start with an upper-case letter followed by lower-case letters (e.g. \`hOANG\` becomes \`Hoang\`).

If \`s\` contains no words, return the empty string.

**Example**

\`\`\`python
print(clean_name("   nGUYEN   van    an  "))   # Nguyen Van An
print(clean_name("tran thi b"))                # Tran Thi B
\`\`\`

**Constraints:** \`s\` contains only letters and whitespace (spaces, tabs). \`0 <= len(s) <= 200\`.`,
    starterCode: `def clean_name(s):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'print(clean_name("   nGUYEN   van    an  "))', expected: 'Nguyen Van An' },
      { code: 'print(clean_name("tran thi b"))', expected: 'Tran Thi B' },
    ],
    hiddenTests: [
      { code: 'print(repr(clean_name("")))', expected: "''" },
      { code: 'print(repr(clean_name("     ")))', expected: "''" },
      { code: 'print(repr(clean_name("an")))', expected: "'An'" },
      { code: 'print(repr(clean_name("  LE\\tVAN \\t  hoang ")))', expected: "'Le Van Hoang'" },
      { code: 'print(repr(clean_name("PHAM  quang   huy")))', expected: "'Pham Quang Huy'" },
      { code: 'print(repr(clean_name("a b c d")))', expected: "'A B C D'" },
    ],
    solution: `def clean_name(s):
    words = s.split()
    return " ".join(w.capitalize() for w in words)
`,
    hint: 'split() không đối số tự bỏ khoảng trắng thừa; capitalize() chuẩn hoá từng từ; " ".join(...) ghép lại.',
  },
  {
    id: 'ch4-slice-parts',
    chapter: 4,
    title: 'Four slices of a string',
    difficulty: 'easy',
    statement: `Write a function \`slice_parts(s)\` that **returns** a tuple of four strings:

1. the first 3 characters of \`s\` (or the whole string if it is shorter),
2. the last 3 characters of \`s\` (or the whole string if it is shorter),
3. \`s\` reversed,
4. every second character of \`s\`, starting with the first one (indexes 0, 2, 4, ...).

**Example**

\`\`\`python
print(slice_parts("abcdefg"))   # ('abc', 'efg', 'gfedcba', 'aceg')
print(slice_parts("hi"))        # ('hi', 'hi', 'ih', 'h')
\`\`\`

**Constraints:** \`0 <= len(s) <= 1000\`. Use slicing, no loops needed.`,
    starterCode: `def slice_parts(s):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'print(slice_parts("abcdefg"))', expected: "('abc', 'efg', 'gfedcba', 'aceg')" },
      { code: 'print(slice_parts("hi"))', expected: "('hi', 'hi', 'ih', 'h')" },
    ],
    hiddenTests: [
      { code: 'print(slice_parts(""))', expected: "('', '', '', '')" },
      { code: 'print(slice_parts("a"))', expected: "('a', 'a', 'a', 'a')" },
      { code: 'print(slice_parts("abc"))', expected: "('abc', 'abc', 'cba', 'ac')" },
      { code: 'print(slice_parts("abcd"))', expected: "('abc', 'bcd', 'dcba', 'ac')" },
      { code: 'print(slice_parts("0123456789"))', expected: "('012', '789', '9876543210', '02468')" },
      { code: 'print(slice_parts("a b c"))', expected: "('a b', 'b c', 'c b a', 'abc')" },
    ],
    solution: `def slice_parts(s):
    return s[:3], s[-3:], s[::-1], s[::2]
`,
    hint: 'Slicing không báo lỗi khi vượt biên: s[:3], s[-3:], s[::-1], s[::2].',
  },
  {
    id: 'ch4-count-substring',
    chapter: 4,
    title: 'Count a substring (overlapping)',
    difficulty: 'medium',
    statement: `Write a function \`count_substring(text, sub)\` that **returns** how many times \`sub\` occurs in \`text\`. Occurrences **may overlap**, and the search is **case-sensitive**.

Note that \`text.count(sub)\` does *not* count overlapping matches, so it is not enough on its own. \`sub\` is never empty.

**Example**

\`\`\`python
print(count_substring("aaaa", "aa"))        # 3
print(count_substring("banana", "ana"))     # 2
print(count_substring("Hello", "l"))        # 2
print(count_substring("Hello", "h"))        # 0
\`\`\`

**Constraints:** \`0 <= len(text) <= 1000\`, \`1 <= len(sub) <= 100\`.`,
    starterCode: `def count_substring(text, sub):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'print(count_substring("aaaa", "aa"))', expected: '3' },
      { code: 'print(count_substring("banana", "ana"))', expected: '2' },
    ],
    hiddenTests: [
      { code: 'print(count_substring("", "a"))', expected: '0' },
      { code: 'print(count_substring("Hello", "h"))', expected: '0' },
      { code: 'print(count_substring("Hello", "l"))', expected: '2' },
      { code: 'print(count_substring("abc", "abcd"))', expected: '0' },
      { code: 'print(count_substring("abc", "abc"))', expected: '1' },
      { code: 'print(count_substring("ababababa", "aba"))', expected: '4' },
      { code: 'print(count_substring("a" * 1000, "aaa"))', expected: '998' },
    ],
    solution: `def count_substring(text, sub):
    count = 0
    start = text.find(sub)
    while start != -1:
        count += 1
        start = text.find(sub, start + 1)
    return count
`,
    hint: 'Dùng text.find(sub, start) lặp lại; sau mỗi lần tìm thấy, tìm tiếp từ vị trí start + 1 (không phải start + len(sub)).',
  },
  {
    id: 'ch4-anagram',
    chapter: 4,
    title: 'Anagram check',
    difficulty: 'medium',
    statement: `Two phrases are *anagrams* if one can be rearranged into the other using exactly the same letters, the same number of times. Ignore upper/lower case and ignore every character that is **not a letter** (spaces, digits, punctuation).

Write a function \`is_anagram(a, b)\` that **returns** \`True\` if \`a\` and \`b\` are anagrams and \`False\` otherwise. Two strings with no letters at all are anagrams of each other.

**Example**

\`\`\`python
print(is_anagram("Listen", "Silent"))            # True
print(is_anagram("Dormitory", "dirty room"))     # True
print(is_anagram("aab", "abb"))                  # False
\`\`\`

**Constraints:** \`0 <= len(a), len(b) <= 1000\`. Use \`str.isalpha()\` to test a character.`,
    starterCode: `def is_anagram(a, b):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'print(is_anagram("Listen", "Silent"))', expected: 'True' },
      { code: 'print(is_anagram("aab", "abb"))', expected: 'False' },
    ],
    hiddenTests: [
      { code: 'print(is_anagram("Dormitory", "dirty room"))', expected: 'True' },
      { code: 'print(is_anagram("", ""))', expected: 'True' },
      { code: 'print(is_anagram("a", ""))', expected: 'False' },
      { code: 'print(is_anagram("abc", "abcc"))', expected: 'False' },
      { code: 'print(is_anagram("Astronomer", "Moon starer!"))', expected: 'True' },
      { code: 'print(is_anagram("123", "?!"))', expected: 'True' },
      { code: 'print(is_anagram("rail safety", "fairy tales"))', expected: 'True' },
      { code: 'print(is_anagram("hello", "world"))', expected: 'False' },
    ],
    solution: `def is_anagram(a, b):
    letters_a = sorted(ch.lower() for ch in a if ch.isalpha())
    letters_b = sorted(ch.lower() for ch in b if ch.isalpha())
    return letters_a == letters_b
`,
    hint: 'Lọc ra các chữ cái (viết thường) của mỗi chuỗi, sắp xếp bằng sorted() rồi so sánh hai danh sách.',
  },
  {
    id: 'ch4-receipt',
    chapter: 4,
    title: 'Formatted receipt',
    difficulty: 'medium',
    statement: `Write a function \`receipt(items)\` that **returns** a single string (lines separated by \`"\\n"\`, no trailing newline). \`items\` is a list of tuples \`(name, qty, price)\`.

Each item produces one line made of:

- \`name\` left-aligned in a field of width 10 (longer names are **not** cut),
- one space,
- \`qty\` right-aligned in a field of width 3,
- the text \` x \` (space, letter x, space),
- \`price\` right-aligned in a field of width 8, with **exactly 2 digits after the decimal point**.

After the item lines add a last line: the word \`TOTAL\` left-aligned in a field of width 10, one space, then the total \`sum(qty * price)\` right-aligned in a field of width 14, with exactly 2 digits after the decimal point.

**Example**

\`\`\`python
print(receipt([("pen", 2, 1.5), ("notebook", 10, 12.25)]))
\`\`\`

prints

\`\`\`
pen          2 x     1.50
notebook    10 x    12.25
TOTAL              125.50
\`\`\`

**Constraints:** \`0 <= len(items) <= 20\`; with no items only the TOTAL line (total \`0.00\`) is returned. Prices are multiples of 0.25 so rounding never matters. Use \`format()\`, f-strings or \`%\`.`,
    starterCode: `def receipt(items):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      {
        code: 'print(receipt([("pen", 2, 1.5), ("notebook", 10, 12.25)]))',
        expected: 'pen          2 x     1.50\nnotebook    10 x    12.25\nTOTAL              125.50',
      },
      { code: 'print(receipt([]))', expected: 'TOTAL                0.00' },
    ],
    hiddenTests: [
      { code: 'print(receipt([("tea", 1, 3.0)]))', expected: 'tea          1 x     3.00\nTOTAL                3.00' },
      {
        code: 'print(receipt([("a", 100, 0.25), ("b", 3, 100.5)]))',
        expected: 'a          100 x     0.25\nb            3 x   100.50\nTOTAL              326.50',
      },
      {
        code: 'print(receipt([("longproductname", 2, 2.75)]))',
        expected: 'longproductname   2 x     2.75\nTOTAL                5.50',
      },
      {
        code: 'print(receipt([("x", 1, 0.0), ("y", 0, 5.0)]))',
        expected: 'x            1 x     0.00\ny            0 x     5.00\nTOTAL                0.00',
      },
      { code: 'print(len(receipt([("milk", 4, 1.25)]).split("\\n")))', expected: '2' },
      { code: 'print(repr(receipt([("z", 1, 1.0)])[-1]))', expected: "'0'" },
    ],
    solution: `def receipt(items):
    lines = []
    total = 0
    for name, qty, price in items:
        lines.append(f"{name:<10} {qty:>3} x {price:>8.2f}")
        total += qty * price
    lines.append(f"{'TOTAL':<10} {total:>14.2f}")
    return "\\n".join(lines)
`,
    hint: 'Dùng f-string với đặc tả định dạng: {name:<10}, {qty:>3}, {price:>8.2f}; nối các dòng bằng "\\n".join(...).',
  },
  {
    id: 'ch4-word-frequency',
    chapter: 4,
    title: 'Word frequency',
    difficulty: 'medium',
    statement: `Write a function \`word_frequency(text)\` that counts how often each word appears in \`text\` and **returns** a list of \`(word, count)\` tuples.

Rules:

- Words are case-insensitive: convert everything to lower case.
- The punctuation characters \`. , ! ? ; :\` are removed (deleted, not replaced by a space) before splitting. Words are separated by whitespace. No other punctuation appears in the input.
- The list is sorted by \`count\` **descending**; words with the same count are ordered **alphabetically** (ascending).
- If there are no words, return an empty list.

**Example**

\`\`\`python
print(word_frequency("The cat and the hat. The end!"))
# [('the', 3), ('and', 1), ('cat', 1), ('end', 1), ('hat', 1)]
\`\`\`

**Constraints:** \`0 <= len(text) <= 5000\`.`,
    starterCode: `def word_frequency(text):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      {
        code: 'print(word_frequency("The cat and the hat. The end!"))',
        expected: "[('the', 3), ('and', 1), ('cat', 1), ('end', 1), ('hat', 1)]",
      },
      { code: 'print(word_frequency(""))', expected: '[]' },
    ],
    hiddenTests: [
      { code: 'print(word_frequency("   "))', expected: '[]' },
      { code: 'print(word_frequency("..., !?"))', expected: '[]' },
      { code: 'print(word_frequency("Go go GO"))', expected: "[('go', 3)]" },
      { code: 'print(word_frequency("b a b a c"))', expected: "[('a', 2), ('b', 2), ('c', 1)]" },
      {
        code: 'print(word_frequency("To be, or not to be: that is the question;"))',
        expected: "[('be', 2), ('to', 2), ('is', 1), ('not', 1), ('or', 1), ('question', 1), ('that', 1), ('the', 1)]",
      },
      { code: 'print(word_frequency("ok. it,s its"))', expected: "[('its', 2), ('ok', 1)]" },
      { code: 'print(word_frequency("one  two\\tone\\ntwo one"))', expected: "[('one', 3), ('two', 2)]" },
    ],
    solution: `def word_frequency(text):
    for p in ".,!?;:":
        text = text.replace(p, "")
    counts = {}
    for word in text.lower().split():
        counts[word] = counts.get(word, 0) + 1
    return sorted(counts.items(), key=lambda item: (-item[1], item[0]))
`,
    hint: 'Dùng replace để xoá dấu câu, dict + get để đếm, rồi sorted với key=lambda kv: (-kv[1], kv[0]).',
  },
  {
    id: 'ch4-decompress',
    chapter: 4,
    title: 'Run-length decoding',
    difficulty: 'hard',
    statement: `A string is compressed with run-length encoding as follows: every character is written once, and if it is repeated consecutively **more than once**, the number of repeats is written right after it as a decimal number (a count of 1 is omitted). For example, \`"aaabccdddddddddddd"\` is encoded as \`"a3bc2d12"\`.

Write a function \`decompress(code)\` that **returns** the original string.

In the encoded text, characters to repeat are **letters only** (upper or lower case, treated as different characters) and counts are always at least 2 and may have several digits. The input is always a valid encoding.

**Example**

\`\`\`python
print(decompress("a3bc2d12"))   # aaabccdddddddddddd
print(decompress("xyz"))        # xyz
print(decompress(""))           # (empty line)
\`\`\`

**Constraints:** \`0 <= len(code) <= 200\`; the decoded string has at most 5000 characters.`,
    starterCode: `def decompress(code):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'print(decompress("a3bc2d12"))', expected: 'aaabccdddddddddddd' },
      { code: 'print(decompress("xyz"))', expected: 'xyz' },
    ],
    hiddenTests: [
      { code: 'print(repr(decompress("")))', expected: "''" },
      { code: 'print(decompress("A2a2"))', expected: 'AAaa' },
      { code: 'print(decompress("z10"))', expected: 'zzzzzzzzzz' },
      { code: 'print(len(decompress("q1000")))', expected: '1000' },
      { code: 'print(decompress("ab2c3d"))', expected: 'abbcccd' },
      { code: 'print(decompress("a2a2"))', expected: 'aaaa' },
      { code: 'print(decompress("m"))', expected: 'm' },
      { code: 'print(decompress("x20y5z"))', expected: 'xxxxxxxxxxxxxxxxxxxxyyyyyz' },
    ],
    solution: `def decompress(code):
    result = ""
    i = 0
    while i < len(code):
        ch = code[i]
        i += 1
        digits = ""
        while i < len(code) and code[i].isdigit():
            digits += code[i]
            i += 1
        result += ch * (int(digits) if digits else 1)
    return result
`,
    hint: 'Duyệt bằng chỉ số i: lấy 1 chữ cái, sau đó gom tiếp các chữ số liền sau (isdigit) thành số lần lặp; nếu không có thì lặp 1 lần.',
  },
  {
    id: 'ch4-longest-unique',
    chapter: 4,
    title: 'Longest substring without repeats',
    difficulty: 'hard',
    statement: `Write a function \`longest_unique(s)\` that **returns** the longest *contiguous* substring of \`s\` in which no character appears twice. Comparison is case-sensitive (\`a\` and \`A\` are different characters, a space is a character too).

If several substrings share the maximum length, return the one that starts **earliest** in \`s\`. For the empty string return the empty string.

**Example**

\`\`\`python
print(longest_unique("abcabcbb"))   # abc
print(longest_unique("bbbb"))       # b
print(longest_unique("pwwkew"))     # wke
\`\`\`

**Constraints:** \`0 <= len(s) <= 2000\`. A solution that checks every substring is too slow for the largest inputs; keep a window and an index of last seen positions.`,
    starterCode: `def longest_unique(s):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'print(longest_unique("abcabcbb"))', expected: 'abc' },
      { code: 'print(longest_unique("pwwkew"))', expected: 'wke' },
    ],
    hiddenTests: [
      { code: 'print(repr(longest_unique("")))', expected: "''" },
      { code: 'print(longest_unique("bbbb"))', expected: 'b' },
      { code: 'print(longest_unique("abba"))', expected: 'ab' },
      { code: 'print(longest_unique("dvdf"))', expected: 'vdf' },
      { code: 'print(longest_unique("aAbBaA"))', expected: 'aAbB' },
      { code: 'print(repr(longest_unique("a b a b")))', expected: "'a b'" },
      { code: 'print(longest_unique("abcdefg"))', expected: 'abcdefg' },
      { code: 'print(len(longest_unique("ab" * 1000)))', expected: '2' },
    ],
    solution: `def longest_unique(s):
    last_seen = {}
    start = 0
    best_start = 0
    best_len = 0
    for i, ch in enumerate(s):
        if ch in last_seen and last_seen[ch] >= start:
            start = last_seen[ch] + 1
        last_seen[ch] = i
        if i - start + 1 > best_len:
            best_len = i - start + 1
            best_start = start
    return s[best_start:best_start + best_len]
`,
    hint: 'Giữ cửa sổ [start, i]; dùng dict ghi vị trí gần nhất của từng ký tự, khi gặp ký tự trùng trong cửa sổ thì dời start lên sau vị trí đó.',
  },
  {
    id: 'ch4-name-sorter',
    chapter: 4,
    title: 'Student name sorter',
    difficulty: 'hard',
    statement: `A list of student names is typed in a messy way. Write a function \`sort_names(names)\` that **returns** a new list of tidy names, ordered as in a Vietnamese class roll:

1. Tidy each name: strip leading/trailing whitespace, collapse runs of whitespace between words into one space, and write every word with a capital first letter followed by lower-case letters (\`"  nGUYEN  van an "\` becomes \`"Nguyen Van An"\`).
2. Sort by the **last word** (the given name), alphabetically, comparing the tidied words.
3. If the last words are equal, sort by the **whole tidied name** alphabetically.

Empty names (nothing but whitespace) are dropped. Equal names are all kept. Do not modify the input list.

**Example**

\`\`\`python
print(sort_names(["tran van binh", "  nguyen thi AN", "LE van an"]))
# ['Le Van An', 'Nguyen Thi An', 'Tran Van Binh']
\`\`\`

**Constraints:** \`0 <= len(names) <= 100\`. Names contain only ASCII letters and whitespace. Ordinary string comparison on the tidied names is the intended alphabetical order.`,
    starterCode: `def sort_names(names):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      {
        code: 'print(sort_names(["tran van binh", "  nguyen thi AN", "LE van an"]))',
        expected: "['Le Van An', 'Nguyen Thi An', 'Tran Van Binh']",
      },
      { code: 'print(sort_names([]))', expected: '[]' },
    ],
    hiddenTests: [
      { code: 'print(sort_names(["   ", ""]))', expected: '[]' },
      { code: 'print(sort_names(["hung"]))', expected: "['Hung']" },
      {
        code: 'print(sort_names(["pham minh tu", "do van hung", "vu thi lan", "bui anh dung"]))',
        expected: "['Bui Anh Dung', 'Do Van Hung', 'Vu Thi Lan', 'Pham Minh Tu']",
      },
      {
        code: 'print(sort_names(["b an", "a an", "C AN"]))',
        expected: "['A An', 'B An', 'C An']",
      },
      {
        code: 'print(sort_names(["le  an", "LE AN", "le an "]))',
        expected: "['Le An', 'Le An', 'Le An']",
      },
      {
        code: 'names = [" zed  b", "amy a"]\nr = sort_names(names)\nprint(r, names)',
        expected: "['Amy A', 'Zed B'] [' zed  b', 'amy a']",
      },
      {
        code: 'print(sort_names(["nguyen van b", "tran thi a", "ha van b", "an c"]))',
        expected: "['Tran Thi A', 'Ha Van B', 'Nguyen Van B', 'An C']",
      },
    ],
    solution: `def sort_names(names):
    tidy = []
    for name in names:
        words = [w.capitalize() for w in name.split()]
        if words:
            tidy.append(" ".join(words))
    return sorted(tidy, key=lambda full: (full.split()[-1], full))
`,
    hint: 'Chuẩn hoá bằng split() + capitalize() + join(); sắp xếp với sorted(key=lambda n: (n.split()[-1], n)).',
  },
]
