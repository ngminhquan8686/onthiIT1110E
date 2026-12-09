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
    explanation: `### Ý tưởng

Duyệt qua từng ký tự của chuỗi và đếm những ký tự thuộc tập nguyên âm. Để không phải xét riêng chữ hoa và chữ thường, ta đưa cả chuỗi về chữ thường trước rồi chỉ cần so với \`"aeiou"\`.

### Từng bước

1. \`count = 0\`: biến đếm bắt đầu từ 0.
2. \`for ch in s.lower():\` duyệt từng ký tự của **bản sao viết thường** của \`s\` (chuỗi gốc không đổi vì chuỗi bất biến).
3. \`if ch in "aeiou":\` toán tử \`in\` kiểm tra ký tự có nằm trong chuỗi nguyên âm hay không; nếu có thì \`count += 1\`.
4. \`return count\`: trả về kết quả, không \`print\` trong hàm.

### Lỗi hay gặp

- Quên \`lower()\` nên bỏ sót \`A, E, I, O, U\` viết hoa.
- Gọi \`s.lower()\` nhưng không dùng kết quả (chuỗi bất biến, \`lower()\` trả về chuỗi mới).
- Dùng \`print(count)\` thay cho \`return count\`: test sẽ in ra \`None\`.
- Tính cả \`y\` là nguyên âm, trong khi đề nói rõ là không.

### Độ phức tạp

- Thời gian: O(n), mỗi ký tự được xét một lần (kiểm tra trong chuỗi 5 ký tự là hằng số).
- Bộ nhớ: O(n), do \`s.lower()\` tạo ra một chuỗi mới cùng độ dài.`,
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
    explanation: `### Ý tưởng

Trước hết "làm sạch" chuỗi: chỉ giữ lại chữ cái và chữ số, đều viết thường. Sau đó một chuỗi là palindrome khi và chỉ khi nó bằng chính nó đảo ngược, mà đảo ngược chuỗi trong Python chỉ là \`[::-1]\`.

### Từng bước

1. \`cleaned = ""\`: chuỗi kết quả rỗng.
2. \`for ch in s:\` duyệt từng ký tự; \`if ch.isalnum():\` chỉ giữ chữ/số.
3. \`cleaned += ch.lower()\`: nối thêm phiên bản viết thường (tạo chuỗi mới mỗi lần, vì chuỗi bất biến).
4. \`return cleaned == cleaned[::-1]\`: so sánh với chuỗi đảo ngược. Chuỗi rỗng đảo ngược vẫn là chuỗi rỗng nên trả về \`True\`, đúng yêu cầu.

### Lỗi hay gặp

- So sánh trực tiếp \`s == s[::-1]\` mà không bỏ dấu câu, khoảng trắng: \`"A man, a plan..."\` sẽ sai.
- Quên đưa về chữ thường: \`"N"\` khác \`"n"\`.
- Dùng \`isalpha()\` thay vì \`isalnum()\` làm mất chữ số (\`"12321"\`).

### Độ phức tạp

- Thời gian: O(n) cho việc lọc và đảo ngược (phép \`+=\` trên chuỗi ngắn ở đây đủ nhanh).
- Bộ nhớ: O(n) cho \`cleaned\` và bản đảo ngược của nó.`,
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
    explanation: `### Ý tưởng

Tách chuỗi thành các từ, chuẩn hoá từng từ, rồi ghép lại bằng đúng một dấu cách. \`split()\` không đối số làm được cả ba việc "bỏ khoảng trắng hai đầu", "gộp khoảng trắng giữa các từ" và "coi tab như khoảng trắng".

### Từng bước

1. \`words = s.split()\`: tách theo mọi loại khoảng trắng, bỏ các phần rỗng. Chuỗi toàn khoảng trắng cho danh sách rỗng.
2. \`w.capitalize()\`: chữ đầu viết hoa, phần còn lại viết thường (\`"hOANG"\` thành \`"Hoang"\`).
3. \`" ".join(...)\`: ghép các từ đã chuẩn hoá bằng một dấu cách. Danh sách rỗng cho chuỗi rỗng \`""\`.

\`\`\`python
"  LE\\tVAN  ".split()   # ['LE', 'VAN']
\`\`\`

### Lỗi hay gặp

- Dùng \`split(" ")\`: nhiều dấu cách liên tiếp sinh ra chuỗi rỗng, và tab không bị tách.
- Dùng \`title()\` cho cả chuỗi vẫn chạy được ở đây, nhưng \`strip()\` một mình không gộp khoảng trắng ở giữa.
- Quên trường hợp chuỗi rỗng hoặc toàn khoảng trắng.

### Độ phức tạp

- Thời gian: O(n), mỗi ký tự được xử lý một số lần cố định.
- Bộ nhớ: O(n) cho danh sách từ và chuỗi kết quả.`,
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
    explanation: `### Ý tưởng

Cả bốn phần đều lấy được bằng một phép cắt chuỗi (slicing). Điểm mấu chốt: slicing **không bao giờ** báo lỗi khi vượt biên, nên chuỗi ngắn hơn 3 ký tự tự động cho cả chuỗi mà không cần \`if\`.

### Từng bước

1. \`s[:3]\`: từ chỉ số 0 đến 2 (chỉ số cuối 3 không được lấy).
2. \`s[-3:]\`: từ ký tự thứ 3 tính từ cuối đến hết chuỗi.
3. \`s[::-1]\`: bước -1, đi từ cuối về đầu, tức là đảo ngược.
4. \`s[::2]\`: bước 2 bắt đầu từ chỉ số 0, lấy các chỉ số 0, 2, 4, ...
5. \`return a, b, c, d\` trả về một tuple bốn phần tử.

### Lỗi hay gặp

- Viết \`s[len(s)-3:]\` với chuỗi ngắn: \`len(s)-3\` âm nên cắt sai (ví dụ \`"hi"\` cho \`"i"\`). \`s[-3:]\` an toàn hơn.
- Nhầm \`s[1::2]\` (chỉ số lẻ) với \`s[::2]\` (chỉ số chẵn).
- Dùng \`s[0] + s[1] + s[2]\` gây \`IndexError\` với chuỗi ngắn.

### Độ phức tạp

- Thời gian: O(n), mỗi phép cắt sao chép tối đa n ký tự.
- Bộ nhớ: O(n) cho các chuỗi mới được tạo.`,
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
    explanation: `### Ý tưởng

\`str.find(sub, start)\` trả về vị trí xuất hiện đầu tiên của \`sub\` tính từ chỉ số \`start\`, hoặc \`-1\` nếu không có. Ta tìm lần lượt; mỗi khi thấy một lần xuất hiện ở vị trí \`p\`, lần tìm tiếp theo bắt đầu từ \`p + 1\` để các lần xuất hiện được phép chồng lên nhau.

### Từng bước

1. \`count = 0\`, \`start = text.find(sub)\`: tìm lần đầu.
2. \`while start != -1:\` còn tìm thấy thì \`count += 1\`.
3. \`start = text.find(sub, start + 1)\`: tìm tiếp từ ngay sau vị trí vừa thấy.
4. Khi \`find\` trả về \`-1\`, vòng lặp dừng và trả về \`count\`.

\`\`\`python
"aaaa".count("aa")   # 2  (không chồng lấn)
# find lần lượt thấy ở 0, 1, 2  ->  3
\`\`\`

### Lỗi hay gặp

- Dùng \`text.count(sub)\`: không đếm các lần chồng lấn.
- Tìm tiếp từ \`start + len(sub)\`: cũng bỏ qua chồng lấn.
- Viết \`while start > 0\`: bỏ sót lần xuất hiện ở chỉ số 0. Phải so với \`-1\`.

### Độ phức tạp

- Thời gian: O(n·m) trong trường hợp xấu (n = len(text), m = len(sub)), vì mỗi lần \`find\` có thể so sánh tới m ký tự ở mỗi vị trí.
- Bộ nhớ: O(1), chỉ dùng vài biến số nguyên.`,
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
    explanation: `### Ý tưởng

Hai cụm từ là anagram khi tập chữ cái của chúng (tính cả số lần lặp) giống hệt nhau. Nếu lấy riêng các chữ cái, viết thường rồi **sắp xếp**, hai anagram sẽ cho ra cùng một danh sách.

### Từng bước

1. \`ch.lower() for ch in a if ch.isalpha()\`: biểu thức sinh lọc ra các chữ cái của \`a\` (bỏ dấu cách, chữ số, dấu câu) và đưa về chữ thường.
2. \`sorted(...)\` sắp xếp chúng thành một danh sách, ví dụ \`"Listen"\` thành \`['e', 'i', 'l', 'n', 's', 't']\`.
3. Làm tương tự với \`b\` để được \`letters_b\`.
4. \`return letters_a == letters_b\`: hai danh sách bằng nhau nghĩa là cùng chữ cái, cùng số lần.

### Lỗi hay gặp

- Chỉ so sánh tập ký tự (\`set\`): \`"aab"\` và \`"abb"\` có cùng tập nhưng không phải anagram.
- Quên bỏ khoảng trắng nên \`"Dormitory"\` và \`"dirty room"\` bị coi là khác.
- Quên \`lower()\`: \`"L"\` và \`"l"\` khác nhau khi so sánh.

### Độ phức tạp

- Thời gian: O(n log n) do sắp xếp (n là độ dài chuỗi dài hơn).
- Bộ nhớ: O(n) cho hai danh sách chữ cái.`,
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
    explanation: `### Ý tưởng

Mỗi dòng của hoá đơn là một f-string có đặc tả định dạng: \`<\` căn trái, \`>\` căn phải, số đứng sau là độ rộng ô, \`.2f\` là đúng 2 chữ số thập phân. Ta gom các dòng vào một danh sách, cộng dồn tổng, rồi nối lại bằng \`"\\n"\`.

### Từng bước

1. \`lines = []\`, \`total = 0\`.
2. \`for name, qty, price in items:\` tách mỗi tuple thành 3 biến.
3. \`f"{name:<10} {qty:>3} x {price:>8.2f}"\`: tên rộng 10 căn trái, một dấu cách, số lượng rộng 3 căn phải, chuỗi \`" x "\`, giá rộng 8 với 2 chữ số thập phân. Tên dài hơn 10 **không** bị cắt.
4. \`total += qty * price\`.
5. Dòng cuối: \`f"{'TOTAL':<10} {total:>14.2f}"\`.
6. \`return "\\n".join(lines)\`: nối các dòng, không có xuống dòng thừa ở cuối.

### Lỗi hay gặp

- Dùng \`round(price, 2)\` thay vì \`.2f\`: \`1.5\` sẽ in ra \`1.5\` chứ không phải \`1.50\`.
- Đếm sai số dấu cách: dấu cách giữa các ô là ký tự riêng, không nằm trong độ rộng ô.
- Cộng chuỗi \`"\\n"\` sau mỗi dòng, để lại dòng trống ở cuối giá trị trả về.
- Quên trường hợp danh sách rỗng: vẫn phải có dòng \`TOTAL\` với \`0.00\`.

### Độ phức tạp

- Thời gian: O(k) với k là số món hàng (mỗi dòng có độ dài gần như cố định).
- Bộ nhớ: O(k) cho danh sách các dòng.`,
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
    explanation: `### Ý tưởng

Ba bước: làm sạch văn bản (xoá dấu câu, viết thường), đếm số lần mỗi từ xuất hiện bằng một dict, rồi sắp xếp các cặp \`(từ, số lần)\` theo số lần giảm dần, cùng số lần thì theo từ tăng dần.

### Từng bước

1. \`for p in ".,!?;:": text = text.replace(p, "")\`: xoá từng loại dấu câu. Phải gán lại \`text = ...\` vì \`replace\` trả về chuỗi mới.
2. \`text.lower().split()\`: viết thường rồi tách theo mọi khoảng trắng (dấu cách, tab, xuống dòng).
3. \`counts[word] = counts.get(word, 0) + 1\`: \`get\` trả về 0 nếu từ chưa có trong dict.
4. \`sorted(counts.items(), key=lambda item: (-item[1], item[0]))\`: khoá sắp xếp là tuple; \`-item[1]\` đảo chiều số lần (lớn trước), \`item[0]\` xếp từ theo bảng chữ cái khi hoà.

### Lỗi hay gặp

- Thay dấu câu bằng dấu cách thay vì xoá: \`"it,s"\` thành hai từ \`it\` và \`s\` thay vì \`its\`.
- Quên gán lại kết quả của \`replace\` (chuỗi bất biến).
- Dùng \`reverse=True\`: đảo luôn thứ tự chữ cái của các từ hoà nhau.
- Dùng \`split(" ")\`: sinh ra từ rỗng khi có nhiều dấu cách hoặc tab.

### Độ phức tạp

- Thời gian: O(n + k log k), n là độ dài văn bản, k là số từ khác nhau (phần sắp xếp).
- Bộ nhớ: O(n) cho chuỗi đã làm sạch và dict đếm.`,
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
    explanation: `### Ý tưởng

Mã nén là chuỗi các "khối": một chữ cái, theo sau là **không hoặc nhiều** chữ số. Ta duyệt bằng chỉ số \`i\`: lấy chữ cái, gom hết các chữ số liền sau thành số lần lặp (không có chữ số thì lặp 1 lần), rồi nhân chuỗi.

### Từng bước

1. \`result = ""\`, \`i = 0\`; \`while i < len(code):\` xử lý từng khối.
2. \`ch = code[i]\`, \`i += 1\`: lấy chữ cái và tiến qua nó.
3. Vòng \`while i < len(code) and code[i].isdigit():\` nối từng chữ số vào \`digits\` và tăng \`i\`. Điều kiện \`i < len(code)\` đứng trước để không truy cập ngoài chuỗi.
4. \`ch * (int(digits) if digits else 1)\`: \`"d" * 12\` cho 12 chữ \`d\`; chuỗi \`digits\` rỗng nghĩa là lặp 1 lần.
5. Hết chuỗi thì \`return result\`.

### Lỗi hay gặp

- Chỉ đọc **một** chữ số sau mỗi chữ cái: \`"d12"\` bị hiểu thành 1 chữ \`d\` rồi lỗi ở \`"2"\`.
- Đảo thứ tự điều kiện thành \`code[i].isdigit() and i < len(code)\` gây \`IndexError\` ở cuối chuỗi.
- Gọi \`int("")\` khi không có chữ số: \`ValueError\`.
- Dùng vòng \`for\` thông thường nên khó "nhảy" qua nhiều chữ số một lúc.

### Độ phức tạp

- Thời gian: O(len(code) + len(kết quả)), mỗi ký tự mã được đọc một lần và mỗi ký tự kết quả được tạo một lần.
- Bộ nhớ: O(len(kết quả)) cho chuỗi giải nén.`,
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
    explanation: `### Ý tưởng

Kỹ thuật "cửa sổ trượt": đoạn \`s[start:i+1]\` luôn là đoạn không có ký tự lặp kết thúc tại \`i\`. Một dict \`last_seen\` lưu vị trí gần nhất của mỗi ký tự. Khi ký tự \`ch\` đã xuất hiện **bên trong** cửa sổ, ta dời \`start\` tới ngay sau lần xuất hiện cũ. Sau mỗi bước, cập nhật đoạn dài nhất.

### Từng bước

1. \`last_seen = {}\`, \`start = 0\`, \`best_start = 0\`, \`best_len = 0\`.
2. \`for i, ch in enumerate(s):\` duyệt cả chỉ số lẫn ký tự.
3. \`if ch in last_seen and last_seen[ch] >= start:\` ký tự trùng nằm trong cửa sổ hiện tại, nên \`start = last_seen[ch] + 1\`.
4. \`last_seen[ch] = i\`: ghi nhận vị trí mới nhất.
5. Nếu \`i - start + 1 > best_len\` (dấu \`>\` nghiêm ngặt) thì lưu độ dài và vị trí bắt đầu mới. Vì dùng \`>\`, đoạn bắt đầu sớm hơn được giữ khi hoà.
6. \`return s[best_start:best_start + best_len]\`; chuỗi rỗng thì \`best_len = 0\` nên trả về \`""\`.

### Lỗi hay gặp

- Thiếu điều kiện \`last_seen[ch] >= start\`: với \`"abba"\`, chữ \`a\` cuối sẽ kéo \`start\` lùi về sau, cho kết quả sai.
- Dùng \`>=\` khi cập nhật kết quả, làm đoạn xuất hiện **sau** thắng khi hoà.
- Thử mọi đoạn con rồi kiểm tra trùng lặp: O(n³), quá chậm với n = 2000.

### Độ phức tạp

- Thời gian: O(n), mỗi ký tự được xét đúng một lần và thao tác với dict là O(1).
- Bộ nhớ: O(k) với k là số ký tự khác nhau trong \`s\`.`,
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
    explanation: `### Ý tưởng

Tách bài thành hai phần độc lập: (1) chuẩn hoá từng tên bằng \`split()\` + \`capitalize()\` + \`join()\`, bỏ tên rỗng; (2) sắp xếp với khoá là tuple \`(tên riêng, họ tên đầy đủ)\`. Python so sánh tuple theo từng phần tử, nên tiêu chí thứ hai chỉ được dùng khi tiêu chí thứ nhất hoà.

### Từng bước

1. \`tidy = []\`: danh sách **mới**, không sửa \`names\`.
2. \`words = [w.capitalize() for w in name.split()]\`: \`split()\` bỏ khoảng trắng thừa, \`capitalize()\` chuẩn hoá chữ hoa/thường.
3. \`if words:\` tên chỉ có khoảng trắng cho danh sách rỗng và bị bỏ qua; ngược lại \`tidy.append(" ".join(words))\`.
4. \`sorted(tidy, key=lambda full: (full.split()[-1], full))\`: \`full.split()[-1]\` là từ cuối (tên riêng); nếu hoà thì so sánh cả họ tên.

\`\`\`python
("An", "Le Van An") < ("An", "Nguyen Thi An")   # True
\`\`\`

### Lỗi hay gặp

- Sắp xếp theo tên **trước khi** chuẩn hoá: \`"AN"\` < \`"an"\` vì chữ hoa đứng trước chữ thường.
- Dùng \`names.sort()\` làm thay đổi danh sách đầu vào.
- Lấy tên riêng bằng \`full[-1]\` (chỉ là ký tự cuối) thay vì \`full.split()[-1]\`.
- Quên bỏ các tên rỗng, gây \`IndexError\` khi lấy \`split()[-1]\`.

### Độ phức tạp

- Thời gian: O(L + k log k · m), L là tổng độ dài các tên, k là số tên, m là độ dài một tên (chi phí so sánh khoá).
- Bộ nhớ: O(L) cho danh sách tên đã chuẩn hoá.`,
    hint: 'Chuẩn hoá bằng split() + capitalize() + join(); sắp xếp với sorted(key=lambda n: (n.split()[-1], n)).',
  },
  {
    id: 'ch4-acronym',
    chapter: 4,
    title: 'Build an acronym',
    difficulty: 'easy',
    statement: `Write a function \`acronym(phrase)\` that **returns** the acronym of \`phrase\`: the first character of every word, written in **upper case**, joined together with nothing in between.

Words are separated by any whitespace (spaces, tabs) **or by hyphens** \`-\`, so \`"metal-oxide"\` counts as two words. Several separators in a row, and separators at the start or end, never create empty words. If the phrase has no words, return the empty string.

**Example**

\`\`\`python
print(acronym("Portable network graphics"))   # PNG
print(acronym("as soon as possible"))         # ASAP
print(acronym("first-in-first-out"))          # FIFO
\`\`\`

**Constraints:** \`0 <= len(phrase) <= 1000\`. Every word starts with a letter.`,
    starterCode: `def acronym(phrase):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'print(acronym("Portable network graphics"))', expected: 'PNG' },
      { code: 'print(acronym("as soon as possible"))', expected: 'ASAP' },
    ],
    hiddenTests: [
      { code: 'print(repr(acronym("")))', expected: "''" },
      { code: 'print(repr(acronym("   ")))', expected: "''" },
      { code: 'print(acronym("  hyper   text\\tmarkup language "))', expected: 'HTML' },
      { code: 'print(acronym("Complementary metal-oxide semiconductor"))', expected: 'CMOS' },
      { code: 'print(acronym("first-in-first-out"))', expected: 'FIFO' },
      { code: 'print(acronym("--x--y"))', expected: 'XY' },
      { code: 'print(acronym("python"))', expected: 'P' },
    ],
    solution: `def acronym(phrase):
    result = ""
    for word in phrase.replace("-", " ").split():
        result += word[0].upper()
    return result
`,
    explanation: `### Ý tưởng

Biến mọi dấu gạch nối thành dấu cách, khi đó \`split()\` không đối số tách được tất cả các từ (và tự bỏ phần rỗng). Với mỗi từ, lấy ký tự đầu \`word[0]\`, viết hoa và nối vào kết quả.

### Từng bước

1. \`result = ""\`: chuỗi kết quả rỗng.
2. \`phrase.replace("-", " ")\`: \`"metal-oxide"\` thành \`"metal oxide"\`.
3. \`.split()\`: tách theo mọi khoảng trắng; dấu cách/tab/gạch nối liên tiếp không sinh ra từ rỗng.
4. \`result += word[0].upper()\`: ký tự đầu của từ, viết hoa.
5. \`return result\`; nếu không có từ nào thì vòng lặp không chạy và trả về \`""\`.

### Lỗi hay gặp

- Dùng \`split(" ")\`: nhiều dấu cách liên tiếp tạo ra chuỗi rỗng, và \`""[0]\` gây \`IndexError\`.
- Quên xử lý dấu gạch nối, nên \`"first-in-first-out"\` chỉ cho \`"F"\`.
- Quên \`upper()\`: \`"as soon as possible"\` cho \`"asap"\`.

### Độ phức tạp

- Thời gian: O(n), \`replace\` và \`split\` đều duyệt chuỗi một lần.
- Bộ nhớ: O(n) cho chuỗi sau khi thay thế và danh sách từ.`,
    hint: 'Replace every "-" with a space, then split() with no argument; take word[0].upper() of each word.',
  },
  {
    id: 'ch4-char-stats',
    chapter: 4,
    title: 'Character statistics',
    difficulty: 'easy',
    statement: `Write a program that reads **one line** of text from the keyboard with \`input()\` and counts its characters in four groups:

- **Upper**: upper-case letters (\`str.isupper()\`),
- **Lower**: lower-case letters (\`str.islower()\`),
- **Digits**: the digits \`0\`-\`9\` (\`str.isdigit()\`),
- **Other**: every other character, including spaces and punctuation.

Print exactly four lines in this order and format (one space after each colon):

\`\`\`
Upper: <count>
Lower: <count>
Digits: <count>
Other: <count>
\`\`\`

Do not print any prompt text in \`input()\`.

**Example**

Input:

\`\`\`
Hello World 2024!
\`\`\`

Output:

\`\`\`
Upper: 2
Lower: 8
Digits: 4
Other: 3
\`\`\`

**Constraints:** the line has at most 1000 ASCII characters and may be empty.`,
    starterCode: `# YOUR CODE HERE
`,
    sampleTests: [
      { stdin: 'Hello World 2024!\n', code: '', expected: 'Upper: 2\nLower: 8\nDigits: 4\nOther: 3' },
      { stdin: 'abc\n', code: '', expected: 'Upper: 0\nLower: 3\nDigits: 0\nOther: 0' },
    ],
    hiddenTests: [
      { stdin: '\n', code: '', expected: 'Upper: 0\nLower: 0\nDigits: 0\nOther: 0' },
      { stdin: 'ABC123\n', code: '', expected: 'Upper: 3\nLower: 0\nDigits: 3\nOther: 0' },
      { stdin: '   \n', code: '', expected: 'Upper: 0\nLower: 0\nDigits: 0\nOther: 3' },
      { stdin: 'Python 3.12 is FUN!!\n', code: '', expected: 'Upper: 4\nLower: 7\nDigits: 3\nOther: 6' },
      { stdin: 'a1B2c3D4\n', code: '', expected: 'Upper: 2\nLower: 2\nDigits: 4\nOther: 0' },
      { stdin: '#$%^&*()_+\n', code: '', expected: 'Upper: 0\nLower: 0\nDigits: 0\nOther: 10' },
    ],
    solution: `s = input()
upper = lower = digits = other = 0
for ch in s:
    if ch.isupper():
        upper += 1
    elif ch.islower():
        lower += 1
    elif ch.isdigit():
        digits += 1
    else:
        other += 1
print(f"Upper: {upper}")
print(f"Lower: {lower}")
print(f"Digits: {digits}")
print(f"Other: {other}")
`,
    explanation: `### Ý tưởng

Đọc cả dòng bằng \`input()\` (kết quả luôn là chuỗi), duyệt từng ký tự và xếp nó vào đúng **một** trong bốn nhóm bằng chuỗi \`if / elif / else\`. Nhóm \`else\` gom mọi ký tự còn lại, nên tổng bốn số luôn bằng độ dài dòng.

### Từng bước

1. \`s = input()\`: đọc một dòng, không có ký tự xuống dòng ở cuối.
2. \`upper = lower = digits = other = 0\`: khởi tạo bốn biến đếm.
3. \`for ch in s:\` với mỗi ký tự, lần lượt thử \`ch.isupper()\`, \`ch.islower()\`, \`ch.isdigit()\`; không khớp nhóm nào thì \`other += 1\`.
4. Bốn lệnh \`print(f"Upper: {upper}")\` ... in đúng định dạng, mỗi nhóm một dòng.

### Lỗi hay gặp

- Dùng nhiều \`if\` độc lập thay vì \`elif\` rồi \`else\`: một ký tự có thể bị đếm vào "Other" dù đã là chữ cái.
- In thêm lời nhắc như \`input("Enter: ")\`: lời nhắc xuất hiện trong output và test bị sai.
- Quên đếm dấu cách vào nhóm "Other".
- Sai định dạng: thiếu dấu cách sau dấu hai chấm, hoặc in tất cả trên một dòng.

### Độ phức tạp

- Thời gian: O(n), mỗi ký tự được kiểm tra một lần.
- Bộ nhớ: O(n) cho dòng vừa đọc; các biến đếm là O(1).`,
    hint: 'Use one if / elif / elif / else chain per character so each character lands in exactly one group.',
  },
  {
    id: 'ch4-mask-secret',
    chapter: 4,
    title: 'Mask a secret',
    difficulty: 'easy',
    statement: `Card numbers and passwords are often shown with most characters hidden. Write a function \`mask_secret(s)\` that **returns** a string of the same length as \`s\` where every character **except the last 4** is replaced by \`#\`. Spaces and other characters are masked too.

If \`s\` has 4 characters or fewer, return it unchanged.

**Example**

\`\`\`python
print(mask_secret("4111222233334444"))   # ############4444
print(mask_secret("abc"))                # abc
print(mask_secret("abcde"))              # #bcde
\`\`\`

**Constraints:** \`0 <= len(s) <= 1000\`. Try to solve it with slicing and string repetition, without a loop.`,
    starterCode: `def mask_secret(s):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'print(mask_secret("4111222233334444"))', expected: '############4444' },
      { code: 'print(mask_secret("abc"))', expected: 'abc' },
    ],
    hiddenTests: [
      { code: 'print(repr(mask_secret("")))', expected: "''" },
      { code: 'print(mask_secret("abcd"))', expected: 'abcd' },
      { code: 'print(mask_secret("abcde"))', expected: '#bcde' },
      { code: 'print(mask_secret("my pass word"))', expected: '########word' },
      { code: 'print(mask_secret("x" * 1000).count("#"))', expected: '996' },
    ],
    solution: `def mask_secret(s):
    return "#" * (len(s) - 4) + s[-4:]
`,
    explanation: `### Ý tưởng

Kết quả gồm hai phần: \`len(s) - 4\` dấu \`#\`, rồi 4 ký tự cuối của \`s\`. Cả hai phần đều có sẵn trong Python: phép lặp chuỗi \`*\` và cắt chuỗi \`s[-4:]\`. Hay ở chỗ trường hợp chuỗi ngắn được xử lý **tự động**, không cần \`if\`.

### Từng bước

1. \`"#" * (len(s) - 4)\`: lặp \`#\` đúng số lần cần che. Khi \`len(s) <= 4\`, số lần là 0 hoặc âm, và \`"#" * k\` với \`k <= 0\` cho chuỗi rỗng.
2. \`s[-4:]\`: 4 ký tự cuối; nếu chuỗi ngắn hơn thì slicing trả về cả chuỗi, không báo lỗi.
3. Nối hai phần bằng \`+\` và \`return\`.

\`\`\`python
"#" * -2      # ''
"abc"[-4:]    # 'abc'
\`\`\`

### Lỗi hay gặp

- Viết \`s[len(s) - 4:]\` với chuỗi ngắn: chỉ số âm làm cắt sai (\`"abc"[-1:]\` chỉ còn \`"c"\`).
- Dùng \`s.replace(...)\` để che: \`replace\` thay theo **giá trị** ký tự, nên có thể che nhầm cả 4 ký tự cuối.
- Cố gán \`s[i] = "#"\`: chuỗi bất biến, gây \`TypeError\`.

### Độ phức tạp

- Thời gian: O(n) để tạo chuỗi kết quả độ dài n.
- Bộ nhớ: O(n) cho chuỗi kết quả.`,
    hint: 'Combine "#" * (len(s) - 4) with the slice s[-4:]; a negative repeat count gives an empty string.',
  },
  {
    id: 'ch4-caesar-cipher',
    chapter: 4,
    title: 'Caesar cipher',
    difficulty: 'medium',
    statement: `In a *Caesar cipher* every letter is shifted a fixed number of places along the alphabet, wrapping around from \`z\` back to \`a\`. With a shift of 3, \`a\` becomes \`d\`, \`x\` becomes \`a\`.

Write a function \`caesar(text, shift)\` that **returns** the encoded text:

- English letters \`a\`-\`z\` and \`A\`-\`Z\` are shifted by \`shift\` places and **keep their case**,
- every other character (digits, spaces, punctuation) is copied unchanged,
- \`shift\` can be any integer: negative values shift backwards (so they decode), and values larger than 26 wrap around.

Use \`ord()\` to get a character's code and \`chr()\` to turn a code back into a character.

**Example**

\`\`\`python
print(caesar("Hello, World!", 3))    # Khoor, Zruog!
print(caesar("abc xyz", 1))          # bcd yza
print(caesar("Khoor, Zruog!", -3))   # Hello, World!
\`\`\`

**Constraints:** \`0 <= len(text) <= 1000\`, \`-10**6 <= shift <= 10**6\`. The text contains only ASCII characters.`,
    starterCode: `def caesar(text, shift):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'print(caesar("Hello, World!", 3))', expected: 'Khoor, Zruog!' },
      { code: 'print(caesar("abc xyz", 1))', expected: 'bcd yza' },
    ],
    hiddenTests: [
      { code: 'print(caesar("Khoor, Zruog!", -3))', expected: 'Hello, World!' },
      { code: 'print(repr(caesar("", 5)))', expected: "''" },
      { code: 'print(caesar("Zebra", 26))', expected: 'Zebra' },
      { code: 'print(caesar("Zebra", 27))', expected: 'Afcsb' },
      { code: 'print(caesar("Python 3.12", -55))', expected: 'Mvqelk 3.12' },
      { code: 'print(caesar(caesar("Round Trip!", 11), -11))', expected: 'Round Trip!' },
      { code: 'print(caesar("ABCXYZ", 1000))', expected: 'MNOJKL' },
    ],
    solution: `def caesar(text, shift):
    result = ""
    for ch in text:
        if "a" <= ch <= "z":
            result += chr((ord(ch) - ord("a") + shift) % 26 + ord("a"))
        elif "A" <= ch <= "Z":
            result += chr((ord(ch) - ord("A") + shift) % 26 + ord("A"))
        else:
            result += ch
    return result
`,
    explanation: `### Ý tưởng

Đổi mỗi chữ cái thành vị trí của nó trong bảng chữ cái (0 đến 25), cộng \`shift\`, lấy **phần dư cho 26** để quay vòng, rồi đổi ngược về ký tự. Chữ thường và chữ hoa có điểm gốc khác nhau (\`ord("a")\` và \`ord("A")\`) nên xử lý trong hai nhánh riêng; ký tự khác giữ nguyên.

### Từng bước

1. \`result = ""\`; \`for ch in text:\` duyệt từng ký tự.
2. \`if "a" <= ch <= "z":\` so sánh chuỗi theo mã ký tự, kiểm tra ch là chữ thường tiếng Anh.
3. \`ord(ch) - ord("a")\` cho vị trí 0..25; \`+ shift\`; \`% 26\` đưa về 0..25 (trong Python, \`%\` với số dương luôn cho kết quả không âm, kể cả khi \`shift\` âm); \`+ ord("a")\` rồi \`chr(...)\` để được ký tự mới.
4. Nhánh \`elif "A" <= ch <= "Z":\` làm y hệt với gốc \`ord("A")\`.
5. \`else: result += ch\`: chữ số, dấu cách, dấu câu giữ nguyên.

\`\`\`python
(ord("x") - ord("a") + 3) % 26   # 0  ->  chr(0 + 97) = 'a'
(1 - 55) % 26                    # 24 (không âm)
\`\`\`

### Lỗi hay gặp

- Quên \`% 26\`: \`chr(ord("z") + 1)\` là \`"{"\`, không quay về \`"a"\`.
- Áp \`% 26\` lên \`ord(ch) + shift\` mà không trừ gốc trước: kết quả sai hoàn toàn.
- Dùng \`ch.isalpha()\` rồi chỉ một công thức: chữ hoa sẽ bị biến thành chữ thường (hoặc ngược lại).
- Cố sửa trực tiếp \`text[i] = ...\`: chuỗi bất biến, phải xây chuỗi mới.

### Độ phức tạp

- Thời gian: O(n), mỗi ký tự xử lý trong thời gian hằng.
- Bộ nhớ: O(n) cho chuỗi kết quả.`,
    hint: 'For a lower-case letter: chr((ord(ch) - ord("a") + shift) % 26 + ord("a")); do the same with "A" for upper case.',
  },
  {
    id: 'ch4-password-check',
    chapter: 4,
    title: 'Password strength report',
    difficulty: 'medium',
    statement: `Write a function \`check_password(pw)\` that checks a password against six rules and **returns** a report string.

Check the rules **in this order**; each broken rule contributes its message:

| Rule | Message if broken |
|---|---|
| at least 8 characters long | \`too short\` |
| contains an upper-case letter | \`no uppercase\` |
| contains a lower-case letter | \`no lowercase\` |
| contains a digit | \`no digit\` |
| contains at least one of the characters \`!@#$%^&*\` | \`no special\` |
| contains **no** space character \`" "\` | \`has space\` |

If every rule holds, return \`"OK"\`. Otherwise return the messages of the broken rules joined by \`"; "\` (semicolon and one space), in the table's order.

**Example**

\`\`\`python
print(check_password("Abcdef1!"))     # OK
print(check_password("abc"))          # too short; no uppercase; no digit; no special
print(check_password("Pass word1"))   # no special; has space
\`\`\`

**Constraints:** \`0 <= len(pw) <= 100\`, ASCII characters only. Only the eight listed characters count as special (\`?\` does not).`,
    starterCode: `def check_password(pw):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'print(check_password("Abcdef1!"))', expected: 'OK' },
      { code: 'print(check_password("abc"))', expected: 'too short; no uppercase; no digit; no special' },
    ],
    hiddenTests: [
      { code: 'print(check_password(""))', expected: 'too short; no uppercase; no lowercase; no digit; no special' },
      { code: 'print(check_password("ABCDEFGH"))', expected: 'no lowercase; no digit; no special' },
      { code: 'print(check_password("Abc 12345!"))', expected: 'has space' },
      { code: 'print(check_password("Pass word1"))', expected: 'no special; has space' },
      { code: 'print(check_password("aB3$aB3$"))', expected: 'OK' },
      { code: 'print(check_password("12345678"))', expected: 'no uppercase; no lowercase; no special' },
      { code: 'print(check_password("Abcdefg1?"))', expected: 'no special' },
    ],
    solution: `def check_password(pw):
    problems = []
    if len(pw) < 8:
        problems.append("too short")
    if not any(ch.isupper() for ch in pw):
        problems.append("no uppercase")
    if not any(ch.islower() for ch in pw):
        problems.append("no lowercase")
    if not any(ch.isdigit() for ch in pw):
        problems.append("no digit")
    if not any(ch in "!@#$%^&*" for ch in pw):
        problems.append("no special")
    if " " in pw:
        problems.append("has space")
    if not problems:
        return "OK"
    return "; ".join(problems)
`,
    explanation: `### Ý tưởng

Kiểm tra lần lượt sáu quy tắc, mỗi quy tắc là một lệnh \`if\` **độc lập** (không dùng \`elif\`, vì một mật khẩu có thể vi phạm nhiều quy tắc cùng lúc). Mỗi quy tắc bị vi phạm thêm thông báo vào danh sách; cuối cùng ghép danh sách bằng \`"; ".join(...)\`.

### Từng bước

1. \`problems = []\`: danh sách thông báo lỗi.
2. \`len(pw) < 8\` thì thêm \`"too short"\`.
3. \`any(ch.isupper() for ch in pw)\`: \`True\` nếu **có ít nhất một** ký tự thoả điều kiện. Đặt \`not\` phía trước để phát hiện "không có chữ hoa". Tương tự cho \`islower()\`, \`isdigit()\` và \`ch in "!@#$%^&*"\`.
4. \`" " in pw\`: toán tử \`in\` kiểm tra chuỗi con, phát hiện dấu cách.
5. \`if not problems: return "OK"\`: danh sách rỗng nghĩa là đạt mọi quy tắc.
6. \`return "; ".join(problems)\`: thứ tự thêm vào chính là thứ tự trong bảng.

\`\`\`python
any(ch.isdigit() for ch in "abc1")   # True
\`\`\`

### Lỗi hay gặp

- Dùng \`elif\` nên chỉ báo được lỗi đầu tiên.
- Kiểm tra \`pw.isupper()\` cho cả chuỗi: hàm này hỏi "mọi chữ cái đều hoa?", không phải "có chữ hoa?".
- Ghép thông báo bằng \`", "\` hoặc để thừa \`"; "\` ở cuối.
- Coi \`?\` hay \`_\` là ký tự đặc biệt dù đề chỉ cho tám ký tự.

### Độ phức tạp

- Thời gian: O(n), có năm lần duyệt chuỗi (mỗi lần tối đa n ký tự), mỗi phép \`in "!@#$%^&*"\` là hằng số.
- Bộ nhớ: O(1) ngoài danh sách thông báo (tối đa 6 phần tử).`,
    hint: 'Use six independent if statements (not elif), collect messages in a list, and use any(...) to ask "is there at least one ...".',
  },
  {
    id: 'ch4-camel-snake',
    chapter: 4,
    title: 'camelCase and snake_case',
    difficulty: 'medium',
    statement: `Programmers name variables in different styles. Write **two** functions:

**\`camel_to_snake(name)\`** returns \`name\` in snake_case: every upper-case letter is replaced by an underscore \`_\` followed by the same letter in lower case. Exception: an upper-case letter at index 0 is only lower-cased (no leading underscore). All other characters are copied unchanged. Each upper-case letter is handled on its own, so \`"HTTPServer"\` becomes \`"h_t_t_p_server"\`.

**\`snake_to_camel(name)\`** returns \`name\` in camelCase: split \`name\` at the underscores and **drop empty pieces**. The first piece is kept as it is; every following piece gets its first character upper-cased (the rest is unchanged). The pieces are then joined with nothing in between. If there are no pieces, return the empty string.

**Example**

\`\`\`python
print(camel_to_snake("myVariableName"))   # my_variable_name
print(snake_to_camel("my_variable_name")) # myVariableName
print(snake_to_camel("__init__"))         # init
\`\`\`

**Constraints:** \`0 <= len(name) <= 200\`. Input to \`camel_to_snake\` contains only ASCII letters and digits; input to \`snake_to_camel\` contains only lower-case letters, digits and underscores.`,
    starterCode: `def camel_to_snake(name):
    # YOUR CODE HERE
    pass


def snake_to_camel(name):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'print(camel_to_snake("myVariableName"))', expected: 'my_variable_name' },
      { code: 'print(snake_to_camel("my_variable_name"))', expected: 'myVariableName' },
    ],
    hiddenTests: [
      { code: 'print(camel_to_snake("camelCase"), snake_to_camel("total_count"))', expected: 'camel_case totalCount' },
      { code: 'print(camel_to_snake("Hello"))', expected: 'hello' },
      { code: 'print(camel_to_snake("HTTPServer"))', expected: 'h_t_t_p_server' },
      { code: 'print(repr(camel_to_snake("")), repr(snake_to_camel("")))', expected: "'' ''" },
      { code: 'print(camel_to_snake("value2Go"))', expected: 'value2_go' },
      { code: 'print(snake_to_camel("__init__"))', expected: 'init' },
      { code: 'print(snake_to_camel("x"), camel_to_snake("x"))', expected: 'x x' },
      { code: 'print(snake_to_camel("var_2x_y"))', expected: 'var2xY' },
      { code: 'print(snake_to_camel(camel_to_snake("parseJsonData")))', expected: 'parseJsonData' },
      { code: 'print(repr(snake_to_camel("___")))', expected: "''" },
    ],
    solution: `def camel_to_snake(name):
    result = ""
    for i, ch in enumerate(name):
        if ch.isupper():
            if i > 0:
                result += "_"
            result += ch.lower()
        else:
            result += ch
    return result


def snake_to_camel(name):
    parts = [p for p in name.split("_") if p != ""]
    if not parts:
        return ""
    result = parts[0]
    for p in parts[1:]:
        result += p[0].upper() + p[1:]
    return result
`,
    explanation: `### Ý tưởng

**camel_to_snake**: duyệt từng ký tự kèm chỉ số; gặp chữ hoa thì chèn \`_\` (trừ khi ở vị trí 0) rồi nối chữ thường tương ứng.

**snake_to_camel**: \`split("_")\` tách thành các mảnh, lọc bỏ mảnh rỗng; giữ nguyên mảnh đầu, các mảnh sau viết hoa ký tự đầu rồi nối lại.

### Từng bước

1. \`for i, ch in enumerate(name):\` có cả chỉ số \`i\` để biết ký tự có đứng đầu không.
2. \`if ch.isupper():\` nếu \`i > 0\` thì \`result += "_"\`; sau đó \`result += ch.lower()\`. Ký tự khác (chữ thường, chữ số) được nối nguyên.
3. \`parts = [p for p in name.split("_") if p != ""]\`: \`"__init__".split("_")\` cho \`['', '', 'init', '', '']\`, lọc còn \`['init']\`.
4. \`if not parts: return ""\` tránh lỗi \`parts[0]\` khi danh sách rỗng.
5. \`result = parts[0]\`, rồi với mỗi \`p\` trong \`parts[1:]\`: \`p[0].upper() + p[1:]\` (ghép slice vì chuỗi bất biến, không gán \`p[0] = ...\` được).

### Lỗi hay gặp

- Dùng \`p.capitalize()\` khi mảnh có chữ hoa ở giữa: \`capitalize\` hạ phần còn lại về chữ thường (ở bài này đầu vào toàn chữ thường nên chỉ cần cẩn thận).
- Không lọc mảnh rỗng: \`""[0]\` gây \`IndexError\` với \`"__init__"\`.
- Thêm \`_\` cả trước chữ hoa ở vị trí 0, cho \`"_hello"\`.
- Dùng \`title()\` cho cả chuỗi: \`"var_2x_y".title()\` thành \`"Var_2X_Y"\`, sai yêu cầu.

### Độ phức tạp

- Thời gian: O(n) cho mỗi hàm (một lần duyệt / một lần \`split\`).
- Bộ nhớ: O(n) cho chuỗi kết quả và danh sách mảnh.`,
    hint: 'camel_to_snake: loop with enumerate and add "_" before an upper-case letter unless i == 0. snake_to_camel: split("_"), drop empty pieces, then piece[0].upper() + piece[1:].',
  },
  {
    id: 'ch4-valid-ipv4',
    chapter: 4,
    title: 'Validate an IPv4 address',
    difficulty: 'medium',
    statement: `An IPv4 address is written as four numbers separated by dots, for example \`192.168.1.1\`. Write a function \`is_valid_ipv4(s)\` that **returns** \`True\` if \`s\` is a valid address and \`False\` otherwise.

\`s\` is valid when **all** of these hold:

- splitting \`s\` at \`.\` gives exactly **4** parts,
- every part is non-empty and consists **only of the digits** \`0\`-\`9\` (no signs, spaces or letters),
- every part has **no leading zero**, except the part \`"0"\` itself (\`"01"\` and \`"00"\` are invalid),
- every part's value is between \`0\` and \`255\` inclusive.

**Example**

\`\`\`python
print(is_valid_ipv4("192.168.1.1"))   # True
print(is_valid_ipv4("256.1.1.1"))     # False
print(is_valid_ipv4("01.2.3.4"))      # False
print(is_valid_ipv4("1..2.3"))        # False
\`\`\`

**Constraints:** \`0 <= len(s) <= 100\`, ASCII characters only. Leading/trailing spaces make the address invalid.`,
    starterCode: `def is_valid_ipv4(s):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'print(is_valid_ipv4("192.168.1.1"))', expected: 'True' },
      { code: 'print(is_valid_ipv4("256.1.1.1"))', expected: 'False' },
    ],
    hiddenTests: [
      { code: 'print(is_valid_ipv4("0.0.0.0"), is_valid_ipv4("255.255.255.255"))', expected: 'True True' },
      { code: 'print(is_valid_ipv4("01.2.3.4"), is_valid_ipv4("10.0.0.00"))', expected: 'False False' },
      { code: 'print(is_valid_ipv4("1.2.3"), is_valid_ipv4("1.2.3.4.5"))', expected: 'False False' },
      { code: 'print(is_valid_ipv4("1..2.3"), is_valid_ipv4("1.2.3.4."))', expected: 'False False' },
      { code: 'print(is_valid_ipv4("a.b.c.d"), is_valid_ipv4("1.2.3.-4"))', expected: 'False False' },
      { code: 'print(is_valid_ipv4(" 1.2.3.4"), is_valid_ipv4(""))', expected: 'False False' },
      { code: 'print(is_valid_ipv4("10.20.30.40"))', expected: 'True' },
    ],
    solution: `def is_valid_ipv4(s):
    parts = s.split(".")
    if len(parts) != 4:
        return False
    for part in parts:
        if not part.isdigit():
            return False
        if len(part) > 1 and part[0] == "0":
            return False
        if int(part) > 255:
            return False
    return True
`,
    explanation: `### Ý tưởng

Tách chuỗi tại dấu chấm và kiểm tra từng điều kiện theo thứ tự "rẻ trước, đắt sau". Gặp bất kỳ phần nào sai thì \`return False\` ngay; vượt qua tất cả thì \`return True\`.

### Từng bước

1. \`parts = s.split(".")\`: \`"1..2.3"\` cho \`['1', '', '2', '3']\`, \`"1.2.3.4."\` cho 5 phần (phần cuối rỗng).
2. \`if len(parts) != 4: return False\`.
3. \`if not part.isdigit():\` \`isdigit()\` trả về \`False\` với chuỗi rỗng, với \`"-4"\`, \`" 1"\`, \`"a"\`; nên một lệnh này loại cả phần rỗng lẫn ký tự lạ.
4. \`len(part) > 1 and part[0] == "0"\`: có số 0 đứng đầu mà không phải chính \`"0"\`.
5. \`int(part) > 255\`: chỉ gọi \`int\` **sau khi** chắc chắn \`part\` toàn chữ số nên không bao giờ gây \`ValueError\`.
6. Vòng lặp kết thúc mà không bị loại thì \`return True\`.

### Lỗi hay gặp

- Gọi \`int(part)\` trước khi kiểm tra \`isdigit()\`: \`int("")\` hoặc \`int("a")\` gây lỗi, còn \`int(" 1")\` và \`int("-4")\` lại **không** lỗi nên lọt qua.
- Quên kiểm tra số 0 đứng đầu: \`"01"\` có giá trị 1 hợp lệ nhưng đề cấm.
- Dùng \`return True\` bên trong vòng lặp, chỉ kiểm tra phần đầu tiên.
- Đếm dấu chấm bằng \`s.count(".") == 3\` mà quên các phần rỗng.

### Độ phức tạp

- Thời gian: O(n), \`split\` và các kiểm tra đều tuyến tính theo độ dài chuỗi.
- Bộ nhớ: O(n) cho danh sách các phần.`,
    hint: 'Split at ".", require exactly 4 parts, and for each part check isdigit() before calling int(); reject a part longer than 1 that starts with "0".',
  },
  {
    id: 'ch4-justify',
    chapter: 4,
    title: 'Full text justification',
    difficulty: 'hard',
    statement: `Word processors can *justify* text so that every line has exactly the same width. Write a function \`justify(text, width)\` that **returns a list of lines**, each exactly \`width\` characters long.

1. **Words** are the pieces of \`text\` separated by whitespace (\`text.split()\`).
2. **Filling (greedy):** put as many words on the current line as fit when they are separated by single spaces (total length \`<= width\`). The next word that does not fit starts a new line.
3. **Normal lines** (every line except the last one) with **two or more** words: spread spaces between the words so the line length is exactly \`width\`. Spaces are distributed as evenly as possible; when they do not divide evenly, the gaps **on the left** get one extra space.
4. **The last line**, and any line holding **a single word**: words separated by single spaces, then padded with spaces **on the right** up to \`width\`.

If \`text\` has no words, return an empty list.

**Example**

\`\`\`python
for line in justify("This is an example of text justification.", 16):
    print("|" + line + "|")
\`\`\`

prints

\`\`\`
|This    is    an|
|example  of text|
|justification.  |
\`\`\`

**Constraints:** \`1 <= width <= 100\`; every word is at most \`width\` characters long; at most 2000 words.`,
    starterCode: `def justify(text, width):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      {
        code: 'for line in justify("This is an example of text justification.", 16):\n    print("|" + line + "|")',
        expected: '|This    is    an|\n|example  of text|\n|justification.  |',
      },
      {
        code: 'for line in justify("What must be acknowledged shall be", 12):\n    print("|" + line + "|")',
        expected: '|What must be|\n|acknowledged|\n|shall be    |',
      },
    ],
    hiddenTests: [
      { code: 'print(justify("", 10), justify("   ", 5))', expected: '[] []' },
      { code: 'print(justify("hello", 5), justify("hi", 6))', expected: "['hello'] ['hi    ']" },
      {
        code: 'for line in justify("a b c d e f g", 3):\n    print("|" + line + "|")',
        expected: '|a b|\n|c d|\n|e f|\n|g  |',
      },
      {
        code: 'for line in justify("Science is what we understand well enough to explain to a computer. Art is everything else we do", 20):\n    print("|" + line + "|")',
        expected:
          '|Science  is  what we|\n|understand      well|\n|enough to explain to|\n|a  computer.  Art is|\n|everything  else  we|\n|do                  |',
      },
      { code: 'print(justify("aa  bb\\tcc", 8))', expected: "['aa bb cc']" },
      { code: 'print(justify("one two", 3))', expected: "['one', 'two']" },
      { code: 'print(len(justify("word " * 2000, 50)))', expected: '200' },
    ],
    solution: `def justify(text, width):
    words = text.split()
    lines = []
    i = 0
    while i < len(words):
        # choose the words for this line: words[i:j]
        j = i + 1
        length = len(words[i])
        while j < len(words) and length + 1 + len(words[j]) <= width:
            length += 1 + len(words[j])
            j += 1
        line_words = words[i:j]
        gaps = len(line_words) - 1
        if j == len(words) or gaps == 0:
            line = " ".join(line_words).ljust(width)
        else:
            spaces = width - (length - gaps)
            line = ""
            for k in range(gaps):
                extra = 1 if k < spaces % gaps else 0
                line += line_words[k] + " " * (spaces // gaps + extra)
            line += line_words[-1]
        lines.append(line)
        i = j
    return lines
`,
    explanation: `### Ý tưởng

Làm hai việc cho từng dòng: **chọn từ** (tham lam: thêm từ chừng nào tổng độ dài với một dấu cách giữa các từ vẫn \`<= width\`) và **phân bố khoảng trắng**. Tổng số dấu cách cần chèn là \`width\` trừ tổng độ dài các từ; chia đều cho \`gaps\` khe, phần dư \`spaces % gaps\` dồn cho các khe bên trái, mỗi khe thêm một dấu cách.

### Từng bước

1. \`words = text.split()\`; \`i\` là chỉ số từ đầu tiên của dòng đang xây.
2. Vòng \`while j < len(words) and length + 1 + len(words[j]) <= width:\` mở rộng dòng; \`length\` là độ dài khi các từ cách nhau đúng một dấu cách.
3. \`line_words = words[i:j]\`, \`gaps = len(line_words) - 1\`.
4. Dòng cuối (\`j == len(words)\`) hoặc dòng một từ (\`gaps == 0\`): \`" ".join(line_words).ljust(width)\`, \`ljust\` thêm dấu cách bên phải cho đủ \`width\`.
5. Dòng thường: \`spaces = width - (length - gaps)\` (\`length - gaps\` chính là tổng độ dài các từ). Khe thứ \`k\` nhận \`spaces // gaps\` dấu cách, cộng thêm 1 nếu \`k < spaces % gaps\`. Từ cuối cùng nối sau vòng lặp, không có khe theo sau.
6. \`i = j\` để sang dòng tiếp theo; hết từ thì trả về \`lines\`.

\`\`\`python
# "This", "is", "an" với width 16: chữ dài 8, spaces = 8, gaps = 2
# mỗi khe 8 // 2 = 4 dấu cách, dư 0  ->  "This    is    an"
\`\`\`

### Lỗi hay gặp

- Căn đều cả dòng cuối: dòng cuối phải căn trái rồi bù dấu cách bên phải.
- Chia \`spaces / gaps\` cho dòng một từ: \`gaps = 0\` gây \`ZeroDivisionError\`, nên phải xử lý riêng.
- Dồn dấu cách dư sang khe **bên phải** thay vì bên trái.
- Quên dấu cách tối thiểu khi chọn từ (so \`length + len(words[j])\` thay vì \`length + 1 + len(words[j])\`), làm dòng bị tràn.

### Độ phức tạp

- Thời gian: O(N) với N là tổng độ dài văn bản: mỗi từ được chọn đúng một lần và mỗi ký tự của kết quả được tạo một lần.
- Bộ nhớ: O(N) cho danh sách từ và các dòng kết quả.`,
    hint: 'Build one line at a time: grow it greedily while length + 1 + len(next word) <= width, then give each gap spaces // gaps spaces plus one extra for the first spaces % gaps gaps.',
  },
  {
    id: 'ch4-align-table',
    chapter: 4,
    title: 'Align a comma-separated table',
    difficulty: 'hard',
    statement: `Write a program that reads a small comma-separated table from the keyboard and prints it neatly aligned.

**Input**

- The first line holds an integer \`n\` (\`n >= 1\`), the number of rows.
- Each of the next \`n\` lines holds one row: fields separated by commas \`,\`. Every row has the same number of fields. The first row is the **header**.

**Processing**

- Remove leading and trailing spaces from every field (\`" 7 "\` becomes \`"7"\`). Fields may be empty.
- The width of a column is the length of its longest (stripped) field, header included.
- Header fields are always **left-aligned**. In the other rows a field made only of digits (\`field.isdigit()\` is \`True\`) is **right-aligned**; every other field (including an empty one) is **left-aligned**.

**Output**

- Each row is printed as its padded fields joined by \`" | "\` (space, bar, space).
- Right after the header print a separator line: for each column, \`-\` repeated *column width* times, joined by \`"-+-"\`.

Trailing spaces at the end of a line are ignored by the grader.

**Example**

Input:

\`\`\`
3
Name,Age,City
An,20,Ha Noi
Binh Minh,7,Hue
\`\`\`

Output:

\`\`\`
Name      | Age | City
----------+-----+-------
An        |  20 | Ha Noi
Binh Minh |   7 | Hue
\`\`\`

**Constraints:** \`1 <= n <= 50\`, at most 10 columns, every field at most 30 characters, fields never contain commas.`,
    starterCode: `# YOUR CODE HERE
`,
    sampleTests: [
      {
        stdin: '3\nName,Age,City\nAn,20,Ha Noi\nBinh Minh,7,Hue\n',
        code: '',
        expected: 'Name      | Age | City\n----------+-----+-------\nAn        |  20 | Ha Noi\nBinh Minh |   7 | Hue',
      },
      { stdin: '1\nOnly,Header\n', code: '', expected: 'Only | Header\n-----+-------' },
    ],
    hiddenTests: [
      { stdin: '2\n id , name \n 7 , x \n', code: '', expected: 'id | name\n---+-----\n 7 | x' },
      {
        stdin: '4\nItem,Qty,Code\npen,120,A1\nnotebook,5,007\ntape,,B\n',
        code: '',
        expected: 'Item     | Qty | Code\n---------+-----+-----\npen      | 120 | A1\nnotebook |   5 |  007\ntape     |     | B',
      },
      { stdin: '2\nx\n12345\n', code: '', expected: 'x\n-----\n12345' },
      { stdin: '3\nA,B\n1,22\n333,4\n', code: '', expected: 'A   | B\n----+---\n  1 | 22\n333 |  4' },
      {
        stdin: '3\n10,Score\n5,ninety\n-3,7\n',
        code: '',
        expected: '10 | Score\n---+-------\n 5 | ninety\n-3 |      7',
      },
    ],
    solution: `n = int(input())
rows = []
for _ in range(n):
    rows.append([field.strip() for field in input().split(",")])

widths = []
for c in range(len(rows[0])):
    widths.append(max(len(row[c]) for row in rows))

for r, row in enumerate(rows):
    cells = []
    for c, field in enumerate(row):
        if r > 0 and field.isdigit():
            cells.append(field.rjust(widths[c]))
        else:
            cells.append(field.ljust(widths[c]))
    print(" | ".join(cells))
    if r == 0:
        print("-+-".join("-" * w for w in widths))
`,
    explanation: `### Ý tưởng

Không thể in ngay khi đọc, vì độ rộng mỗi cột phụ thuộc vào **mọi** dòng. Vì vậy chia làm ba pha: (1) đọc hết các dòng và tách thành các ô đã \`strip()\`; (2) tính độ rộng từng cột bằng \`max\` độ dài; (3) in từng dòng với \`ljust\` / \`rjust\`, và in dòng phân cách ngay sau tiêu đề.

### Từng bước

1. \`n = int(input())\`: \`input()\` trả về chuỗi nên phải đổi sang số.
2. \`input().split(",")\` tách một dòng thành các ô; \`field.strip()\` bỏ dấu cách hai đầu mỗi ô. \`rows\` là danh sách các dòng, mỗi dòng là danh sách ô.
3. \`widths.append(max(len(row[c]) for row in rows))\`: độ rộng cột \`c\` là độ dài ô dài nhất trong cột đó.
4. \`for r, row in enumerate(rows):\` với mỗi ô, nếu \`r > 0\` (không phải tiêu đề) và \`field.isdigit()\` thì \`rjust\`, ngược lại \`ljust\`. Lưu ý \`"".isdigit()\` và \`"-3".isdigit()\` đều là \`False\`, nên ô rỗng và số âm được căn trái.
5. \`print(" | ".join(cells))\` in dòng.
6. Khi \`r == 0\`: \`"-+-".join("-" * w for w in widths)\` in dòng phân cách.

\`\`\`python
"20".rjust(3)    # ' 20'
"An".ljust(9)    # 'An       '
\`\`\`

### Lỗi hay gặp

- Tính độ rộng trước khi \`strip()\`, làm cột rộng hơn cần thiết.
- Căn phải cả các ô chữ số ở dòng tiêu đề (ví dụ \`10\` ở tiêu đề phải căn trái).
- Dùng \`split(", ")\` hoặc quên \`strip()\` nên \`" 7 "\` không được nhận ra là số.
- Ghép dòng phân cách bằng \`"-|-"\` hay \`"+"\` sai định dạng: dòng phân cách dài đúng bằng dòng dữ liệu chỉ khi dùng \`"-+-"\`.

### Độ phức tạp

- Thời gian: O(T), T là tổng số ký tự của bảng: mỗi ô được tách, đo và in một số lần cố định.
- Bộ nhớ: O(T) vì phải lưu toàn bộ bảng trước khi in.`,
    hint: 'Read every row first (split(",") then strip() each field), compute each column width with max(len(...)), then print using ljust/rjust and " | ".join(...).',
  },
]
