import type { Problem } from './types'

export const ch8: Problem[] = [
  {
    id: 'ch8-point',
    chapter: 8,
    title: 'Point class',
    difficulty: 'easy',
    statement: `Define a class \`Point\` that represents a point in the plane.

- \`Point(x=0, y=0)\` creates a point; the coordinates are stored in the public attributes \`x\` and \`y\`.
- \`move(dx, dy)\` shifts the point **in place** by \`dx\` and \`dy\` (it returns nothing).
- \`str(p)\` must be exactly \`(x, y)\` — an opening parenthesis, \`x\`, a comma and one space, \`y\`, a closing parenthesis.

**Example**

\`\`\`python
p = Point(1, 2)
print(p)         # (1, 2)
p.move(3, -5)
print(p)         # (4, -3)
print(Point())   # (0, 0)
\`\`\`

**Constraints:** coordinates are ints or floats; just print them with \`str()\` (no rounding).`,
    starterCode: `class Point:
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'p = Point(1, 2)\nprint(p)\np.move(3, -5)\nprint(p)', expected: '(1, 2)\n(4, -3)' },
      { code: 'print(Point())', expected: '(0, 0)' },
    ],
    hiddenTests: [
      { code: 'p = Point(3, 4)\np.move(1, 1)\nprint(p)', expected: '(4, 5)' },
      { code: 'p = Point(1, 1)\np.move(-3, 2)\np.move(0, 0)\nprint(p)', expected: '(-2, 3)' },
      { code: 'print(Point(1.5, 2))', expected: '(1.5, 2)' },
      { code: 'a = Point(1, 2)\nb = Point(1, 2)\na.move(1, 1)\nprint(a, b)', expected: '(2, 3) (1, 2)' },
      { code: 'p = Point(7, 8)\nprint(p.x, p.y)', expected: '7 8' },
      { code: 'p = Point(0, 0)\nprint(p.move(1, 1))\nprint(p.x, p.y)', expected: 'None\n1 1' },
      { code: 'print(Point(y=5))', expected: '(0, 5)' },
    ],
    solution: `class Point:
    def __init__(self, x=0, y=0):
        self.x = x
        self.y = y

    def move(self, dx, dy):
        self.x += dx
        self.y += dy

    def __str__(self):
        return "(" + str(self.x) + ", " + str(self.y) + ")"
`,
    explanation: `### Ý tưởng
Lớp là bản thiết kế, mỗi đối tượng \`Point\` giữ hai thuộc tính riêng \`x\` và \`y\`. \`move\` sửa trực tiếp hai thuộc tính đó (in place), còn \`__str__\` chỉ dựng chuỗi để \`print\` dùng.

### Từng bước
1. \`def __init__(self, x=0, y=0)\`: giá trị mặc định cho phép gọi \`Point()\` hay \`Point(y=5)\`. Hai dòng \`self.x = x\`, \`self.y = y\` lưu toạ độ vào chính đối tượng.
2. \`move(self, dx, dy)\`: \`self.x += dx\` và \`self.y += dy\`. Hàm không có \`return\` nên trả về \`None\`, đúng như đề yêu cầu.
3. \`__str__\` trả về \`"(" + str(self.x) + ", " + str(self.y) + ")"\`. Dùng \`str()\` nên số giữ nguyên dạng: \`1.5\` vẫn là \`1.5\`, \`2\` vẫn là \`2\`.

### Lỗi hay gặp
- Viết \`x = x\` thay vì \`self.x = x\` trong \`__init__\`: đó chỉ là biến cục bộ, đối tượng không có thuộc tính \`x\`.
- \`__str__\` dùng \`print(...)\` thay vì \`return\`: khi \`print(p)\` sẽ gặp \`TypeError: __str__ returned non-string\`.
- \`move\` tạo và trả về một \`Point\` mới thay vì sửa chính nó: test in lại \`p\` sẽ thấy toạ độ cũ.
- Quên dấu cách sau dấu phẩy: \`(1,2)\` khác \`(1, 2)\`.

### Độ phức tạp
- Thời gian: O(1) cho mọi phương thức.
- Bộ nhớ: O(1) cho mỗi đối tượng.`,
    hint: 'Dùng __init__(self, x=0, y=0) để gán self.x, self.y; __str__ phải trả về chuỗi (return, không print).',
  },
  {
    id: 'ch8-student-getset',
    chapter: 8,
    title: 'Student with getters and setters',
    difficulty: 'easy',
    statement: `Define a class \`Student\` in the "getter / setter" style used in the lectures.

- \`Student(name, score)\` stores the name and the score (assume the initial score is valid).
- \`get_name()\` returns the name; \`get_score()\` returns the score.
- \`set_score(new_score)\`: if \`0 <= new_score <= 100\` the score is changed and the method returns \`True\`; otherwise the score is **left unchanged** and the method returns \`False\`.
- \`str(s)\` must be exactly \`name: score\` (for example \`An: 85\`).

**Example**

\`\`\`python
s = Student("An", 85)
print(s)                 # An: 85
print(s.set_score(90))   # True
print(s.set_score(120))  # False
print(s.get_score())     # 90
\`\`\`

**Constraints:** scores are integers.`,
    starterCode: `class Student:
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 's = Student("An", 85)\nprint(s)\nprint(s.set_score(90))\nprint(s.set_score(120))\nprint(s.get_score())', expected: 'An: 85\nTrue\nFalse\n90' },
      { code: 's = Student("Binh", 50)\nprint(s.get_name())', expected: 'Binh' },
    ],
    hiddenTests: [
      { code: 's = Student("C", 10)\nprint(s.set_score(-1))\nprint(s.get_score())', expected: 'False\n10' },
      { code: 's = Student("C", 10)\nprint(s.set_score(0))\nprint(s.get_score())', expected: 'True\n0' },
      { code: 's = Student("C", 10)\nprint(s.set_score(100))\nprint(s.get_score())', expected: 'True\n100' },
      { code: 's = Student("C", 10)\nprint(s.set_score(101))\nprint(s)', expected: 'False\nC: 10' },
      { code: 'a = Student("A", 1)\nb = Student("B", 2)\na.set_score(99)\nprint(a, b)', expected: 'A: 99 B: 2' },
      { code: 's = Student("Lan", 70)\ns.set_score(80)\ns.set_score(500)\nprint(str(s))', expected: 'Lan: 80' },
    ],
    solution: `class Student:
    def __init__(self, name, score):
        self.name = name
        self.score = score

    def get_name(self):
        return self.name

    def get_score(self):
        return self.score

    def set_score(self, new_score):
        if 0 <= new_score <= 100:
            self.score = new_score
            return True
        return False

    def __str__(self):
        return self.name + ": " + str(self.score)
`,
    explanation: `### Ý tưởng
Đây là kiểu đóng gói trong slide: thuộc tính được đọc qua \`get_...\` và chỉ được đổi qua \`set_...\`. Nhờ đi qua setter, lớp có chỗ để **kiểm tra dữ liệu** trước khi gán: điểm ngoài đoạn [0, 100] bị từ chối và giá trị cũ được giữ nguyên.

### Từng bước
1. \`__init__(self, name, score)\` lưu \`self.name\` và \`self.score\` (đề cho biết điểm ban đầu hợp lệ nên không cần kiểm tra).
2. \`get_name\` và \`get_score\` chỉ \`return\` thuộc tính tương ứng.
3. \`set_score\`: điều kiện \`if 0 <= new_score <= 100:\` (so sánh nối chuỗi của Python). Nếu đúng thì gán \`self.score = new_score\` rồi \`return True\`; nếu sai thì bỏ qua phép gán và \`return False\`.
4. \`__str__\` ghép \`self.name + ": " + str(self.score)\`; cần \`str()\` vì không thể cộng chuỗi với số nguyên.

### Lỗi hay gặp
- Gán \`self.score = new_score\` **trước** khi kiểm tra: điểm sai đã ghi đè điểm cũ dù hàm trả về \`False\`.
- Dùng \`<\` thay vì \`<=\`: biên 0 và 100 bị từ chối nhầm.
- Quên \`return True\` ở nhánh hợp lệ: hàm trả về \`None\` và test in ra \`None\`.
- Viết \`self.name + ": " + self.score\`: \`TypeError\` vì cộng chuỗi với \`int\`.

### Độ phức tạp
- Thời gian: O(1) cho mỗi phương thức.
- Bộ nhớ: O(1) cho mỗi đối tượng.`,
    hint: 'set_score kiểm tra điều kiện 0 <= new_score <= 100 trước khi gán; nhớ trả về True/False.',
  },
  {
    id: 'ch8-parse-ints',
    chapter: 8,
    title: 'Sum the valid integers',
    difficulty: 'easy',
    statement: `Write a function \`parse_ints(items)\` that takes a list of **strings**. Each string that can be converted with \`int(...)\` counts as valid; the others are invalid.

The function **returns** a tuple \`(total, invalid_count)\`: the sum of all valid numbers and how many strings were invalid. Use \`try\` / \`except ValueError\` — the function must never crash.

**Example**

\`\`\`python
print(parse_ints(["4", "x", "5"]))        # (9, 1)
print(parse_ints(["-3", " 7 ", "3.5"]))   # (4, 1)
\`\`\`

(\`int(" 7 ")\` works, \`int("3.5")\` does not.)

**Constraints:** \`0 <= len(items) <= 1000\`; every item is a string (possibly empty).`,
    starterCode: `def parse_ints(items):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'print(parse_ints(["4", "x", "5"]))', expected: '(9, 1)' },
      { code: 'print(parse_ints(["-3", " 7 ", "3.5"]))', expected: '(4, 1)' },
    ],
    hiddenTests: [
      { code: 'print(parse_ints(["1", "2", "3"]))', expected: '(6, 0)' },
      { code: 'print(parse_ints([]))', expected: '(0, 0)' },
      { code: 'print(parse_ints(["a", "b"]))', expected: '(0, 2)' },
      { code: 'print(parse_ints(["-3", " 7 ", "3.5", ""]))', expected: '(4, 2)' },
      { code: 'print(parse_ints(["10", "ten", "20", "", "30"]))', expected: '(60, 2)' },
      { code: 'print(parse_ints(["+5", "1e3"]))', expected: '(5, 1)' },
      { code: 'print(type(parse_ints(["1"])))', expected: "<class 'tuple'>" },
    ],
    solution: `def parse_ints(items):
    total = 0
    invalid = 0
    for s in items:
        try:
            total += int(s)
        except ValueError:
            invalid += 1
    return total, invalid
`,
    explanation: `### Ý tưởng
Thay vì tự kiểm tra chuỗi có phải số hay không (rất dễ sót trường hợp như \`" 7 "\`, \`"+5"\`, \`"-3"\`), ta cứ **thử** chuyển bằng \`int(s)\` và bắt lỗi \`ValueError\` khi thất bại. Đây là phong cách "thử rồi xử lý lỗi" của Python.

### Từng bước
1. Khởi tạo \`total = 0\` và \`invalid = 0\`.
2. Duyệt \`for s in items:\`. Trong khối \`try\`, dòng \`total += int(s)\` chỉ cộng khi \`int(s)\` thành công.
3. Nếu \`int(s)\` ném \`ValueError\` (ví dụ \`"x"\`, \`""\`, \`"3.5"\`), khối \`except ValueError:\` chạy và tăng \`invalid += 1\`; vòng lặp tiếp tục với phần tử sau.
4. \`return total, invalid\` trả về một tuple \`(total, invalid)\`.

\`\`\`python
try:
    total += int(s)
except ValueError:
    invalid += 1
\`\`\`

### Lỗi hay gặp
- Dùng \`s.isdigit()\` để kiểm tra: sai với số âm \`"-3"\`, chuỗi có dấu cách \`" 7 "\` và \`"+5"\`.
- Viết \`except:\` trống hoặc \`except Exception:\`: chạy được nhưng che mất các lỗi thật khác; chỉ nên bắt đúng \`ValueError\`.
- Đặt \`try\` bao ngoài cả vòng \`for\`: gặp chuỗi lỗi đầu tiên là thoát vòng lặp, bỏ sót các phần tử sau.
- Trả về list \`[total, invalid]\` thay vì tuple: test in ra \`[9, 1]\` thay vì \`(9, 1)\`.

### Độ phức tạp
- Thời gian: O(n · L) với n phần tử, L là độ dài chuỗi.
- Bộ nhớ: O(1) ngoài danh sách đầu vào.`,
    hint: 'Bọc int(s) trong try/except ValueError; nếu lỗi thì tăng bộ đếm invalid, ngược lại cộng vào total.',
  },
  {
    id: 'ch8-fraction',
    chapter: 8,
    title: 'Fraction with operators',
    difficulty: 'medium',
    statement: `Define a class \`Fraction\` for exact rational numbers.

- \`Fraction(num, den)\` is always stored **reduced** (divide both by their gcd — you may use \`math.gcd\`) with a **positive denominator** (the sign lives in the numerator). So \`Fraction(2, 4)\` is 1/2 and \`Fraction(3, -6)\` is -1/2. \`Fraction(0, 5)\` becomes 0/1.
- If \`den == 0\`, raise \`ZeroDivisionError\`.
- \`a + b\` and \`a * b\` return **new** \`Fraction\` objects (the operands are not modified).
- \`a == b\` is \`True\` when both fractions have the same value.
- \`str(f)\` is \`"n/d"\`, except that when the denominator is 1 it is just \`"n"\`.

**Example**

\`\`\`python
print(Fraction(1, 2) + Fraction(1, 3))   # 5/6
print(Fraction(2, 3) * Fraction(3, 4))   # 1/2
print(Fraction(4, 2))                    # 2
print(Fraction(1, 2) == Fraction(2, 4))  # True
\`\`\`

**Constraints:** numerators and denominators are integers.`,
    starterCode: `import math


class Fraction:
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'print(Fraction(1, 2) + Fraction(1, 3))\nprint(Fraction(2, 3) * Fraction(3, 4))', expected: '5/6\n1/2' },
      { code: 'print(Fraction(4, 2))\nprint(Fraction(1, 2) == Fraction(2, 4))', expected: '2\nTrue' },
    ],
    hiddenTests: [
      { code: 'print(Fraction(3, -6))', expected: '-1/2' },
      { code: 'print(Fraction(6, -9))', expected: '-2/3' },
      { code: 'print(Fraction(0, 5))', expected: '0' },
      { code: 'print(Fraction(1, 3) + Fraction(2, 3))', expected: '1' },
      { code: 'print(Fraction(1, 6) + Fraction(1, 3))', expected: '1/2' },
      { code: 'print(Fraction(-1, 2) + Fraction(1, 2))', expected: '0' },
      { code: 'print(Fraction(1, 2) * Fraction(0, 3))', expected: '0' },
      { code: 'print(Fraction(-1, 2) == Fraction(1, -2))\nprint(Fraction(1, 2) == Fraction(1, 3))', expected: 'True\nFalse' },
      { code: 'a = Fraction(1, 2)\nb = a + a\nprint(a, b)', expected: '1/2 1' },
      { code: "try:\n    Fraction(1, 0)\nexcept Exception as e:\n    print(str(type(e)) + ' was raised')", expected: "<class 'ZeroDivisionError'> was raised" },
    ],
    solution: `import math


class Fraction:
    def __init__(self, num, den):
        if den == 0:
            raise ZeroDivisionError("denominator is zero")
        if den < 0:
            num, den = -num, -den
        g = math.gcd(num, den)
        self.num = num // g
        self.den = den // g

    def __add__(self, other):
        return Fraction(self.num * other.den + other.num * self.den,
                        self.den * other.den)

    def __mul__(self, other):
        return Fraction(self.num * other.num, self.den * other.den)

    def __eq__(self, other):
        return self.num == other.num and self.den == other.den

    def __str__(self):
        if self.den == 1:
            return str(self.num)
        return str(self.num) + "/" + str(self.den)
`,
    explanation: `### Ý tưởng
Mỗi phân số được **chuẩn hoá ngay trong \`__init__\`**: tối giản và mẫu luôn dương. Khi mọi phân số đều ở dạng chuẩn, hai phân số bằng nhau khi và chỉ khi tử và mẫu giống hệt nhau, và \`__add__\`, \`__mul__\` chỉ cần tạo \`Fraction\` mới để được chuẩn hoá tự động.

### Từng bước
1. \`if den == 0: raise ZeroDivisionError(...)\`: kiểm tra lỗi trước mọi thứ.
2. \`if den < 0: num, den = -num, -den\`: chuyển dấu lên tử, nên \`Fraction(3, -6)\` thành \`-3/6\`.
3. \`g = math.gcd(num, den)\` rồi \`self.num = num // g\`, \`self.den = den // g\`. \`math.gcd\` luôn trả về số không âm, và \`math.gcd(0, 5) == 5\` nên \`0/5\` thành \`0/1\`.
4. \`__add__\`: \`a/b + c/d = (a·d + c·b) / (b·d)\`, trả về \`Fraction(...)\` mới (constructor tự tối giản). \`__mul__\`: \`Fraction(a·c, b·d)\`.
5. \`__eq__\` so sánh \`self.num == other.num and self.den == other.den\`.
6. \`__str__\`: nếu \`self.den == 1\` chỉ in tử, ngược lại in \`"n/d"\`.

### Lỗi hay gặp
- Không đưa dấu về tử số: \`Fraction(1, -2)\` in \`1/-2\` và \`==\` với \`Fraction(-1, 2)\` cho \`False\`.
- Dùng \`/\` thay vì \`//\` khi chia cho gcd: tử, mẫu thành \`float\` và in ra \`1.0/2.0\`.
- Sửa \`self\` trong \`__add__\` (\`self.num = ...\`) thay vì tạo đối tượng mới: toán hạng bị thay đổi.
- Không định nghĩa \`__eq__\`: \`==\` so sánh danh tính đối tượng nên \`Fraction(1, 2) == Fraction(2, 4)\` là \`False\`.

### Độ phức tạp
- Thời gian: O(log(min(|num|, |den|))) cho mỗi lần tạo phân số (thuật toán Euclid trong \`gcd\`); các phép toán còn lại O(1).
- Bộ nhớ: O(1) cho mỗi phân số.`,
    hint: 'Trong __init__: đổi dấu nếu den < 0, chia cho math.gcd(num, den). Vì luôn lưu dạng tối giản nên __eq__ chỉ cần so sánh num và den.',
  },
  {
    id: 'ch8-animal-rabbit',
    chapter: 8,
    title: 'Animal and Rabbit',
    difficulty: 'medium',
    statement: `Practise inheritance and class variables.

**\`Animal\`**
- A **class variable** \`count\` starts at \`0\` and increases by 1 every time *any* animal (including a \`Rabbit\`) is created.
- \`Animal(name)\` stores \`name\` in \`self.name\`.
- \`speak()\` returns \`"<name> makes a sound"\`.
- \`eat(food)\` returns \`"<name> eats <food>"\`.

**\`Rabbit(Animal)\`**
- \`Rabbit(name)\` must call the parent constructor (so \`Animal.count\` still increases) and also starts with the instance attribute \`jumps = 0\`.
- \`speak()\` is **overridden** and returns \`"<name> squeaks"\`.
- \`jump()\` adds 1 to \`jumps\` and returns the new value.
- \`eat\` is inherited unchanged.

**Example**

\`\`\`python
r = Rabbit("Bun")
print(r.speak())      # Bun squeaks
print(r.eat("hay"))   # Bun eats hay
print(r.jump(), r.jump())   # 1 2
print(Animal.count)   # 1
\`\`\`

**Constraints:** all returned values are strings except \`jump()\` (an int). Do not print inside the methods.`,
    starterCode: `class Animal:
    # YOUR CODE HERE
    pass


class Rabbit(Animal):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'Animal.count = 0\nr = Rabbit("Bun")\nprint(r.speak())\nprint(r.eat("hay"))\nprint(r.jump(), r.jump())\nprint(Animal.count)', expected: 'Bun squeaks\nBun eats hay\n1 2\n1' },
      { code: 'a = Animal("Tom")\nprint(a.speak())', expected: 'Tom makes a sound' },
    ],
    hiddenTests: [
      { code: 'Animal.count = 0\nAnimal("a")\nRabbit("b")\nRabbit("c")\nprint(Animal.count)', expected: '3' },
      { code: 'print(isinstance(Rabbit("x"), Animal))\nprint(isinstance(Animal("x"), Rabbit))', expected: 'True\nFalse' },
      { code: 'for x in [Animal("A"), Rabbit("R")]:\n    print(x.speak())', expected: 'A makes a sound\nR squeaks' },
      { code: 'print(Rabbit("z").jumps)', expected: '0' },
      { code: 'r = Rabbit("a")\nq = Rabbit("b")\nr.jump()\nr.jump()\nq.jump()\nprint(r.jumps, q.jumps)', expected: '2 1' },
      { code: 'print(hasattr(Animal("a"), "jump"))', expected: 'False' },
      { code: 'print(Animal("Tom").eat("fish"))', expected: 'Tom eats fish' },
      { code: 'Animal.count = 0\nRabbit("a")\nprint(Rabbit.count, Animal.count)', expected: '1 1' },
    ],
    solution: `class Animal:
    count = 0

    def __init__(self, name):
        self.name = name
        Animal.count += 1

    def speak(self):
        return self.name + " makes a sound"

    def eat(self, food):
        return self.name + " eats " + food


class Rabbit(Animal):
    def __init__(self, name):
        super().__init__(name)
        self.jumps = 0

    def speak(self):
        return self.name + " squeaks"

    def jump(self):
        self.jumps += 1
        return self.jumps
`,
    explanation: `### Ý tưởng
\`count\` là **thuộc tính của lớp** (dùng chung cho mọi đối tượng), còn \`name\`, \`jumps\` là **thuộc tính của đối tượng**. \`Rabbit\` kế thừa \`Animal\`: dùng lại \`__init__\` và \`eat\` của lớp cha, ghi đè \`speak\` và thêm \`jump\`.

### Từng bước
1. \`count = 0\` khai báo ngay trong thân lớp \`Animal\` (ngoài mọi phương thức).
2. \`Animal.__init__\` gán \`self.name = name\` và tăng \`Animal.count += 1\` (ghi rõ tên lớp).
3. \`speak\` và \`eat\` trả về chuỗi ghép từ \`self.name\`.
4. \`Rabbit.__init__\` gọi \`super().__init__(name)\`, nhờ đó \`name\` được gán và bộ đếm tăng; sau đó mới tạo \`self.jumps = 0\`.
5. \`Rabbit.speak\` ghi đè, trả về \`"<name> squeaks"\`; \`jump\` tăng \`self.jumps\` rồi \`return self.jumps\`.

\`\`\`python
class Rabbit(Animal):
    def __init__(self, name):
        super().__init__(name)   # tăng Animal.count
        self.jumps = 0
\`\`\`

### Lỗi hay gặp
- Viết \`self.count += 1\`: Python đọc \`count\` của lớp rồi **tạo thuộc tính riêng** cho đối tượng; \`Animal.count\` vẫn là 0.
- Quên \`super().__init__(name)\` trong \`Rabbit\`: thỏ không có \`self.name\` và bộ đếm không tăng.
- Khai báo \`jumps = 0\` ở mức lớp rồi \`Rabbit.jumps += 1\`: mọi con thỏ dùng chung số lần nhảy.
- \`print\` trong phương thức thay vì \`return\`: test in thêm \`None\`.

### Độ phức tạp
- Thời gian: O(1) cho mỗi phương thức.
- Bộ nhớ: O(1) cho mỗi đối tượng.`,
    hint: 'Tăng bộ đếm bằng Animal.count += 1 (không phải self.count). Trong Rabbit.__init__ gọi super().__init__(name) rồi mới gán self.jumps.',
  },
  {
    id: 'ch8-bank-account',
    chapter: 8,
    title: 'Bank account with exceptions',
    difficulty: 'medium',
    statement: `The exception class \`InsufficientFundsError\` is given (it is only used for raising). Write the class \`BankAccount\`:

- \`BankAccount(owner, balance=0)\` — raise \`ValueError\` if \`balance < 0\`.
- \`get_balance()\` returns the current balance, keeping its type: if every amount is an \`int\`, the balance stays an \`int\` (\`120\`, not \`120.0\`) — do not convert to \`float\`.
- \`deposit(amount)\` — raise \`ValueError\` if \`amount <= 0\`; otherwise add it.
- \`withdraw(amount)\` — raise \`ValueError\` if \`amount <= 0\`; raise \`InsufficientFundsError\` if \`amount > balance\`; otherwise subtract it. Withdrawing exactly the whole balance is allowed.
- \`transfer(other, amount)\` — withdraw from \`self\` and deposit into \`other\`. If the withdrawal fails, **neither** account changes and the same exception propagates.
- \`str(acc)\` is \`"<owner>: <balance>"\` with the balance printed with exactly 2 digits after the decimal point (for example \`Lan: 120.00\`).

**Example**

\`\`\`python
a = BankAccount("Lan", 100)
a.deposit(50)
a.withdraw(30)
print(a)   # Lan: 120.00
try:
    a.withdraw(500)
except InsufficientFundsError:
    print("not enough money")
\`\`\`

**Constraints:** amounts are ints or floats. A failed operation never changes any balance.`,
    starterCode: `class InsufficientFundsError(Exception):
    pass  # only used for raising, nothing to change here


class BankAccount:
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'a = BankAccount("Lan", 100)\na.deposit(50)\na.withdraw(30)\nprint(a)\nprint(a.get_balance())', expected: 'Lan: 120.00\n120' },
      { code: "a = BankAccount('Lan', 10)\ntry:\n    a.withdraw(500)\nexcept Exception as e:\n    print(str(type(e)) + ' was raised')", expected: "<class '__main__.InsufficientFundsError'> was raised" },
    ],
    hiddenTests: [
      { code: 'print(BankAccount("Bo"))', expected: 'Bo: 0.00' },
      { code: 'a = BankAccount("A", 10.5)\na.deposit(0.25)\nprint(a.get_balance())\nprint(a)', expected: '10.75\nA: 10.75' },
      { code: "try:\n    BankAccount('x', -1)\nexcept Exception as e:\n    print(str(type(e)) + ' was raised')", expected: "<class 'ValueError'> was raised" },
      { code: "a = BankAccount('x', 5)\ntry:\n    a.deposit(0)\nexcept Exception as e:\n    print(str(type(e)) + ' was raised')\nprint(a.get_balance())", expected: "<class 'ValueError'> was raised\n5" },
      { code: "a = BankAccount('x', 5)\ntry:\n    a.withdraw(-5)\nexcept Exception as e:\n    print(str(type(e)) + ' was raised')\nprint(a.get_balance())", expected: "<class 'ValueError'> was raised\n5" },
      { code: 'a = BankAccount("x", 40)\na.withdraw(40)\nprint(a.get_balance())', expected: '0' },
      { code: "a = BankAccount('x', 40)\ntry:\n    a.withdraw(40.01)\nexcept Exception as e:\n    print(str(type(e)) + ' was raised')\nprint(a.get_balance())", expected: "<class '__main__.InsufficientFundsError'> was raised\n40" },
      { code: 'a = BankAccount("a", 100)\nb = BankAccount("b", 20)\na.transfer(b, 60)\nprint(a.get_balance(), b.get_balance())', expected: '40 80' },
      { code: "a = BankAccount('a', 100)\nb = BankAccount('b', 20)\ntry:\n    a.transfer(b, 500)\nexcept Exception as e:\n    print(str(type(e)) + ' was raised')\nprint(a.get_balance(), b.get_balance())", expected: "<class '__main__.InsufficientFundsError'> was raised\n100 20" },
      { code: "a = BankAccount('a', 100)\nb = BankAccount('b', 20)\ntry:\n    a.transfer(b, -1)\nexcept Exception as e:\n    print(str(type(e)) + ' was raised')\nprint(a.get_balance(), b.get_balance())", expected: "<class 'ValueError'> was raised\n100 20" },
    ],
    solution: `class InsufficientFundsError(Exception):
    pass  # only used for raising, nothing to change here


class BankAccount:
    def __init__(self, owner, balance=0):
        if balance < 0:
            raise ValueError("negative opening balance")
        self.owner = owner
        self.balance = balance

    def get_balance(self):
        return self.balance

    def deposit(self, amount):
        if amount <= 0:
            raise ValueError("amount must be positive")
        self.balance += amount

    def withdraw(self, amount):
        if amount <= 0:
            raise ValueError("amount must be positive")
        if amount > self.balance:
            raise InsufficientFundsError("not enough money")
        self.balance -= amount

    def transfer(self, other, amount):
        self.withdraw(amount)      # raises before anything changes
        other.deposit(amount)

    def __str__(self):
        return "%s: %.2f" % (self.owner, self.balance)
`,
    explanation: `### Ý tưởng
Mỗi thao tác theo cùng một khuôn: **kiểm tra mọi điều kiện lỗi rồi \`raise\` trước**, chỉ khi tất cả đều ổn mới sửa \`balance\`. Vì vậy một thao tác thất bại không bao giờ để lại số dư "dở dang". \`transfer\` tận dụng chính khuôn đó bằng cách gọi lại \`withdraw\` và \`deposit\`.

### Từng bước
1. \`__init__\`: \`if balance < 0: raise ValueError(...)\`, sau đó mới lưu \`self.owner\`, \`self.balance\`.
2. \`get_balance\` trả về \`self.balance\` nguyên kiểu (không ép \`float\`), nên số nguyên vẫn in ra \`120\`.
3. \`deposit\`: \`amount <= 0\` → \`ValueError\`; ngược lại \`self.balance += amount\`.
4. \`withdraw\`: kiểm tra \`amount <= 0\` (\`ValueError\`) rồi \`amount > self.balance\` (\`InsufficientFundsError\`); rút đúng bằng số dư vẫn hợp lệ vì điều kiện là \`>\`.
5. \`transfer\`: gọi \`self.withdraw(amount)\` **trước**. Nếu nó \`raise\` thì dòng \`other.deposit(amount)\` không chạy và ngoại lệ tự lan ra ngoài, nên cả hai tài khoản giữ nguyên.
6. \`__str__\` dùng \`"%s: %.2f" % (self.owner, self.balance)\` để in đúng 2 chữ số thập phân.

### Lỗi hay gặp
- Gọi \`other.deposit\` trước rồi mới \`withdraw\`: rút thất bại nhưng tài khoản kia đã được cộng tiền.
- Dùng \`try/except\` trong \`withdraw\` để \`print\` lỗi thay vì \`raise\`: test không thấy ngoại lệ nào.
- Viết \`amount >= self.balance\`: chặn nhầm trường hợp rút hết tiền.
- Lưu \`self.balance = float(balance)\`: \`get_balance()\` in \`120.0\` thay vì \`120\`.

### Độ phức tạp
- Thời gian: O(1) cho mỗi thao tác.
- Bộ nhớ: O(1) cho mỗi tài khoản.`,
    hint: 'Kiểm tra điều kiện lỗi trước rồi mới sửa balance. Trong transfer, gọi self.withdraw trước — nếu nó raise thì deposit không bao giờ chạy.',
  },
  {
    id: 'ch8-stack',
    chapter: 8,
    title: 'Bounded stack',
    difficulty: 'medium',
    statement: `The exception classes \`EmptyStackError\` and \`FullStackError\` are given (only used for raising). Write a class \`Stack\` backed by a Python list:

- \`Stack(capacity=5)\` creates an empty stack that can hold at most \`capacity\` items.
- \`push(x)\` puts \`x\` on top; raise \`FullStackError\` if the stack is already full (the stack stays unchanged).
- \`pop()\` removes and returns the top item; raise \`EmptyStackError\` if empty.
- \`peek()\` returns the top item **without** removing it; raise \`EmptyStackError\` if empty.
- \`is_empty()\` returns a bool; \`size()\` returns the number of items.
- \`str(s)\` is the list of items from **bottom to top**, formatted like a Python list, e.g. \`[1, 2, 3]\`; an empty stack prints \`[]\`.

**Example**

\`\`\`python
s = Stack()
s.push(1); s.push(2); s.push(3)
print(s)          # [1, 2, 3]
print(s.pop())    # 3
print(s.peek())   # 2
print(s.size())   # 2
\`\`\`

**Constraints:** \`1 <= capacity <= 100\`; items can be any value.`,
    starterCode: `class EmptyStackError(Exception):
    pass  # only used for raising


class FullStackError(Exception):
    pass  # only used for raising


class Stack:
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 's = Stack()\ns.push(1)\ns.push(2)\ns.push(3)\nprint(s)\nprint(s.pop())\nprint(s.peek())\nprint(s.size())', expected: '[1, 2, 3]\n3\n2\n2' },
      { code: "s = Stack()\ntry:\n    s.pop()\nexcept Exception as e:\n    print(str(type(e)) + ' was raised')", expected: "<class '__main__.EmptyStackError'> was raised" },
    ],
    hiddenTests: [
      { code: 's = Stack()\nprint(s.is_empty())\nprint(s)\ns.push("a")\nprint(s.is_empty())', expected: 'True\n[]\nFalse' },
      { code: 's = Stack()\nfor c in "abc":\n    s.push(c)\nwhile not s.is_empty():\n    print(s.pop())', expected: 'c\nb\na' },
      { code: "s = Stack(2)\ns.push(1)\ns.push(2)\ntry:\n    s.push(3)\nexcept Exception as e:\n    print(str(type(e)) + ' was raised')\nprint(s, s.size())", expected: "<class '__main__.FullStackError'> was raised\n[1, 2] 2" },
      { code: "s = Stack()\nfor i in range(5):\n    s.push(i)\ntry:\n    s.push(5)\nexcept Exception as e:\n    print(str(type(e)) + ' was raised')\nprint(s.size())", expected: "<class '__main__.FullStackError'> was raised\n5" },
      { code: "s = Stack()\ntry:\n    s.peek()\nexcept Exception as e:\n    print(str(type(e)) + ' was raised')", expected: "<class '__main__.EmptyStackError'> was raised" },
      { code: "s = Stack()\ns.push(1)\ns.pop()\ntry:\n    s.pop()\nexcept Exception as e:\n    print(str(type(e)) + ' was raised')\nprint(s.size())", expected: "<class '__main__.EmptyStackError'> was raised\n0" },
      { code: 's = Stack(1)\ns.push("x")\nprint(s.peek(), s.peek(), s.size())', expected: 'x x 1' },
      { code: 'a = Stack()\nb = Stack()\na.push(1)\nprint(a.size(), b.size())', expected: '1 0' },
    ],
    solution: `class EmptyStackError(Exception):
    pass  # only used for raising


class FullStackError(Exception):
    pass  # only used for raising


class Stack:
    def __init__(self, capacity=5):
        self.capacity = capacity
        self.items = []

    def push(self, x):
        if len(self.items) >= self.capacity:
            raise FullStackError("stack is full")
        self.items.append(x)

    def pop(self):
        if not self.items:
            raise EmptyStackError("stack is empty")
        return self.items.pop()

    def peek(self):
        if not self.items:
            raise EmptyStackError("stack is empty")
        return self.items[-1]

    def is_empty(self):
        return len(self.items) == 0

    def size(self):
        return len(self.items)

    def __str__(self):
        return str(self.items)
`,
    explanation: `### Ý tưởng
Dùng một list Python làm ngăn xếp: **cuối list là đỉnh**. \`append\` và \`pop()\` ở cuối list đều nhanh. Lớp \`Stack\` chỉ thêm phần kiểm tra sức chứa và đổi lỗi chung của list thành các ngoại lệ riêng \`FullStackError\`, \`EmptyStackError\`.

### Từng bước
1. \`__init__(self, capacity=5)\`: lưu \`self.capacity\` và tạo \`self.items = []\` riêng cho từng đối tượng.
2. \`push\`: \`if len(self.items) >= self.capacity: raise FullStackError(...)\`, ngược lại \`self.items.append(x)\`.
3. \`pop\`: \`if not self.items:\` (list rỗng là "falsy") thì \`raise EmptyStackError\`; ngược lại \`return self.items.pop()\`.
4. \`peek\`: cùng kiểm tra rỗng, rồi \`return self.items[-1]\` (đọc đỉnh mà không xoá).
5. \`is_empty\` trả về \`len(self.items) == 0\`; \`size\` trả về \`len(self.items)\`.
6. \`__str__\` trả về \`str(self.items)\`: list đã in đúng dạng \`[1, 2, 3]\` từ đáy lên đỉnh.

### Lỗi hay gặp
- Khai báo \`items = []\` ở mức lớp: mọi stack dùng **chung** một list.
- Không kiểm tra rỗng trong \`pop\`: list ném \`IndexError\` chứ không phải \`EmptyStackError\`.
- Thêm phần tử rồi mới kiểm tra đầy: stack đã bị thay đổi khi ngoại lệ được ném.
- Lấy đỉnh bằng \`self.items[0]\`: đó là đáy, không phải đỉnh.

### Độ phức tạp
- Thời gian: O(1) cho \`push\`, \`pop\`, \`peek\`, \`size\` (khấu hao với \`append\`); \`__str__\` là O(n).
- Bộ nhớ: O(n) với n phần tử trong stack.`,
    hint: 'Mỗi Stack cần danh sách riêng (self.items = [] trong __init__). Kiểm tra đầy/rỗng và raise trước khi thay đổi danh sách.',
  },
  {
    id: 'ch8-shapes-figure',
    chapter: 8,
    title: 'Figures: Rectangle, Circle, Triangle',
    difficulty: 'hard',
    statement: `Complete the class hierarchy below (a "Prac 5" style exercise). \`Figure\` is an **abstract** base class that is already given, together with two exception classes that are **only used for raising**.

Implement the three subclasses. Each constructor takes the side lengths / radius:

| Class | Constructor | \`area()\` | \`perimeter()\` |
|---|---|---|---|
| \`Rectangle\` | \`Rectangle(width, height)\` | \`width * height\` | \`2 * (width + height)\` |
| \`Circle\` | \`Circle(radius)\` | \`math.pi * radius ** 2\` | \`2 * math.pi * radius\` |
| \`Triangle\` | \`Triangle(a, b, c)\` | Heron's formula | \`a + b + c\` |

Rules:

1. If **any** given length is \`<= 0\`, the constructor raises \`LengthException\`.
2. (Triangle only) If all lengths are positive but they cannot form a valid triangle, raise \`InvalidTriangleException\`. Three lengths form a valid triangle when each one is **strictly smaller** than the sum of the other two (so \`1, 2, 3\` is invalid). The positive-length check (rule 1) is done first.
3. \`area()\` and \`perimeter()\` **return** numbers; they do not print or round. The tests format them with \`"%.2f"\`.
4. \`Figure.describe()\` is already written: it works for every subclass once \`area()\` is implemented. \`Figure\` itself cannot be instantiated: \`Figure()\` raises \`TypeError\` (this is what Python does for an abstract class).

Heron's formula: with \`s = (a + b + c) / 2\`, \`area = sqrt(s * (s - a) * (s - b) * (s - c))\`.

**Example**

\`\`\`python
print("%.2f" % Rectangle(3, 4).area())      # 12.00
print("%.2f" % Circle(1).perimeter())       # 6.28
print("%.2f" % Triangle(3, 4, 5).area())    # 6.00
print(Rectangle(2, 3).describe())           # Rectangle with area 6.00
try:
    Triangle(1, 2, 3)
except Exception as e:
    print(str(type(e)) + ' was raised')
\`\`\`

(The last line prints the class of the exception, e.g. \`<class '__main__.InvalidTriangleException'> was raised\`.)

**Constraints:** lengths are ints or floats.`,
    starterCode: `import math
from abc import ABC, abstractmethod


class LengthException(Exception):
    pass  # only used for raising, nothing to change here


class InvalidTriangleException(Exception):
    pass  # only used for raising, nothing to change here


class Figure(ABC):
    @abstractmethod
    def area(self):
        pass

    @abstractmethod
    def perimeter(self):
        pass

    def describe(self):
        return type(self).__name__ + " with area " + "%.2f" % self.area()


class Rectangle(Figure):
    # YOUR CODE HERE
    pass


class Circle(Figure):
    # YOUR CODE HERE
    pass


class Triangle(Figure):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'print("%.2f" % Rectangle(3, 4).area())\nprint("%.2f" % Circle(1).perimeter())\nprint("%.2f" % Triangle(3, 4, 5).area())\nprint(Rectangle(2, 3).describe())', expected: '12.00\n6.28\n6.00\nRectangle with area 6.00' },
      { code: "try:\n    Triangle(1, 2, 3)\nexcept Exception as e:\n    print(str(type(e)) + ' was raised')", expected: "<class '__main__.InvalidTriangleException'> was raised" },
    ],
    hiddenTests: [
      { code: 'r = Rectangle(3, 4)\nprint(r.area(), r.perimeter())', expected: '12 14' },
      { code: 'c = Circle(2.5)\nprint("%.2f %.2f" % (c.area(), c.perimeter()))', expected: '19.63 15.71' },
      { code: 'c = Circle(1)\nprint("%.2f" % c.area())\nprint(c.describe())', expected: '3.14\nCircle with area 3.14' },
      { code: 't = Triangle(2, 2, 3)\nprint("%.2f %d" % (t.area(), t.perimeter()))', expected: '1.98 7' },
      { code: 't = Triangle(5, 5, 5)\nprint("%.2f" % t.area())\nprint(t.describe())', expected: '10.83\nTriangle with area 10.83' },
      { code: "for args in [(0, 3), (3, 0), (-1, 2), (5, -1)]:\n    try:\n        Rectangle(*args)\n    except Exception as e:\n        print(str(type(e)) + ' was raised')", expected: "<class '__main__.LengthException'> was raised\n<class '__main__.LengthException'> was raised\n<class '__main__.LengthException'> was raised\n<class '__main__.LengthException'> was raised" },
      { code: "for r in [0, -2]:\n    try:\n        Circle(r)\n    except Exception as e:\n        print(str(type(e)) + ' was raised')", expected: "<class '__main__.LengthException'> was raised\n<class '__main__.LengthException'> was raised" },
      { code: "for args in [(0, 4, 5), (3, -4, 5), (1, 1, 0), (-1, 2, 2)]:\n    try:\n        Triangle(*args)\n    except Exception as e:\n        print(str(type(e)) + ' was raised')", expected: "<class '__main__.LengthException'> was raised\n<class '__main__.LengthException'> was raised\n<class '__main__.LengthException'> was raised\n<class '__main__.LengthException'> was raised" },
      { code: "for args in [(1, 2, 3), (1, 1, 3), (10, 2, 2), (1, 5, 1)]:\n    try:\n        Triangle(*args)\n    except Exception as e:\n        print(str(type(e)) + ' was raised')", expected: "<class '__main__.InvalidTriangleException'> was raised\n<class '__main__.InvalidTriangleException'> was raised\n<class '__main__.InvalidTriangleException'> was raised\n<class '__main__.InvalidTriangleException'> was raised" },
      { code: "try:\n    Figure()\nexcept Exception as e:\n    print(str(type(e)) + ' was raised')", expected: "<class 'TypeError'> was raised" },
      { code: 'figs = [Rectangle(1, 2), Circle(1), Triangle(3, 4, 5)]\nprint("%.2f" % sum(f.perimeter() for f in figs))\nprint(all(isinstance(f, Figure) for f in figs))', expected: '24.28\nTrue' },
      { code: 'print(Triangle(0.5, 0.5, 0.5).perimeter())\nprint(Rectangle(0.5, 4).area())', expected: '1.5\n2.0' },
    ],
    solution: `import math
from abc import ABC, abstractmethod


class LengthException(Exception):
    pass  # only used for raising, nothing to change here


class InvalidTriangleException(Exception):
    pass  # only used for raising, nothing to change here


class Figure(ABC):
    @abstractmethod
    def area(self):
        pass

    @abstractmethod
    def perimeter(self):
        pass

    def describe(self):
        return type(self).__name__ + " with area " + "%.2f" % self.area()


class Rectangle(Figure):
    def __init__(self, width, height):
        if width <= 0 or height <= 0:
            raise LengthException("lengths must be positive")
        self.width = width
        self.height = height

    def area(self):
        return self.width * self.height

    def perimeter(self):
        return 2 * (self.width + self.height)


class Circle(Figure):
    def __init__(self, radius):
        if radius <= 0:
            raise LengthException("radius must be positive")
        self.radius = radius

    def area(self):
        return math.pi * self.radius ** 2

    def perimeter(self):
        return 2 * math.pi * self.radius


class Triangle(Figure):
    def __init__(self, a, b, c):
        if a <= 0 or b <= 0 or c <= 0:
            raise LengthException("lengths must be positive")
        if a + b <= c or a + c <= b or b + c <= a:
            raise InvalidTriangleException("not a valid triangle")
        self.a = a
        self.b = b
        self.c = c

    def area(self):
        s = self.perimeter() / 2
        return math.sqrt(s * (s - self.a) * (s - self.b) * (s - self.c))

    def perimeter(self):
        return self.a + self.b + self.c
`,
    explanation: `### Ý tưởng
\`Figure\` là lớp trừu tượng: nó quy định "mọi hình phải có \`area()\` và \`perimeter()\`" nhưng không cài đặt. Mỗi lớp con kiểm tra dữ liệu trong \`__init__\` (ném ngoại lệ nếu sai) rồi cài hai công thức của mình. \`describe()\` viết một lần ở lớp cha và gọi \`self.area()\`, nên tự dùng đúng công thức của lớp con (đa hình).

### Từng bước
1. \`Rectangle.__init__\`: \`if width <= 0 or height <= 0: raise LengthException(...)\`, rồi lưu hai cạnh. \`area\` trả về \`self.width * self.height\`, \`perimeter\` trả về \`2 * (self.width + self.height)\`.
2. \`Circle.__init__\`: kiểm tra \`radius <= 0\`. \`area\` dùng \`math.pi * self.radius ** 2\`, \`perimeter\` dùng \`2 * math.pi * self.radius\`.
3. \`Triangle.__init__\` kiểm tra **theo thứ tự**: trước tiên \`a <= 0 or b <= 0 or c <= 0\` → \`LengthException\`; sau đó \`a + b <= c or a + c <= b or b + c <= a\` → \`InvalidTriangleException\`.
4. \`Triangle.area\` dùng công thức Heron: \`s = self.perimeter() / 2\` rồi \`math.sqrt(s * (s - a) * (s - b) * (s - c))\`.
5. \`Figure()\` tự ném \`TypeError\` vì còn phương thức trừu tượng; không cần viết gì thêm.

### Lỗi hay gặp
- Chỉ cài \`area\` mà quên \`perimeter\`: lớp con vẫn trừu tượng, tạo đối tượng sẽ gặp \`TypeError\`.
- Kiểm tra bất đẳng thức tam giác trước kiểm tra độ dài: \`Triangle(0, 4, 5)\` ném nhầm \`InvalidTriangleException\`.
- Dùng \`<\` thay vì \`<=\` trong điều kiện tam giác: \`1, 2, 3\` (tam giác suy biến) bị coi là hợp lệ.
- Làm tròn trong \`area()\` (\`round(..., 2)\`): đề yêu cầu trả về số nguyên vẹn, test tự định dạng.

### Độ phức tạp
- Thời gian: O(1) cho mọi phương thức.
- Bộ nhớ: O(1) cho mỗi hình.`,
    hint: 'Kiểm tra độ dài <= 0 trước (LengthException), rồi mới kiểm tra bất đẳng thức tam giác (a+b > c, a+c > b, b+c > a). Cần cài cả area() và perimeter() trong mỗi lớp con, nếu không lớp vẫn là abstract.',
  },
  {
    id: 'ch8-employees-abc',
    chapter: 8,
    title: 'Payroll with an abstract Employee',
    difficulty: 'hard',
    statement: `Build a small payroll system. \`InvalidSalaryError\` is given (only used for raising). Write these classes:

**\`Employee\`** — an **abstract** class (use \`abc\`).
- \`Employee(name)\` stores \`name\`.
- Abstract method \`monthly_pay()\` (subclasses must implement it; \`Employee("x")\` itself must fail with \`TypeError\`).
- \`str(e)\` is \`"<name> (<ClassName>): <pay>"\` with the pay printed with exactly 2 digits after the decimal point, e.g. \`An (Salaried): 1000.00\`. \`<ClassName>\` is the real class name of the object (\`type(self).__name__\`).

**\`Salaried(Employee)\`** — \`Salaried(name, base)\`; \`monthly_pay()\` is \`base\`.

**\`Hourly(Employee)\`** — \`Hourly(name, rate, hours)\`. The first 160 hours are paid at \`rate\`; every hour **above 160** is paid at \`1.5 * rate\`.

**\`Manager(Salaried)\`** — \`Manager(name, base, bonus)\`; \`monthly_pay()\` is \`base + bonus\` (reuse the parent's method). A manager keeps a list of reports: \`add_report(emp)\` appends an employee, and \`team_cost()\` returns the manager's own pay **plus the \`monthly_pay()\` of each direct report** (a report that is itself a manager contributes only its own pay, not its team).

**Validation:** every numeric argument (\`base\`, \`rate\`, \`hours\`, \`bonus\`) must be \`>= 0\`; otherwise raise \`InvalidSalaryError\`. Zero is allowed.

**\`payroll(employees)\`** is a plain function that returns the sum of \`monthly_pay()\` over a list (\`0\` for an empty list).

**Example**

\`\`\`python
print(Hourly("Binh", 10, 170))   # Binh (Hourly): 1750.00
m = Manager("Mai", 2000, 500)
m.add_report(Salaried("An", 1000))
print("%.2f" % m.team_cost())    # 3500.00
\`\`\`

**Constraints:** numbers are ints or floats; the printed totals are formatted by the tests with \`"%.2f"\`.`,
    starterCode: `from abc import ABC, abstractmethod


class InvalidSalaryError(Exception):
    pass  # only used for raising, nothing to change here


class Employee(ABC):
    # YOUR CODE HERE
    pass


class Salaried(Employee):
    # YOUR CODE HERE
    pass


class Hourly(Employee):
    # YOUR CODE HERE
    pass


class Manager(Salaried):
    # YOUR CODE HERE
    pass


def payroll(employees):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'print(Salaried("An", 1000))\nprint(Hourly("Binh", 10, 170))', expected: 'An (Salaried): 1000.00\nBinh (Hourly): 1750.00' },
      { code: 'm = Manager("Mai", 2000, 500)\nm.add_report(Salaried("An", 1000))\nprint(m)\nprint("%.2f" % m.team_cost())', expected: 'Mai (Manager): 2500.00\n3500.00' },
    ],
    hiddenTests: [
      { code: 'print(Hourly("C", 12.5, 160))\nprint(Hourly("D", 10, 100))\nprint(Hourly("E", 10, 0))', expected: 'C (Hourly): 2000.00\nD (Hourly): 1000.00\nE (Hourly): 0.00' },
      { code: 'print(Hourly("F", 20, 161))', expected: 'F (Hourly): 3230.00' },
      { code: "try:\n    Employee('x')\nexcept Exception as e:\n    print(str(type(e)) + ' was raised')", expected: "<class 'TypeError'> was raised" },
      { code: "class Bad(Employee):\n    pass\ntry:\n    Bad('x')\nexcept Exception as e:\n    print(str(type(e)) + ' was raised')", expected: "<class 'TypeError'> was raised" },
      { code: "for make in [lambda: Salaried('x', -1), lambda: Hourly('x', -5, 10), lambda: Hourly('x', 5, -10), lambda: Manager('x', 100, -1), lambda: Manager('x', -100, 1)]:\n    try:\n        make()\n    except Exception as e:\n        print(str(type(e)) + ' was raised')", expected: "<class '__main__.InvalidSalaryError'> was raised\n<class '__main__.InvalidSalaryError'> was raised\n<class '__main__.InvalidSalaryError'> was raised\n<class '__main__.InvalidSalaryError'> was raised\n<class '__main__.InvalidSalaryError'> was raised" },
      { code: 'print(Salaried("Z", 0))\nprint(Manager("M", 0, 0))', expected: 'Z (Salaried): 0.00\nM (Manager): 0.00' },
      { code: 'm = Manager("M", 2000, 500)\nm.add_report(Salaried("a", 1000))\nm.add_report(Hourly("b", 10, 100))\nprint("%.2f" % m.team_cost())', expected: '4500.00' },
      { code: 'm = Manager("M", 2000, 500)\nprint("%.2f" % m.team_cost())', expected: '2500.00' },
      { code: 'staff = [Salaried("a", 1000), Hourly("b", 10, 170), Manager("c", 2000, 500)]\nprint("%.2f" % payroll(staff))\nprint(payroll([]))', expected: '5250.00\n0' },
      { code: 'top = Manager("T", 5000, 0)\nmid = Manager("M", 3000, 200)\nmid.add_report(Salaried("a", 1000))\ntop.add_report(mid)\nprint("%.2f" % top.team_cost())', expected: '8200.00' },
      { code: 'm = Manager("M", 1, 1)\nprint(isinstance(m, Salaried), isinstance(m, Employee), isinstance(Hourly("h", 1, 1), Salaried))', expected: 'True True False' },
    ],
    solution: `from abc import ABC, abstractmethod


class InvalidSalaryError(Exception):
    pass  # only used for raising, nothing to change here


def check_non_negative(*values):
    for v in values:
        if v < 0:
            raise InvalidSalaryError("negative value: " + str(v))


class Employee(ABC):
    def __init__(self, name):
        self.name = name

    @abstractmethod
    def monthly_pay(self):
        pass

    def __str__(self):
        return "%s (%s): %.2f" % (self.name, type(self).__name__, self.monthly_pay())


class Salaried(Employee):
    def __init__(self, name, base):
        check_non_negative(base)
        super().__init__(name)
        self.base = base

    def monthly_pay(self):
        return self.base


class Hourly(Employee):
    def __init__(self, name, rate, hours):
        check_non_negative(rate, hours)
        super().__init__(name)
        self.rate = rate
        self.hours = hours

    def monthly_pay(self):
        regular = min(self.hours, 160)
        overtime = max(self.hours - 160, 0)
        return regular * self.rate + overtime * self.rate * 1.5


class Manager(Salaried):
    def __init__(self, name, base, bonus):
        super().__init__(name, base)
        check_non_negative(bonus)
        self.bonus = bonus
        self.reports = []

    def monthly_pay(self):
        return super().monthly_pay() + self.bonus

    def add_report(self, emp):
        self.reports.append(emp)

    def team_cost(self):
        total = self.monthly_pay()
        for emp in self.reports:
            total += emp.monthly_pay()
        return total


def payroll(employees):
    total = 0
    for emp in employees:
        total += emp.monthly_pay()
    return total
`,
    explanation: `### Ý tưởng
\`Employee\` là lớp trừu tượng chứa phần chung (tên, \`__str__\`), còn mỗi loại nhân viên tự cài \`monthly_pay()\`. \`Manager\` là một \`Salaried\` có thêm thưởng, nên kế thừa \`Salaried\` và dùng lại lương cơ bản qua \`super()\`. Việc kiểm tra số âm được gom vào một hàm phụ để không lặp code.

### Từng bước
1. \`check_non_negative(*values)\` duyệt mọi giá trị được truyền vào và \`raise InvalidSalaryError\` nếu có số âm (số 0 hợp lệ).
2. \`Employee(ABC)\`: \`__init__\` lưu \`self.name\`; \`monthly_pay\` gắn \`@abstractmethod\`; \`__str__\` dùng \`"%s (%s): %.2f" % (self.name, type(self).__name__, self.monthly_pay())\`. Nhờ \`type(self).__name__\` và đa hình, một \`__str__\` dùng được cho mọi lớp con.
3. \`Salaried.__init__\`: \`check_non_negative(base)\`, \`super().__init__(name)\`, rồi \`self.base = base\`; \`monthly_pay\` trả về \`self.base\`.
4. \`Hourly.monthly_pay\`: \`regular = min(self.hours, 160)\`, \`overtime = max(self.hours - 160, 0)\`, kết quả \`regular * rate + overtime * rate * 1.5\`.
5. \`Manager.__init__\` gọi \`super().__init__(name, base)\` (việc kiểm tra \`base\` nằm sẵn trong \`Salaried\`), kiểm tra \`bonus\`, tạo \`self.reports = []\`. \`monthly_pay\` là \`super().monthly_pay() + self.bonus\`.
6. \`team_cost\` cộng lương của chính mình với \`emp.monthly_pay()\` của từng cấp dưới trực tiếp, **không** đệ quy vào team của manager cấp dưới. \`payroll\` là vòng lặp cộng dồn, trả về \`0\` khi list rỗng.

### Lỗi hay gặp
- Quên \`@abstractmethod\` hoặc không kế thừa \`ABC\`: \`Employee("x")\` tạo được, không ném \`TypeError\`.
- Viết \`__str__\` với tên lớp cố định (\`"Salaried"\`): \`Manager\` in sai tên lớp.
- Tính tăng ca là \`hours * rate * 1.5\` cho mọi giờ khi vượt 160: chỉ phần **vượt quá** mới nhân 1.5.
- Gọi \`emp.team_cost()\` cho cấp dưới là manager: cộng cả team của họ, sai yêu cầu.

### Độ phức tạp
- Thời gian: \`team_cost\` O(k) với k cấp dưới trực tiếp; \`payroll\` O(n).
- Bộ nhớ: O(k) cho danh sách cấp dưới của mỗi manager.`,
    hint: 'Employee kế thừa ABC và đánh dấu monthly_pay bằng @abstractmethod; __str__ viết một lần ở Employee. Manager gọi super().monthly_pay() + bonus; kiểm tra số âm trước khi gán thuộc tính.',
  },
  {
    id: 'ch8-library',
    chapter: 8,
    title: 'Library loans',
    difficulty: 'hard',
    statement: `The exception classes \`BookNotFoundError\`, \`BookUnavailableError\` and \`LimitExceededError\` are given (only used for raising). Write a class \`Library\`:

- \`Library()\` starts empty.
- \`add_book(title, copies=1)\` registers \`copies\` copies of a title; adding an existing title **increases** its total number of copies. Raise \`ValueError\` if \`copies <= 0\`.
- \`available(title)\` returns the number of copies of \`title\` that are not currently borrowed. Raise \`BookNotFoundError\` for an unknown title.
- \`borrow(member, title)\` lends one copy to \`member\`. The checks are made **in this order**, and the first one that fails raises:
  1. unknown title → \`BookNotFoundError\`
  2. the member already holds this title → \`ValueError\`
  3. the member already holds 3 books → \`LimitExceededError\`
  4. no copy available → \`BookUnavailableError\`
- \`return_book(member, title)\` takes the book back; raise \`ValueError\` if that member does not hold it.
- \`borrowed_by(member)\` returns the member's titles as a **sorted list** (\`[]\` for a member who has never borrowed).
- \`run(member, actions)\` performs a list of \`(action, title)\` pairs, where \`action\` is \`"borrow"\` or \`"return"\`, and **returns a list of strings**: \`"ok"\` when the action succeeded, otherwise the **class name** of the exception that happened (e.g. \`"BookUnavailableError"\`). An unknown action name gives \`"ValueError"\`. \`run\` never lets an exception escape and keeps going after a failure.

**Example**

\`\`\`python
lib = Library()
lib.add_book("Dune", 1)
print(lib.run("an", [("borrow", "Dune"), ("borrow", "Dune"), ("return", "Dune"), ("borrow", "Zed")]))
# ['ok', 'ValueError', 'ok', 'BookNotFoundError']
\`\`\`

**Constraints:** titles and member names are strings; at most 100 books and 100 members.`,
    starterCode: `class BookNotFoundError(Exception):
    pass  # only used for raising


class BookUnavailableError(Exception):
    pass  # only used for raising


class LimitExceededError(Exception):
    pass  # only used for raising


class Library:
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'lib = Library()\nlib.add_book("Dune", 1)\nprint(lib.run("an", [("borrow", "Dune"), ("borrow", "Dune"), ("return", "Dune"), ("borrow", "Zed")]))', expected: "['ok', 'ValueError', 'ok', 'BookNotFoundError']" },
      { code: 'lib = Library()\nlib.add_book("Dune", 2)\nlib.borrow("an", "Dune")\nprint(lib.available("Dune"))\nprint(lib.borrowed_by("an"))', expected: "1\n['Dune']" },
    ],
    hiddenTests: [
      { code: "lib = Library()\nlib.add_book('Dune', 1)\nlib.borrow('an', 'Dune')\ntry:\n    lib.borrow('binh', 'Dune')\nexcept Exception as e:\n    print(str(type(e)) + ' was raised')", expected: "<class '__main__.BookUnavailableError'> was raised" },
      { code: "lib = Library()\ntry:\n    lib.borrow('an', 'Nope')\nexcept Exception as e:\n    print(str(type(e)) + ' was raised')\ntry:\n    lib.available('Nope')\nexcept Exception as e:\n    print(str(type(e)) + ' was raised')", expected: "<class '__main__.BookNotFoundError'> was raised\n<class '__main__.BookNotFoundError'> was raised" },
      { code: "lib = Library()\nfor t in 'ABCD':\n    lib.add_book(t, 2)\nfor t in 'ABC':\n    lib.borrow('an', t)\ntry:\n    lib.borrow('an', 'D')\nexcept Exception as e:\n    print(str(type(e)) + ' was raised')\nlib.return_book('an', 'B')\nlib.borrow('an', 'D')\nprint(lib.borrowed_by('an'))", expected: "<class '__main__.LimitExceededError'> was raised\n['A', 'C', 'D']" },
      { code: "lib = Library()\nfor t in 'ABCD':\n    lib.add_book(t)\nlib.borrow('other', 'D')\nfor t in 'ABC':\n    lib.borrow('x', t)\ntry:\n    lib.borrow('x', 'D')\nexcept Exception as e:\n    print(str(type(e)) + ' was raised')", expected: "<class '__main__.LimitExceededError'> was raised" },
      { code: "lib = Library()\nlib.add_book('A', 2)\nlib.borrow('an', 'A')\ntry:\n    lib.borrow('an', 'A')\nexcept Exception as e:\n    print(str(type(e)) + ' was raised')\nprint(lib.available('A'))", expected: "<class 'ValueError'> was raised\n1" },
      { code: "lib = Library()\nlib.add_book('A')\ntry:\n    lib.return_book('an', 'A')\nexcept Exception as e:\n    print(str(type(e)) + ' was raised')", expected: "<class 'ValueError'> was raised" },
      { code: "lib = Library()\nlib.add_book('Z')\nlib.add_book('A')\nlib.add_book('M')\nfor t in ['Z', 'A', 'M']:\n    lib.borrow('an', t)\nprint(lib.borrowed_by('an'))\nprint(lib.borrowed_by('nobody'))", expected: "['A', 'M', 'Z']\n[]" },
      { code: "lib = Library()\nlib.add_book('A')\nlib.add_book('A')\nprint(lib.available('A'))\ntry:\n    lib.add_book('B', 0)\nexcept Exception as e:\n    print(str(type(e)) + ' was raised')", expected: "2\n<class 'ValueError'> was raised" },
      { code: "lib = Library()\nlib.add_book('Dune')\nprint(lib.run('an', [('borrow', 'Dune'), ('borrow', 'Dune'), ('return', 'Dune'), ('return', 'Dune'), ('borrow', 'X'), ('lend', 'Dune')]))", expected: "['ok', 'ValueError', 'ok', 'ValueError', 'BookNotFoundError', 'ValueError']" },
      { code: "lib = Library()\nlib.add_book('Dune')\nlib.borrow('an', 'Dune')\nprint(lib.run('binh', [('borrow', 'Dune')]))\nlib.return_book('an', 'Dune')\nprint(lib.run('binh', [('borrow', 'Dune')]))\nprint(lib.available('Dune'))", expected: "['BookUnavailableError']\n['ok']\n0" },
      { code: "lib = Library()\nfor t in 'ABCD':\n    lib.add_book(t)\nprint(lib.run('an', [('borrow', t) for t in 'ABCD']))\nprint(lib.borrowed_by('an'))", expected: "['ok', 'ok', 'ok', 'LimitExceededError']\n['A', 'B', 'C']" },
    ],
    solution: `class BookNotFoundError(Exception):
    pass  # only used for raising


class BookUnavailableError(Exception):
    pass  # only used for raising


class LimitExceededError(Exception):
    pass  # only used for raising


class Library:
    MAX_LOANS = 3

    def __init__(self):
        self.copies = {}   # title -> total copies
        self.loans = {}    # member -> list of titles held

    def add_book(self, title, copies=1):
        if copies <= 0:
            raise ValueError("copies must be positive")
        self.copies[title] = self.copies.get(title, 0) + copies

    def available(self, title):
        if title not in self.copies:
            raise BookNotFoundError(title)
        out = 0
        for held in self.loans.values():
            if title in held:
                out += 1
        return self.copies[title] - out

    def borrow(self, member, title):
        if title not in self.copies:
            raise BookNotFoundError(title)
        held = self.loans.setdefault(member, [])
        if title in held:
            raise ValueError("already borrowed")
        if len(held) >= Library.MAX_LOANS:
            raise LimitExceededError(member)
        if self.available(title) == 0:
            raise BookUnavailableError(title)
        held.append(title)

    def return_book(self, member, title):
        held = self.loans.get(member, [])
        if title not in held:
            raise ValueError("not borrowed by this member")
        held.remove(title)

    def borrowed_by(self, member):
        return sorted(self.loans.get(member, []))

    def run(self, member, actions):
        results = []
        for action, title in actions:
            try:
                if action == "borrow":
                    self.borrow(member, title)
                elif action == "return":
                    self.return_book(member, title)
                else:
                    raise ValueError("unknown action")
                results.append("ok")
            except Exception as e:
                results.append(type(e).__name__)
        return results
`,
    explanation: `### Ý tưởng
Thư viện chỉ cần hai dict: \`self.copies\` (title → tổng số bản) và \`self.loans\` (thành viên → list title đang mượn). Số bản còn lại được **tính ra** từ hai dict đó thay vì lưu riêng, nên không bao giờ lệch nhau. Mọi phương thức kiểm tra lỗi theo đúng thứ tự đề cho rồi mới sửa dữ liệu; \`run\` bọc từng thao tác trong \`try/except\` để ghi tên lỗi.

### Từng bước
1. \`add_book\`: \`copies <= 0\` → \`ValueError\`; ngược lại \`self.copies[title] = self.copies.get(title, 0) + copies\` (thêm title đã có thì cộng dồn).
2. \`available\`: title lạ → \`BookNotFoundError\`; đếm số thành viên có \`title in held\` rồi lấy tổng trừ đi.
3. \`borrow\` kiểm tra theo thứ tự: title lạ → \`BookNotFoundError\`; \`held = self.loans.setdefault(member, [])\`; đã giữ title → \`ValueError\`; \`len(held) >= Library.MAX_LOANS\` → \`LimitExceededError\`; \`self.available(title) == 0\` → \`BookUnavailableError\`. Qua hết mới \`held.append(title)\`.
4. \`return_book\`: \`held = self.loans.get(member, [])\`; không có title → \`ValueError\`; ngược lại \`held.remove(title)\`.
5. \`borrowed_by\` trả về \`sorted(...)\`, một list **mới** đã sắp xếp.
6. \`run\`: với mỗi \`(action, title)\`, khối \`try\` gọi \`borrow\` / \`return_book\` hoặc tự \`raise ValueError\` với action lạ, thành công thì thêm \`"ok"\`; \`except Exception as e:\` thêm \`type(e).__name__\`.

### Lỗi hay gặp
- Sai thứ tự kiểm tra trong \`borrow\`: ví dụ kiểm tra hết bản trước giới hạn 3 cuốn sẽ ra sai loại ngoại lệ.
- Trong \`run\` chỉ bắt vài loại lỗi cụ thể rồi quên \`BookNotFoundError\`: ngoại lệ thoát ra và dừng cả chương trình.
- Ghi \`str(e)\` thay vì \`type(e).__name__\`: nhận được thông điệp lỗi chứ không phải tên lớp.
- \`borrowed_by\` trả về chính list bên trong mà không sắp xếp: thứ tự theo lúc mượn, không đúng đề.

### Độ phức tạp
- Thời gian: \`available\` và \`borrow\` O(m · 3) với m thành viên (mỗi người giữ tối đa 3 cuốn); \`borrowed_by\` O(1) vì list tối đa 3 phần tử.
- Bộ nhớ: O(b + m) với b đầu sách và m thành viên.`,
    hint: 'Lưu hai dict: tổng số bản theo title và danh sách title mỗi thành viên đang mượn. available = tổng - số thành viên đang giữ title. Trong run dùng try/except Exception as e rồi ghi type(e).__name__.',
  },
  {
    id: 'ch8-vector',
    chapter: 8,
    title: 'Vector with operator overloading',
    difficulty: 'hard',
    statement: `\`DimensionError\` is given (only used for raising). Write a class \`Vector\` for vectors of any dimension:

- \`Vector(components)\` takes a list of numbers. Raise \`ValueError\` if the list is empty. The vector must keep its **own copy** of the numbers (changing the original list later must not affect the vector).
- \`len(v)\` is the number of components; \`v[i]\` is the i-th component.
- \`v + w\` and \`v - w\` return new vectors; raise \`DimensionError\` if the lengths differ.
- \`v * k\` and \`k * v\` (scalar \`k\`) return a new vector with every component multiplied by \`k\`.
- \`-v\` returns the negated vector.
- \`v == w\` is \`True\` when both have the same components in the same order (vectors of different length are simply not equal — no exception).
- \`v.dot(w)\` returns the dot product; raise \`DimensionError\` if the lengths differ.
- \`v.norm()\` returns the Euclidean length \`sqrt(sum of squares)\` as a float (the tests print it with \`"%.2f"\`).
- \`str(v)\` is the components separated by \`", "\` inside parentheses, e.g. \`(1, 2, 3)\`.

**Example**

\`\`\`python
v = Vector([1, 2, 3])
print(v + Vector([4, 5, 6]))     # (5, 7, 9)
print(2 * v)                     # (2, 4, 6)
print(v.dot(Vector([4, 5, 6])))  # 32
print("%.2f" % Vector([3, 4]).norm())  # 5.00
\`\`\`

**Constraints:** components are ints or floats; at most 50 components.`,
    starterCode: `import math


class DimensionError(Exception):
    pass  # only used for raising, nothing to change here


class Vector:
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'v = Vector([1, 2, 3])\nprint(v + Vector([4, 5, 6]))\nprint(2 * v)\nprint(v.dot(Vector([4, 5, 6])))\nprint("%.2f" % Vector([3, 4]).norm())', expected: '(5, 7, 9)\n(2, 4, 6)\n32\n5.00' },
      { code: "try:\n    Vector([1, 2]) + Vector([1, 2, 3])\nexcept Exception as e:\n    print(str(type(e)) + ' was raised')", expected: "<class '__main__.DimensionError'> was raised" },
    ],
    hiddenTests: [
      { code: 'v = Vector([7, 8, 9])\nprint(len(v), v[0], v[2])', expected: '3 7 9' },
      { code: 'print(Vector([5, 5]) - Vector([1, 2]))\nprint(Vector([1.5, 2]) + Vector([0.5, 1]))', expected: '(4, 3)\n(2.0, 3)' },
      { code: 'print(Vector([1, 2]) * 3)\nprint(Vector([1, -1]) * 0)', expected: '(3, 6)\n(0, 0)' },
      { code: 'print(-Vector([1, -2, 0]))', expected: '(-1, 2, 0)' },
      { code: 'print(Vector([1, 2]) == Vector([1, 2]))\nprint(Vector([1, 2]) == Vector([1, 3]))\nprint(Vector([1, 2]) == Vector([1, 2, 3]))\nprint(Vector([1, 2]) != Vector([2, 1]))', expected: 'True\nFalse\nFalse\nTrue' },
      { code: "try:\n    Vector([])\nexcept Exception as e:\n    print(str(type(e)) + ' was raised')", expected: "<class 'ValueError'> was raised" },
      { code: "try:\n    Vector([1]).dot(Vector([1, 2]))\nexcept Exception as e:\n    print(str(type(e)) + ' was raised')\ntry:\n    Vector([1]) - Vector([1, 2])\nexcept Exception as e:\n    print(str(type(e)) + ' was raised')", expected: "<class '__main__.DimensionError'> was raised\n<class '__main__.DimensionError'> was raised" },
      { code: 'print("%.2f" % Vector([1, 1]).norm())\nprint("%.2f" % Vector([2, 3, 6]).norm())', expected: '1.41\n7.00' },
      { code: 'data = [1, 2]\nv = Vector(data)\ndata.append(3)\ndata[0] = 99\nprint(len(v), v)', expected: '2 (1, 2)' },
      { code: 'a = Vector([1, 2])\nb = Vector([3, 4])\nc = a + b\nd = a * 2\nprint(a, b, c, d)', expected: '(1, 2) (3, 4) (4, 6) (2, 4)' },
      { code: 'print(Vector([5]))\nprint(Vector([1, 0, 0]).dot(Vector([0, 1, 0])))', expected: '(5)\n0' },
    ],
    solution: `import math


class DimensionError(Exception):
    pass  # only used for raising, nothing to change here


class Vector:
    def __init__(self, components):
        if len(components) == 0:
            raise ValueError("empty vector")
        self.c = list(components)      # own copy

    def __len__(self):
        return len(self.c)

    def __getitem__(self, i):
        return self.c[i]

    def _check(self, other):
        if len(self) != len(other):
            raise DimensionError("different dimensions")

    def __add__(self, other):
        self._check(other)
        return Vector([a + b for a, b in zip(self.c, other.c)])

    def __sub__(self, other):
        self._check(other)
        return Vector([a - b for a, b in zip(self.c, other.c)])

    def __mul__(self, k):
        return Vector([a * k for a in self.c])

    def __rmul__(self, k):
        return self * k

    def __neg__(self):
        return self * -1

    def __eq__(self, other):
        return self.c == other.c

    def dot(self, other):
        self._check(other)
        return sum(a * b for a, b in zip(self.c, other.c))

    def norm(self):
        return math.sqrt(self.dot(self))

    def __str__(self):
        return "(" + ", ".join(str(a) for a in self.c) + ")"
`,
    explanation: `### Ý tưởng
Vector bọc một list số. Mỗi toán tử Python ứng với một phương thức đặc biệt: \`+\` → \`__add__\`, \`-\` → \`__sub__\`, \`v * k\` → \`__mul__\`, \`k * v\` → \`__rmul__\`, \`-v\` → \`__neg__\`, \`==\` → \`__eq__\`, \`len(v)\` → \`__len__\`, \`v[i]\` → \`__getitem__\`. Phần kiểm tra cùng số chiều được gom vào một hàm phụ \`_check\`.

### Từng bước
1. \`__init__\`: list rỗng → \`ValueError\`; \`self.c = list(components)\` tạo **bản sao** để list gốc thay đổi không ảnh hưởng vector.
2. \`__len__\` và \`__getitem__\` chuyển tiếp sang \`len(self.c)\` và \`self.c[i]\`.
3. \`_check(other)\` ném \`DimensionError\` khi \`len(self) != len(other)\`; được gọi ở đầu \`__add__\`, \`__sub__\`, \`dot\`.
4. \`__add__\` / \`__sub__\` dùng \`zip(self.c, other.c)\` trong list comprehension và trả về \`Vector\` **mới**.
5. \`__mul__(k)\` nhân từng thành phần; \`__rmul__\` chỉ cần \`return self * k\`; \`__neg__\` là \`self * -1\`.
6. \`__eq__\` so sánh \`self.c == other.c\`: hai list khác độ dài tự cho \`False\`, không ném lỗi. \`!=\` được Python suy ra từ \`__eq__\`.
7. \`dot\` là \`sum(a * b for a, b in zip(...))\`; \`norm\` dùng lại \`math.sqrt(self.dot(self))\`.
8. \`__str__\` ghép \`", ".join(str(a) for a in self.c)\` trong ngoặc tròn.

### Lỗi hay gặp
- \`self.c = components\` (không copy): vector và list gốc là **cùng một đối tượng**, sửa list là sửa luôn vector.
- Thiếu \`__rmul__\`: \`2 * v\` gây \`TypeError\` vì \`int\` không biết nhân với \`Vector\`.
- Gọi \`_check\` trong \`__eq__\`: so sánh hai vector khác chiều ném lỗi thay vì trả về \`False\`.
- \`__add__\` sửa \`self.c\` tại chỗ: \`a + b\` làm thay đổi \`a\`.

### Độ phức tạp
- Thời gian: O(n) cho mỗi phép toán với n thành phần; \`len\`, \`v[i]\` là O(1).
- Bộ nhớ: O(n) cho mỗi vector kết quả.`,
    hint: 'Lưu self.c = list(components) để có bản sao. Cài __add__, __sub__, __mul__, __rmul__, __neg__, __eq__, __len__, __getitem__; viết một hàm kiểm tra độ dài dùng chung để raise DimensionError.',
  },
  {
    id: 'ch8-temperature',
    chapter: 8,
    title: 'Temperature with a validating setter',
    difficulty: 'easy',
    statement: `Define a class \`Temperature\` in the getter / setter style from the lectures. The value is stored in degrees Celsius and may never go below absolute zero, **-273.15**.

- \`Temperature(celsius=0)\` creates a temperature; raise \`ValueError\` if \`celsius < -273.15\`.
- \`get_celsius()\` returns the stored value unchanged (no rounding, no conversion).
- \`set_celsius(value)\` changes the value and returns nothing. If \`value < -273.15\` it raises \`ValueError\` and the old value is **kept**.
- \`get_fahrenheit()\` returns \`celsius * 9 / 5 + 32\` (a number; the tests format it with \`"%.1f"\`).
- \`str(t)\` is the Celsius value with exactly 1 digit after the decimal point, a space and \`C\`, e.g. \`25.0 C\`.

**Example**

\`\`\`python
t = Temperature(25)
print(t)                             # 25.0 C
print("%.1f" % t.get_fahrenheit())   # 77.0
try:
    t.set_celsius(-300)
except ValueError:
    print("too cold")                # too cold
print(t.get_celsius())               # 25
\`\`\`

**Constraints:** values are ints or floats.`,
    starterCode: `class Temperature:
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 't = Temperature(25)\nprint(t)\nprint("%.1f" % t.get_fahrenheit())', expected: '25.0 C\n77.0' },
      { code: "t = Temperature(25)\ntry:\n    t.set_celsius(-300)\nexcept Exception as e:\n    print(str(type(e)) + ' was raised')\nprint(t.get_celsius())", expected: "<class 'ValueError'> was raised\n25" },
    ],
    hiddenTests: [
      { code: 'print(Temperature())', expected: '0.0 C' },
      { code: "try:\n    Temperature(-274)\nexcept Exception as e:\n    print(str(type(e)) + ' was raised')", expected: "<class 'ValueError'> was raised" },
      { code: 't = Temperature(-273.15)\nprint(t.get_celsius())', expected: '-273.15' },
      { code: 't = Temperature(-40)\nprint("%.1f" % t.get_fahrenheit())', expected: '-40.0' },
      { code: 't = Temperature(0)\nprint(t.set_celsius(100))\nprint(t)\nprint("%.1f" % t.get_fahrenheit())', expected: 'None\n100.0 C\n212.0' },
      { code: 'a = Temperature(10)\nb = Temperature(20)\na.set_celsius(36.6)\nprint(a, b)', expected: '36.6 C 20.0 C' },
      { code: "t = Temperature(5)\nfor v in [-273.16, -1000]:\n    try:\n        t.set_celsius(v)\n    except ValueError:\n        print('rejected')\nprint(t.get_celsius())", expected: 'rejected\nrejected\n5' },
    ],
    solution: `class Temperature:
    def __init__(self, celsius=0):
        self.set_celsius(celsius)       # reuse the check in the setter

    def get_celsius(self):
        return self.celsius

    def set_celsius(self, value):
        if value < -273.15:
            raise ValueError("below absolute zero")
        self.celsius = value

    def get_fahrenheit(self):
        return self.celsius * 9 / 5 + 32

    def __str__(self):
        return "%.1f C" % self.celsius
`,
    explanation: `### Ý tưởng
Thuộc tính \`celsius\` chỉ được thay đổi qua setter \`set_celsius\`, nên mọi kiểm tra "không dưới độ không tuyệt đối" nằm ở **một chỗ duy nhất**. Ngay cả \`__init__\` cũng gọi setter, nhờ vậy giá trị sai bị chặn cả lúc tạo đối tượng lẫn lúc sửa.

### Từng bước
1. \`__init__(self, celsius=0)\` chỉ có một dòng \`self.set_celsius(celsius)\`: kiểm tra và gán đều do setter làm.
2. \`set_celsius\`: \`if value < -273.15: raise ValueError(...)\`. Lệnh \`raise\` đứng **trước** \`self.celsius = value\`, nên khi lỗi thì giá trị cũ còn nguyên. Hàm không \`return\` nên trả về \`None\`.
3. \`get_celsius\` trả về \`self.celsius\` đúng như đã lưu (\`25\` vẫn là \`25\`, không thành \`25.0\`).
4. \`get_fahrenheit\` trả về \`self.celsius * 9 / 5 + 32\`; phép \`/\` cho kết quả \`float\`.
5. \`__str__\` dùng \`"%.1f C" % self.celsius\` để có đúng 1 chữ số thập phân.

\`\`\`python
def set_celsius(self, value):
    if value < -273.15:
        raise ValueError("below absolute zero")
    self.celsius = value      # chỉ chạy khi hợp lệ
\`\`\`

### Lỗi hay gặp
- Gán \`self.celsius = value\` trước rồi mới kiểm tra: giá trị sai đã ghi đè giá trị cũ dù có ném lỗi.
- \`print("error")\` thay vì \`raise ValueError\`: test không bắt được ngoại lệ nào.
- Dùng \`<=\` thay vì \`<\`: đúng -273.15 bị từ chối nhầm.
- Lưu sẵn \`float(celsius)\` hoặc làm tròn: \`get_celsius()\` in \`25.0\` thay vì \`25\`.

### Độ phức tạp
- Thời gian: O(1) cho mọi phương thức.
- Bộ nhớ: O(1) cho mỗi đối tượng.`,
    hint: 'Let __init__ call set_celsius so the absolute-zero check is written only once, and raise before assigning so a bad value never replaces the old one.',
  },
  {
    id: 'ch8-safe-divide',
    chapter: 8,
    title: 'Safe division with finally',
    difficulty: 'easy',
    statement: `Write a function \`safe_divide(a, b)\` that uses \`try\` / \`except\` / \`else\` / \`finally\`:

- If \`a / b\` succeeds, **return** the result (do not print it).
- If the division raises \`ZeroDivisionError\`, print \`Error: division by zero\` and return \`None\`.
- If the division raises \`TypeError\` (for example one operand is a string or \`None\`), print \`Error: invalid operands\` and return \`None\`.
- In **every** case the function prints \`Done\` as the last line it prints — put that in a \`finally\` block.

Notice the order of the output: \`Done\` is printed by the function *before* the caller gets to print the returned value.

**Example**

\`\`\`python
print(safe_divide(10, 4))
# Done
# 2.5
print(safe_divide(1, 0))
# Error: division by zero
# Done
# None
\`\`\`

**Constraints:** \`a\` and \`b\` can be any values; only \`ZeroDivisionError\` and \`TypeError\` need to be handled.`,
    starterCode: `def safe_divide(a, b):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'print(safe_divide(10, 4))', expected: 'Done\n2.5' },
      { code: 'print(safe_divide(1, 0))', expected: 'Error: division by zero\nDone\nNone' },
    ],
    hiddenTests: [
      { code: 'print(safe_divide("6", 2))', expected: 'Error: invalid operands\nDone\nNone' },
      { code: 'print(safe_divide(0, 5))', expected: 'Done\n0.0' },
      { code: 'print(safe_divide(7, -2))', expected: 'Done\n-3.5' },
      { code: 'print(safe_divide(1.5, 0.0))', expected: 'Error: division by zero\nDone\nNone' },
      { code: 'print(safe_divide(None, 3))', expected: 'Error: invalid operands\nDone\nNone' },
      { code: 'r = safe_divide(9, 3)\nprint(r, type(r).__name__)', expected: 'Done\n3.0 float' },
      { code: 'results = [safe_divide(a, b) for a, b in [(1, 2), (1, 0), ([], 1)]]\nprint(results)', expected: 'Done\nError: division by zero\nDone\nError: invalid operands\nDone\n[0.5, None, None]' },
    ],
    solution: `def safe_divide(a, b):
    try:
        result = a / b
    except ZeroDivisionError:
        print("Error: division by zero")
        return None
    except TypeError:
        print("Error: invalid operands")
        return None
    else:
        return result
    finally:
        print("Done")
`,
    explanation: `### Ý tưởng
Đặt **chỉ phép chia** vào \`try\`, mỗi loại lỗi có một khối \`except\` riêng, kết quả trả về trong \`else\` (chạy khi không có lỗi), và \`print("Done")\` trong \`finally\`. Khối \`finally\` luôn chạy, kể cả khi \`try\`/\`except\`/\`else\` đã gặp \`return\`: Python tạm giữ giá trị trả về, chạy \`finally\` rồi mới thật sự trả về.

### Từng bước
1. \`try: result = a / b\`: dòng duy nhất có thể ném lỗi.
2. \`except ZeroDivisionError:\` in \`Error: division by zero\` rồi \`return None\` (\`1 / 0\` và \`1.5 / 0.0\` đều rơi vào đây).
3. \`except TypeError:\` in \`Error: invalid operands\` rồi \`return None\` (\`"6" / 2\`, \`None / 3\`, \`[] / 1\`).
4. \`else: return result\` chỉ chạy khi \`try\` không lỗi.
5. \`finally: print("Done")\` chạy sau cùng ở cả ba nhánh, **trước** khi hàm trả quyền về cho lời gọi \`print(safe_divide(...))\`. Vì vậy \`Done\` luôn xuất hiện trước giá trị trả về.

### Lỗi hay gặp
- In \`Done\` ở cuối hàm (sau khối \`try\`) thay vì trong \`finally\`: các nhánh đã \`return\` sẽ bỏ qua dòng đó.
- Viết \`return\` bên trong \`finally\`: nó **ghi đè** mọi giá trị trả về trước đó (hàm luôn trả về giá trị của \`finally\`).
- Dùng một \`except Exception:\` chung: không phân biệt được hai thông báo lỗi khác nhau.
- \`print(result)\` trong hàm thay vì \`return\`: đầu ra bị in hai lần hoặc thành \`None\`.

### Độ phức tạp
- Thời gian: O(1).
- Bộ nhớ: O(1).`,
    hint: 'Put only the division in try, one except per error type, return the result in else, and print("Done") in finally: finally runs even after a return.',
  },
  {
    id: 'ch8-person-student',
    chapter: 8,
    title: 'Person and Student',
    difficulty: 'easy',
    statement: `Practise inheritance with \`super()\`.

**\`Person\`**
- \`Person(name, age)\` stores both values.
- \`get_name()\` and \`get_age()\` return them.
- \`birthday()\` adds 1 to the age (it returns nothing).
- \`introduce()\` returns \`"Hi, I am <name>"\`.
- \`str(p)\` is \`"<name> (<age>)"\`, e.g. \`Binh (40)\`.

**\`Student(Person)\`**
- \`Student(name, age, major)\` must call the parent constructor with \`super().__init__(...)\` and also store \`major\`.
- \`get_major()\` returns the major.
- \`introduce()\` is **overridden** and returns \`"Hi, I am <name> and I study <major>"\`.
- \`str(s)\` is the parent's string followed by \` - <major>\`, e.g. \`An (19) - IT\`. Reuse the parent's version with \`super().__str__()\`.
- \`birthday\`, \`get_name\` and \`get_age\` are inherited unchanged.

**Example**

\`\`\`python
s = Student("An", 19, "IT")
print(s)                   # An (19) - IT
s.birthday()
print(s.get_age())         # 20
print(s.introduce())       # Hi, I am An and I study IT
print(Person("Binh", 40))  # Binh (40)
\`\`\`

**Constraints:** methods return values; do not print inside them.`,
    starterCode: `class Person:
    # YOUR CODE HERE
    pass


class Student(Person):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 's = Student("An", 19, "IT")\nprint(s)\ns.birthday()\nprint(s.get_age())\nprint(s.introduce())', expected: 'An (19) - IT\n20\nHi, I am An and I study IT' },
      { code: 'p = Person("Binh", 40)\nprint(p)\nprint(p.introduce())', expected: 'Binh (40)\nHi, I am Binh' },
    ],
    hiddenTests: [
      { code: 'p = Person("C", 1)\np.birthday()\np.birthday()\nprint(p, p.get_name())', expected: 'C (3) C' },
      { code: 's = Student("D", 20, "Math")\nprint(s.get_name(), s.get_age(), s.get_major())', expected: 'D 20 Math' },
      { code: 'print(isinstance(Student("a", 1, "b"), Person))\nprint(isinstance(Person("a", 1), Student))', expected: 'True\nFalse' },
      { code: 'for x in [Person("P", 30), Student("S", 18, "CS")]:\n    print(x.introduce())', expected: 'Hi, I am P\nHi, I am S and I study CS' },
      { code: 's = Student("E", 21, "AI")\ns.birthday()\nprint(s)', expected: 'E (22) - AI' },
      { code: 'print(hasattr(Person("a", 1), "get_major"))\nprint(Person("a", 1).birthday())', expected: 'False\nNone' },
      { code: 'a = Student("A", 18, "X")\nb = Student("B", 19, "Y")\na.birthday()\nprint(a, "|", b)', expected: 'A (19) - X | B (19) - Y' },
    ],
    solution: `class Person:
    def __init__(self, name, age):
        self.name = name
        self.age = age

    def get_name(self):
        return self.name

    def get_age(self):
        return self.age

    def birthday(self):
        self.age += 1

    def introduce(self):
        return "Hi, I am " + self.name

    def __str__(self):
        return self.name + " (" + str(self.age) + ")"


class Student(Person):
    def __init__(self, name, age, major):
        super().__init__(name, age)
        self.major = major

    def get_major(self):
        return self.major

    def introduce(self):
        return "Hi, I am " + self.name + " and I study " + self.major

    def __str__(self):
        return super().__str__() + " - " + self.major
`,
    explanation: `### Ý tưởng
\`Student\` **là một** \`Person\` có thêm ngành học. Phần chung (tên, tuổi, \`birthday\`, getter) viết một lần ở \`Person\`; \`Student\` chỉ thêm \`major\`, ghi đè \`introduce\` và mở rộng \`__str__\` bằng cách gọi lại phiên bản của lớp cha qua \`super()\`.

### Từng bước
1. \`Person.__init__\` lưu \`self.name\`, \`self.age\`; \`get_name\`, \`get_age\` trả về chúng; \`birthday\` làm \`self.age += 1\`.
2. \`Person.introduce\` trả về \`"Hi, I am " + self.name\`; \`Person.__str__\` trả về \`self.name + " (" + str(self.age) + ")"\`.
3. \`Student.__init__\` gọi \`super().__init__(name, age)\` để lớp cha tạo \`name\`, \`age\`, rồi mới gán \`self.major = major\`.
4. \`Student.introduce\` ghi đè hoàn toàn phiên bản của cha.
5. \`Student.__str__\` trả về \`super().__str__() + " - " + self.major\`: dùng lại định dạng \`"An (19)"\` của cha thay vì viết lại.
6. Khi gọi \`s.birthday()\` trên một \`Student\`, Python không thấy \`birthday\` trong \`Student\` nên tìm lên \`Person\` và chạy phương thức đó.

### Lỗi hay gặp
- Quên \`super().__init__(name, age)\`: đối tượng \`Student\` không có \`self.name\`, gọi \`introduce\` gây \`AttributeError\`.
- Viết \`Person.__init__(name, age)\` (thiếu \`self\`): sai số tham số; nếu gọi qua tên lớp thì phải là \`Person.__init__(self, name, age)\`.
- Trong \`Student.__str__\` gọi \`str(self)\` thay vì \`super().__str__()\`: đệ quy vô hạn (\`RecursionError\`).
- Viết lại \`birthday\` hay getter trong \`Student\`: không sai nhưng thừa, mất ý nghĩa của kế thừa.

### Độ phức tạp
- Thời gian: O(1) cho mọi phương thức.
- Bộ nhớ: O(1) cho mỗi đối tượng.`,
    hint: 'In Student.__init__ call super().__init__(name, age) before setting self.major; in Student.__str__ return super().__str__() + " - " + self.major.',
  },
  {
    id: 'ch8-inventory',
    chapter: 8,
    title: 'Shop inventory',
    difficulty: 'medium',
    statement: `\`OutOfStockError\` is given (only used for raising). Write a class \`Inventory\` that tracks the quantity and unit price of each item:

- \`Inventory()\` starts empty.
- \`add_item(name, qty, price)\` — raise \`ValueError\` if \`qty <= 0\` or \`price < 0\` (a price of 0 is allowed). If the item is new, store it; if it already exists, **add** \`qty\` to its quantity and **replace** its price with the new one.
- \`remove_item(name, qty)\` — checks in this order: unknown item → \`KeyError\`; \`qty <= 0\` → \`ValueError\`; \`qty\` larger than the stock → \`OutOfStockError\`. A failed call changes nothing. When the stock of an item reaches 0, the item is removed completely.
- \`quantity(name)\` returns the current quantity (\`0\` for an unknown item).
- \`total_value()\` **returns** the sum of \`qty * price\` over all items (\`0\` when empty; the tests format it with \`"%.2f"\`).
- \`report()\` **prints** one line per item, ordered by name, in the format \`<name>: <qty> x <price>\` with the price shown with exactly 2 digits after the decimal point. If the inventory is empty it prints \`(empty)\`. It returns nothing.

**Example**

\`\`\`python
inv = Inventory()
inv.add_item("pen", 10, 0.5)
inv.add_item("book", 2, 12)
inv.remove_item("pen", 4)
inv.report()
# book: 2 x 12.00
# pen: 6 x 0.50
print("%.2f" % inv.total_value())   # 27.00
\`\`\`

**Constraints:** quantities are ints; prices are ints or floats; at most 100 items.`,
    starterCode: `class OutOfStockError(Exception):
    pass  # only used for raising, nothing to change here


class Inventory:
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'inv = Inventory()\ninv.add_item("pen", 10, 0.5)\ninv.add_item("book", 2, 12)\ninv.remove_item("pen", 4)\ninv.report()\nprint("%.2f" % inv.total_value())', expected: 'book: 2 x 12.00\npen: 6 x 0.50\n27.00' },
      { code: "inv = Inventory()\ninv.add_item('pen', 3, 1)\ntry:\n    inv.remove_item('pen', 5)\nexcept Exception as e:\n    print(str(type(e)) + ' was raised')\nprint(inv.quantity('pen'))", expected: "<class '__main__.OutOfStockError'> was raised\n3" },
    ],
    hiddenTests: [
      { code: 'inv = Inventory()\ninv.report()\nprint(inv.total_value())\nprint(inv.quantity("nothing"))', expected: '(empty)\n0\n0' },
      { code: "inv = Inventory()\ntry:\n    inv.remove_item('ghost', 1)\nexcept Exception as e:\n    print(str(type(e)) + ' was raised')", expected: "<class 'KeyError'> was raised" },
      { code: "inv = Inventory()\nfor args in [('a', 0, 1), ('a', -2, 1), ('a', 1, -0.5)]:\n    try:\n        inv.add_item(*args)\n    except Exception as e:\n        print(str(type(e)) + ' was raised')\ninv.report()", expected: "<class 'ValueError'> was raised\n<class 'ValueError'> was raised\n<class 'ValueError'> was raised\n(empty)" },
      { code: "inv = Inventory()\ninv.add_item('a', 5, 2)\ntry:\n    inv.remove_item('a', 0)\nexcept Exception as e:\n    print(str(type(e)) + ' was raised')\nprint(inv.quantity('a'))", expected: "<class 'ValueError'> was raised\n5" },
      { code: "inv = Inventory()\ninv.add_item('cup', 2, 3)\ninv.add_item('cup', 3, 4)\nprint(inv.quantity('cup'))\ninv.report()", expected: '5\ncup: 5 x 4.00' },
      { code: "inv = Inventory()\ninv.add_item('a', 2, 1)\ninv.add_item('b', 1, 1)\ninv.remove_item('a', 2)\nprint(inv.quantity('a'))\ninv.report()", expected: '0\nb: 1 x 1.00' },
      { code: "inv = Inventory()\ninv.add_item('a', 1, 1)\ninv.remove_item('a', 1)\ntry:\n    inv.remove_item('a', 1)\nexcept Exception as e:\n    print(str(type(e)) + ' was raised')", expected: "<class 'KeyError'> was raised" },
      { code: 'inv = Inventory()\ninv.add_item("z", 1, 0)\ninv.add_item("m", 3, 1.25)\ninv.add_item("b", 4, 2.5)\ninv.report()\nprint("%.2f" % inv.total_value())', expected: 'b: 4 x 2.50\nm: 3 x 1.25\nz: 1 x 0.00\n13.75' },
      { code: 'inv = Inventory()\ninv.add_item("x", 1, 1)\nr = inv.report()\nprint(r)', expected: 'x: 1 x 1.00\nNone' },
    ],
    solution: `class OutOfStockError(Exception):
    pass  # only used for raising, nothing to change here


class Inventory:
    def __init__(self):
        self.items = {}   # name -> [quantity, price]

    def add_item(self, name, qty, price):
        if qty <= 0:
            raise ValueError("quantity must be positive")
        if price < 0:
            raise ValueError("price must be >= 0")
        if name in self.items:
            self.items[name][0] += qty
            self.items[name][1] = price
        else:
            self.items[name] = [qty, price]

    def remove_item(self, name, qty):
        if name not in self.items:
            raise KeyError(name)
        if qty <= 0:
            raise ValueError("quantity must be positive")
        stock = self.items[name][0]
        if qty > stock:
            raise OutOfStockError(name)
        if qty == stock:
            del self.items[name]
        else:
            self.items[name][0] -= qty

    def quantity(self, name):
        if name in self.items:
            return self.items[name][0]
        return 0

    def total_value(self):
        total = 0
        for qty, price in self.items.values():
            total += qty * price
        return total

    def report(self):
        if not self.items:
            print("(empty)")
            return
        for name in sorted(self.items):
            qty, price = self.items[name]
            print("%s: %d x %.2f" % (name, qty, price))
`,
    explanation: `### Ý tưởng
Lưu kho trong một dict \`self.items\` ánh xạ **tên → [số lượng, đơn giá]**. Mỗi phương thức sửa dữ liệu đều kiểm tra lỗi theo đúng thứ tự đề cho và \`raise\` trước khi đụng vào dict. Đề phân biệt rõ phương thức **trả về** (\`quantity\`, \`total_value\`) và phương thức **in ra** (\`report\`).

### Từng bước
1. \`__init__\` tạo \`self.items = {}\` riêng cho mỗi kho.
2. \`add_item\`: \`qty <= 0\` hoặc \`price < 0\` → \`ValueError\`. Nếu \`name in self.items\` thì cộng số lượng \`self.items[name][0] += qty\` và thay giá \`self.items[name][1] = price\`; ngược lại tạo mới \`[qty, price]\`.
3. \`remove_item\` kiểm tra lần lượt: \`name not in self.items\` → \`KeyError\`; \`qty <= 0\` → \`ValueError\`; \`qty > stock\` → \`OutOfStockError\`. Nếu lấy đúng hết hàng (\`qty == stock\`) thì \`del self.items[name]\`, còn lại trừ số lượng.
4. \`quantity\` trả về \`self.items[name][0]\` hoặc \`0\` khi không có.
5. \`total_value\` duyệt \`for qty, price in self.items.values()\` (mở gói list hai phần tử) và cộng dồn \`qty * price\`.
6. \`report\`: kho rỗng thì in \`(empty)\` rồi \`return\`; ngược lại duyệt \`sorted(self.items)\` (sắp xếp theo khoá) và in bằng \`"%s: %d x %.2f"\`.

### Lỗi hay gặp
- Khi thêm mặt hàng đã có lại ghi đè số lượng (\`self.items[name] = [qty, price]\`): mất số hàng cũ.
- Không xoá mặt hàng khi số lượng về 0: \`report\` in ra dòng \`a: 0 x ...\` và lần xoá tiếp theo ném \`OutOfStockError\` thay vì \`KeyError\`.
- \`report\` trả về chuỗi thay vì \`print\`: test không thấy gì được in.
- Dùng \`qty >= stock\` làm điều kiện hết hàng: lấy đúng toàn bộ số hàng còn lại bị từ chối nhầm.

### Độ phức tạp
- Thời gian: \`add_item\`, \`remove_item\`, \`quantity\` O(1); \`total_value\` O(n); \`report\` O(n log n) do sắp xếp.
- Bộ nhớ: O(n) với n mặt hàng.`,
    hint: 'Store a dict name -> [qty, price]. Check the error conditions in the given order before changing anything; report() loops over sorted(self.items) and prints with "%s: %d x %.2f".',
  },
  {
    id: 'ch8-validate-records',
    chapter: 8,
    title: 'Validating records with custom exceptions',
    difficulty: 'medium',
    statement: `Read \`"name,age"\` records and report problems with your own exception hierarchy.

**Exceptions** (\`ValidationError\` is given)
- \`ValidationError(Exception)\` — base class of every validation problem.
- \`EmptyNameError(ValidationError)\` — raised with the message \`name is empty\`.
- \`InvalidAgeError(ValidationError)\` — its constructor is \`InvalidAgeError(value)\`: it stores \`value\` in the attribute \`self.value\` and its message (\`str(e)\`) is \`invalid age: <value>\`. Pass the message to the parent constructor with \`super().__init__(...)\`.

**\`parse_person(line)\`** returns a tuple \`(name, age)\`:
1. If \`line\` has no comma, raise \`ValidationError("missing comma")\`.
2. Split at the **first** comma; strip spaces from both parts.
3. If the name is empty, raise \`EmptyNameError\`.
4. If the age text cannot be converted with \`int(...)\`, or the age is not between 0 and 150 inclusive, raise \`InvalidAgeError(age_text)\` where \`age_text\` is the stripped text.

**\`load_people(lines)\`** returns the list of tuples for the valid lines, in order. For each invalid line it prints \`line <i>: <ExceptionClassName>: <message>\` (\`i\` starts at 1) and keeps going. It catches **only** \`ValidationError\` (which also covers its subclasses).

**Example**

\`\`\`python
print(parse_person("An, 20"))      # ('An', 20)
people = load_people(["Lan,19", "Bo,abc", ",5"])
# line 2: InvalidAgeError: invalid age: abc
# line 3: EmptyNameError: name is empty
print(people)                      # [('Lan', 19)]
\`\`\`

**Constraints:** every line is a string; at most 100 lines.`,
    starterCode: `class ValidationError(Exception):
    pass  # base class for every validation problem (given)


class EmptyNameError(ValidationError):
    # YOUR CODE HERE
    pass


class InvalidAgeError(ValidationError):
    # YOUR CODE HERE
    pass


def parse_person(line):
    # YOUR CODE HERE
    pass


def load_people(lines):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'print(parse_person("An, 20"))\npeople = load_people(["Lan,19", "Bo,abc", ",5"])\nprint(people)', expected: "('An', 20)\nline 2: InvalidAgeError: invalid age: abc\nline 3: EmptyNameError: name is empty\n[('Lan', 19)]" },
      { code: "try:\n    parse_person('Bo,-1')\nexcept ValidationError as e:\n    print(type(e).__name__, e.value, e)", expected: 'InvalidAgeError -1 invalid age: -1' },
    ],
    hiddenTests: [
      { code: 'print(issubclass(EmptyNameError, ValidationError), issubclass(InvalidAgeError, ValidationError), issubclass(ValidationError, Exception))', expected: 'True True True' },
      { code: "try:\n    parse_person('Bo')\nexcept Exception as e:\n    print(type(e).__name__ + ': ' + str(e))", expected: 'ValidationError: missing comma' },
      { code: 'print(parse_person("  Mai  ,  150 "))\nprint(parse_person("Tu,0"))', expected: "('Mai', 150)\n('Tu', 0)" },
      { code: "for line in ['A,151', 'A,1.5', 'A,1,2', 'A,']:\n    try:\n        parse_person(line)\n    except InvalidAgeError as e:\n        print(repr(e.value), str(e))", expected: "'151' invalid age: 151\n'1.5' invalid age: 1.5\n'1,2' invalid age: 1,2\n'' invalid age:" },
      { code: "try:\n    parse_person('   , 30')\nexcept EmptyNameError as e:\n    print('empty:', e)", expected: 'empty: name is empty' },
      { code: 'print(load_people([]))\nprint(load_people(["x,1", "y,2"]))', expected: "[]\n[('x', 1), ('y', 2)]" },
      { code: 'r = load_people(["no comma", "ok,7", ",", "z,999"])\nprint(r)', expected: "line 1: ValidationError: missing comma\nline 3: EmptyNameError: name is empty\nline 4: InvalidAgeError: invalid age: 999\n[('ok', 7)]" },
      { code: 'e = InvalidAgeError(42)\nprint(e.value, e)\nprint(isinstance(e, ValidationError))', expected: '42 invalid age: 42\nTrue' },
    ],
    solution: `class ValidationError(Exception):
    pass  # base class for every validation problem (given)


class EmptyNameError(ValidationError):
    pass


class InvalidAgeError(ValidationError):
    def __init__(self, value):
        super().__init__("invalid age: " + str(value))
        self.value = value


def parse_person(line):
    if "," not in line:
        raise ValidationError("missing comma")
    name, age_text = line.split(",", 1)
    name = name.strip()
    age_text = age_text.strip()
    if name == "":
        raise EmptyNameError("name is empty")
    try:
        age = int(age_text)
    except ValueError:
        raise InvalidAgeError(age_text)
    if age < 0 or age > 150:
        raise InvalidAgeError(age_text)
    return name, age


def load_people(lines):
    people = []
    for i, line in enumerate(lines, 1):
        try:
            people.append(parse_person(line))
        except ValidationError as e:
            print("line %d: %s: %s" % (i, type(e).__name__, e))
    return people
`,
    explanation: `### Ý tưởng
Tự định nghĩa một **cây ngoại lệ**: \`ValidationError\` là gốc, hai lớp con mô tả từng loại lỗi cụ thể. Hàm \`parse_person\` chỉ việc \`raise\` đúng loại; hàm \`load_people\` bắt một lần bằng \`except ValidationError\`, vì khối \`except\` của lớp cha bắt được mọi lớp con. Lỗi \`ValueError\` của \`int()\` được "dịch" sang \`InvalidAgeError\` cho thống nhất.

### Từng bước
1. \`EmptyNameError\` chỉ cần \`pass\`: thông điệp được truyền khi \`raise EmptyNameError("name is empty")\`.
2. \`InvalidAgeError.__init__(self, value)\` gọi \`super().__init__("invalid age: " + str(value))\` để \`str(e)\` ra đúng thông điệp, rồi lưu \`self.value = value\`.
3. \`parse_person\`: không có \`","\` → \`raise ValidationError("missing comma")\`. \`line.split(",", 1)\` tách tại dấu phẩy **đầu tiên** (\`"A,1,2"\` cho tuổi \`"1,2"\`). Hai phần được \`strip()\`.
4. Tên rỗng → \`EmptyNameError\` (kiểm tra tên trước tuổi, nên dòng \`","\` báo lỗi tên).
5. \`try: age = int(age_text)\` / \`except ValueError: raise InvalidAgeError(age_text)\`; sau đó kiểm tra khoảng \`0..150\`, sai cũng ném \`InvalidAgeError(age_text)\`.
6. \`load_people\`: \`enumerate(lines, 1)\` cho số dòng từ 1; trong \`try\` thêm kết quả vào list, \`except ValidationError as e\` in \`"line %d: %s: %s" % (i, type(e).__name__, e)\` rồi đi tiếp.

\`\`\`python
class InvalidAgeError(ValidationError):
    def __init__(self, value):
        super().__init__("invalid age: " + str(value))
        self.value = value
\`\`\`

### Lỗi hay gặp
- Cho \`EmptyNameError\` kế thừa \`Exception\` thay vì \`ValidationError\`: \`load_people\` không bắt được nó và chương trình dừng.
- Quên \`super().__init__(...)\` trong \`InvalidAgeError\`: \`str(e)\` ra chuỗi rỗng thay vì \`invalid age: ...\`.
- \`line.split(",")\` không giới hạn: dòng có hai dấu phẩy làm việc gán \`name, age_text = ...\` ném \`ValueError\` lạ.
- \`load_people\` bắt \`except Exception\`: vẫn qua test nhưng che giấu các bug thật (ví dụ lỗi đánh máy tên biến).

### Độ phức tạp
- Thời gian: O(L) cho mỗi dòng độ dài L; \`load_people\` O(tổng độ dài các dòng).
- Bộ nhớ: O(k) cho list k bản ghi hợp lệ.`,
    hint: 'Make both new classes inherit from ValidationError. In InvalidAgeError.__init__ call super().__init__("invalid age: " + str(value)) and keep self.value. Convert int() failures with except ValueError: raise InvalidAgeError(age_text).',
  },
  {
    id: 'ch8-duration',
    chapter: 8,
    title: 'Duration with comparison operators',
    difficulty: 'medium',
    statement: `Write a class \`Duration\` that represents a length of time.

- \`Duration(hours=0, minutes=0, seconds=0)\` — raise \`ValueError\` if any argument is negative. Values do not have to be "normal": \`Duration(0, 90)\` is 1 hour 30 minutes.
- \`total_seconds()\` returns the whole length in seconds (an int).
- \`a + b\` returns a **new** \`Duration\`.
- \`a - b\` returns a **new** \`Duration\`; raise \`ValueError\` if \`b\` is longer than \`a\`.
- \`a == b\` and \`a < b\` compare the lengths. (With \`__eq__\` and \`__lt__\` defined, \`!=\`, \`>\`, \`sorted()\`, \`min()\` and \`max()\` also work.)
- \`str(d)\` is \`H:MM:SS\`: the hours with no padding (they may exceed 24), then minutes and seconds with 2 digits each, e.g. \`1:02:03\`, \`0:00:00\`, \`25:00:00\`.

**Example**

\`\`\`python
a = Duration(1, 30)
b = Duration(minutes=45, seconds=30)
print(a + b)                          # 2:15:30
print(a - b)                          # 0:44:30
print(b < a, a == Duration(0, 90))    # True True
\`\`\`

**Constraints:** all arguments are ints.`,
    starterCode: `class Duration:
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'a = Duration(1, 30)\nb = Duration(minutes=45, seconds=30)\nprint(a + b)\nprint(a - b)\nprint(b < a, a == Duration(0, 90))', expected: '2:15:30\n0:44:30\nTrue True' },
      { code: "try:\n    Duration(0, 1) - Duration(0, 2)\nexcept Exception as e:\n    print(str(type(e)) + ' was raised')", expected: "<class 'ValueError'> was raised" },
    ],
    hiddenTests: [
      { code: 'print(Duration())\nprint(Duration(seconds=3661))\nprint(Duration(25))', expected: '0:00:00\n1:01:01\n25:00:00' },
      { code: 'print(Duration(0, 0, 59) + Duration(0, 0, 1))\nprint(Duration(0, 59, 59) + Duration(seconds=1))', expected: '0:01:00\n1:00:00' },
      { code: 'print(Duration(2, 5, 7).total_seconds())', expected: '7507' },
      { code: "for args in [(-1, 0, 0), (0, -1, 0), (0, 0, -5)]:\n    try:\n        Duration(*args)\n    except Exception as e:\n        print(str(type(e)) + ' was raised')", expected: "<class 'ValueError'> was raised\n<class 'ValueError'> was raised\n<class 'ValueError'> was raised" },
      { code: 'ds = [Duration(0, 10), Duration(1), Duration(seconds=30), Duration(0, 0, 600)]\nprint(*sorted(ds))\nprint(max(ds), min(ds))', expected: '0:00:30 0:10:00 0:10:00 1:00:00\n1:00:00 0:00:30' },
      { code: 'a = Duration(0, 5)\nb = Duration(0, 5)\nprint(a == b, a != b, a < b, a > b)', expected: 'True False False False' },
      { code: 'a = Duration(1)\nb = Duration(0, 1)\nc = a + b\nprint(a, b, c)\nprint(a - a)', expected: '1:00:00 0:01:00 1:01:00\n0:00:00' },
      { code: 'print(Duration(0, 120) == Duration(2), Duration(0, 0, 1) < Duration(0, 0, 0))', expected: 'True False' },
    ],
    solution: `class Duration:
    def __init__(self, hours=0, minutes=0, seconds=0):
        if hours < 0 or minutes < 0 or seconds < 0:
            raise ValueError("negative duration")
        self.total = hours * 3600 + minutes * 60 + seconds

    def total_seconds(self):
        return self.total

    def __add__(self, other):
        return Duration(seconds=self.total + other.total)

    def __sub__(self, other):
        if other.total > self.total:
            raise ValueError("result would be negative")
        return Duration(seconds=self.total - other.total)

    def __eq__(self, other):
        return self.total == other.total

    def __lt__(self, other):
        return self.total < other.total

    def __str__(self):
        h = self.total // 3600
        m = self.total % 3600 // 60
        s = self.total % 60
        return "%d:%02d:%02d" % (h, m, s)
`,
    explanation: `### Ý tưởng
Thay vì lưu ba số giờ/phút/giây (phải tự xử lý "nhớ" khi cộng), ta lưu **một số duy nhất**: tổng số giây \`self.total\`. Cộng, trừ, so sánh trở thành phép toán trên số nguyên; chỉ khi in ra mới đổi ngược về \`H:MM:SS\` bằng \`//\` và \`%\`.

### Từng bước
1. \`__init__\`: nếu có đối số âm → \`ValueError\`; ngược lại \`self.total = hours * 3600 + minutes * 60 + seconds\` (nên \`Duration(0, 90)\` tự thành 5400 giây).
2. \`total_seconds\` trả về \`self.total\`.
3. \`__add__\` tạo \`Duration(seconds=self.total + other.total)\`: đối tượng **mới**, hai toán hạng không đổi.
4. \`__sub__\` kiểm tra \`other.total > self.total\` → \`ValueError\`, rồi tạo \`Duration\` mới từ hiệu.
5. \`__eq__\` và \`__lt__\` so sánh \`self.total\`. Python tự suy ra \`!=\` từ \`__eq__\`; với \`a > b\` nó thử \`b < a\`, và \`sorted\`/\`min\`/\`max\` chỉ cần \`<\`.
6. \`__str__\`: \`h = total // 3600\`, \`m = total % 3600 // 60\`, \`s = total % 60\`, định dạng \`"%d:%02d:%02d"\` (\`%02d\` thêm số 0 đằng trước).

\`\`\`python
print("%d:%02d:%02d" % (1, 2, 3))   # 1:02:03
\`\`\`

### Lỗi hay gặp
- Lưu riêng giờ/phút/giây rồi cộng từng phần: \`0:59:59 + 0:00:01\` ra \`0:59:60\` thay vì \`1:00:00\`.
- Quên \`%02d\`: in \`1:2:3\` thay vì \`1:02:03\`.
- Không định nghĩa \`__lt__\`: \`sorted(ds)\` và \`b < a\` gây \`TypeError\`.
- \`__add__\` sửa \`self.total += ...\` rồi \`return self\`: \`a + b\` làm thay đổi \`a\`.

### Độ phức tạp
- Thời gian: O(1) cho mỗi phép toán; sắp xếp n khoảng thời gian là O(n log n).
- Bộ nhớ: O(1) cho mỗi đối tượng.`,
    hint: 'Store one number, the total seconds, and convert back with // and % only in __str__. Defining __eq__ and __lt__ is enough for ==, !=, <, >, sorted(), min() and max().',
  },
  {
    id: 'ch8-course',
    chapter: 8,
    title: 'Course enrollment',
    difficulty: 'medium',
    statement: `\`CourseFullError\` and \`NotEnrolledError\` are given (only used for raising). Write a class \`Course\`:

- \`Course(code, capacity)\` starts with no students and no grades.
- \`enroll(student_id)\` — checks in this order: already enrolled → \`ValueError\`; course full (number of students \`== capacity\`) → \`CourseFullError\`.
- \`drop(student_id)\` — not enrolled → \`NotEnrolledError\`; otherwise remove the student **and their grade** (if any).
- \`set_grade(student_id, grade)\` — not enrolled → \`NotEnrolledError\`; grade outside \`0..10\` (inclusive) → \`ValueError\`. Setting a grade again replaces the old one.
- \`average()\` returns the average of the grades given so far as a float, or \`None\` when no student has a grade (the tests format it with \`"%.2f"\`).
- \`ranking()\` returns a list of \`(student_id, grade)\` tuples for students that have a grade, sorted by grade from **highest to lowest**; equal grades are ordered by \`student_id\` ascending.
- \`len(c)\` is the number of enrolled students.
- \`str(c)\` is \`"<code> (<enrolled>/<capacity>)"\`, e.g. \`IT1110E (2/40)\`.

**Example**

\`\`\`python
c = Course("IT1110E", 2)
c.enroll("s1")
c.enroll("s2")
c.set_grade("s1", 8)
c.set_grade("s2", 9.5)
print(c)                       # IT1110E (2/2)
print(c.ranking())             # [('s2', 9.5), ('s1', 8)]
print("%.2f" % c.average())    # 8.75
\`\`\`

**Constraints:** student ids are strings; grades are ints or floats; \`1 <= capacity <= 200\`.`,
    starterCode: `class CourseFullError(Exception):
    pass  # only used for raising


class NotEnrolledError(Exception):
    pass  # only used for raising


class Course:
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'c = Course("IT1110E", 2)\nc.enroll("s1")\nc.enroll("s2")\nc.set_grade("s1", 8)\nc.set_grade("s2", 9.5)\nprint(c)\nprint(c.ranking())\nprint("%.2f" % c.average())', expected: "IT1110E (2/2)\n[('s2', 9.5), ('s1', 8)]\n8.75" },
      { code: "c = Course('C', 1)\nc.enroll('a')\ntry:\n    c.enroll('b')\nexcept Exception as e:\n    print(str(type(e)) + ' was raised')\nprint(len(c))", expected: "<class '__main__.CourseFullError'> was raised\n1" },
    ],
    hiddenTests: [
      { code: 'c = Course("X", 3)\nprint(c, len(c))\nprint(c.average())\nprint(c.ranking())', expected: 'X (0/3) 0\nNone\n[]' },
      { code: "c = Course('C', 1)\nc.enroll('a')\ntry:\n    c.enroll('a')\nexcept Exception as e:\n    print(str(type(e)) + ' was raised')", expected: "<class 'ValueError'> was raised" },
      { code: "c = Course('C', 5)\ntry:\n    c.set_grade('ghost', 5)\nexcept Exception as e:\n    print(str(type(e)) + ' was raised')\ntry:\n    c.drop('ghost')\nexcept Exception as e:\n    print(str(type(e)) + ' was raised')", expected: "<class '__main__.NotEnrolledError'> was raised\n<class '__main__.NotEnrolledError'> was raised" },
      { code: "c = Course('C', 5)\nc.enroll('a')\nfor g in [-1, 10.5, 11]:\n    try:\n        c.set_grade('a', g)\n    except Exception as e:\n        print(str(type(e)) + ' was raised')\nc.set_grade('a', 0)\nc.set_grade('a', 10)\nprint(c.ranking())", expected: "<class 'ValueError'> was raised\n<class 'ValueError'> was raised\n<class 'ValueError'> was raised\n[('a', 10)]" },
      { code: "c = Course('C', 5)\nfor s in ['b', 'a', 'c', 'd']:\n    c.enroll(s)\nc.set_grade('b', 7)\nc.set_grade('a', 7)\nc.set_grade('c', 9)\nprint(c.ranking())\nprint('%.2f' % c.average())", expected: "[('c', 9), ('a', 7), ('b', 7)]\n7.67" },
      { code: "c = Course('C', 2)\nc.enroll('a')\nc.enroll('b')\nc.set_grade('a', 4)\nc.drop('a')\nc.enroll('z')\nprint(c, c.ranking(), c.average())", expected: 'C (2/2) [] None' },
      { code: "c = Course('C', 2)\nc.enroll('a')\nc.set_grade('a', 5)\nc.set_grade('a', 6)\nprint(c.ranking(), c.average())", expected: "[('a', 6)] 6.0" },
      { code: 'x = Course("A", 2)\ny = Course("B", 2)\nx.enroll("s")\nprint(len(x), len(y))', expected: '1 0' },
      { code: "c = Course('C', 1)\nc.enroll('a')\nc.set_grade('a', 9)\nc.drop('a')\nc.enroll('a')\nprint(c.ranking(), len(c))", expected: '[] 1' },
    ],
    solution: `class CourseFullError(Exception):
    pass  # only used for raising


class NotEnrolledError(Exception):
    pass  # only used for raising


class Course:
    def __init__(self, code, capacity):
        self.code = code
        self.capacity = capacity
        self.students = []   # enrolled student ids
        self.grades = {}     # student id -> grade

    def enroll(self, student_id):
        if student_id in self.students:
            raise ValueError("already enrolled")
        if len(self.students) >= self.capacity:
            raise CourseFullError(self.code)
        self.students.append(student_id)

    def drop(self, student_id):
        if student_id not in self.students:
            raise NotEnrolledError(student_id)
        self.students.remove(student_id)
        self.grades.pop(student_id, None)

    def set_grade(self, student_id, grade):
        if student_id not in self.students:
            raise NotEnrolledError(student_id)
        if grade < 0 or grade > 10:
            raise ValueError("grade must be between 0 and 10")
        self.grades[student_id] = grade

    def average(self):
        if not self.grades:
            return None
        return sum(self.grades.values()) / len(self.grades)

    def ranking(self):
        return sorted(self.grades.items(), key=lambda p: (-p[1], p[0]))

    def __len__(self):
        return len(self.students)

    def __str__(self):
        return "%s (%d/%d)" % (self.code, len(self.students), self.capacity)
`,
    explanation: `### Ý tưởng
Một lớp học phần cần hai cấu trúc: list \`self.students\` (ai đang đăng ký) và dict \`self.grades\` (ai đã có điểm, điểm bao nhiêu). Mọi thao tác kiểm tra lỗi trước rồi mới sửa hai cấu trúc này; \`drop\` phải xoá ở **cả hai** để không còn điểm "mồ côi".

### Từng bước
1. \`__init__\` lưu \`code\`, \`capacity\` và tạo \`self.students = []\`, \`self.grades = {}\` riêng cho mỗi lớp.
2. \`enroll\`: đã có trong list → \`ValueError\` (kiểm tra trước, nên lớp đầy mà đăng ký trùng vẫn ra \`ValueError\`); \`len(self.students) >= self.capacity\` → \`CourseFullError\`; ngược lại \`append\`.
3. \`drop\`: không có → \`NotEnrolledError\`; ngược lại \`self.students.remove(student_id)\` và \`self.grades.pop(student_id, None)\` (đối số \`None\` giúp không lỗi khi sinh viên chưa có điểm).
4. \`set_grade\`: chưa đăng ký → \`NotEnrolledError\`; ngoài \`0..10\` → \`ValueError\`; ngược lại gán \`self.grades[student_id] = grade\` (gán lại thì ghi đè).
5. \`average\`: dict rỗng → \`None\`; ngược lại \`sum(self.grades.values()) / len(self.grades)\`.
6. \`ranking\`: \`sorted(self.grades.items(), key=lambda p: (-p[1], p[0]))\`. Khoá là tuple: điểm đổi dấu để sắp **giảm dần**, rồi mã sinh viên tăng dần khi bằng điểm.
7. \`__len__\` trả về số sinh viên; \`__str__\` dùng \`"%s (%d/%d)"\`.

### Lỗi hay gặp
- \`drop\` chỉ xoá khỏi list mà quên dict điểm: \`ranking()\` và \`average()\` vẫn tính sinh viên đã rút.
- \`sorted(..., reverse=True)\` theo cả tuple: điểm bằng nhau thì mã sinh viên cũng bị sắp ngược (\`'b'\` trước \`'a'\`).
- Kiểm tra lớp đầy trước khi kiểm tra trùng: sai thứ tự đề yêu cầu.
- \`average()\` chia cho \`len(self.students)\`: sinh viên chưa có điểm bị tính như điểm 0.

### Độ phức tạp
- Thời gian: \`enroll\`, \`drop\`, \`set_grade\` O(n) do tìm trong list; \`average\` O(n); \`ranking\` O(n log n).
- Bộ nhớ: O(n) với n sinh viên.`,
    hint: 'Keep self.students (a list) and self.grades (a dict) in __init__, and remove from both in drop(). sorted(..., key=lambda p: (-p[1], p[0])) gives grade descending, then id ascending.',
  },
  {
    id: 'ch8-vehicle-rental',
    chapter: 8,
    title: 'Vehicle rental shop',
    difficulty: 'hard',
    statement: `Complete this vehicle-rental system (a "Prac 5" style exercise). The exceptions \`InvalidValueError\` and \`VehicleNotAvailableError\` and the **abstract** base class \`Vehicle\` are given — do not change them.

\`Vehicle(plate, daily_rate)\` raises \`InvalidValueError\` if \`daily_rate <= 0\`, and stores \`plate\`, \`daily_rate\` and \`rented = False\`. \`str(v)\` is \`"<ClassName> <plate>"\`. Its abstract method \`rental_cost(days)\` must be implemented by every subclass.

Implement the three subclasses:

| Class | Constructor | \`rental_cost(days)\` |
|---|---|---|
| \`Car\` | \`Car(plate, daily_rate, seats)\` | \`days * daily_rate\`, plus \`20 * days\` when \`seats >= 7\` |
| \`Motorbike\` | \`Motorbike(plate, daily_rate)\` | \`days * daily_rate\`, multiplied by \`0.8\` (20% off) when \`days >= 7\` |
| \`Truck\` | \`Truck(plate, daily_rate, load)\` | \`days * daily_rate + 50 * load\` |

Rules:

1. A subclass constructor first calls \`super().__init__(plate, daily_rate)\` (so the rate is checked first).
2. \`Car\`: \`seats\` must be between 2 and 9 inclusive. \`Truck\`: \`load\` (tonnes) must be \`> 0\`. Otherwise raise \`InvalidValueError\`.
3. \`rental_cost(days)\` raises \`InvalidValueError\` if \`days < 1\`; otherwise it **returns** the cost (no printing, no rounding — the tests use \`"%.2f"\`).

Then write \`RentalShop\`:

- \`add(vehicle)\` — raise \`ValueError\` if a vehicle with the same plate is already in the shop.
- \`rent(plate, days)\` — checks in this order: unknown plate → \`KeyError\`; vehicle already rented → \`VehicleNotAvailableError\`; invalid \`days\` → \`InvalidValueError\` (raised by \`rental_cost\`; the vehicle stays available). On success: mark the vehicle rented, add the cost to the shop's revenue and **return** the cost.
- \`give_back(plate)\` — unknown plate → \`KeyError\`; vehicle not rented → \`ValueError\`; otherwise it becomes available again.
- \`available()\` returns the **sorted list** of plates that are not rented.
- \`revenue()\` returns the total of all successful rentals (\`0\` at the start).

**Example**

\`\`\`python
shop = RentalShop()
shop.add(Car("30A-111", 40, 7))
shop.add(Motorbike("29B-222", 10))
print("%.2f" % shop.rent("30A-111", 3))   # 180.00
print("%.2f" % shop.rent("29B-222", 7))   # 56.00
print(shop.available())                   # []
shop.give_back("30A-111")
print(shop.available(), "%.2f" % shop.revenue())   # ['30A-111'] 236.00
\`\`\`

**Constraints:** rates and loads are ints or floats; \`days\` and \`seats\` are ints.`,
    starterCode: `from abc import ABC, abstractmethod


class InvalidValueError(Exception):
    pass  # only used for raising, nothing to change here


class VehicleNotAvailableError(Exception):
    pass  # only used for raising, nothing to change here


class Vehicle(ABC):
    def __init__(self, plate, daily_rate):
        if daily_rate <= 0:
            raise InvalidValueError("daily rate must be positive")
        self.plate = plate
        self.daily_rate = daily_rate
        self.rented = False

    @abstractmethod
    def rental_cost(self, days):
        pass

    def __str__(self):
        return type(self).__name__ + " " + self.plate


class Car(Vehicle):
    # YOUR CODE HERE
    pass


class Motorbike(Vehicle):
    # YOUR CODE HERE
    pass


class Truck(Vehicle):
    # YOUR CODE HERE
    pass


class RentalShop:
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'shop = RentalShop()\nshop.add(Car("30A-111", 40, 7))\nshop.add(Motorbike("29B-222", 10))\nprint("%.2f" % shop.rent("30A-111", 3))\nprint("%.2f" % shop.rent("29B-222", 7))\nprint(shop.available())\nshop.give_back("30A-111")\nprint(shop.available(), "%.2f" % shop.revenue())', expected: "180.00\n56.00\n[]\n['30A-111'] 236.00" },
      { code: "try:\n    Car('x', 50, 1)\nexcept Exception as e:\n    print(str(type(e)) + ' was raised')\nprint(Truck('51C-999', 100, 2))", expected: "<class '__main__.InvalidValueError'> was raised\nTruck 51C-999" },
    ],
    hiddenTests: [
      { code: 'print(Car("a", 30, 5).rental_cost(2), Car("b", 30, 7).rental_cost(2), Car("c", 30, 9).rental_cost(1))', expected: '60 100 50' },
      { code: 'm = Motorbike("m", 10)\nprint("%.2f %.2f %.2f" % (m.rental_cost(1), m.rental_cost(6), m.rental_cost(7)))', expected: '10.00 60.00 56.00' },
      { code: 't = Truck("t", 100, 2.5)\nprint("%.2f" % t.rental_cost(3))', expected: '425.00' },
      { code: "for make in [lambda: Car('a', 0, 4), lambda: Car('a', 10, 10), lambda: Car('a', -5, 4), lambda: Motorbike('m', 0), lambda: Truck('t', 10, 0), lambda: Truck('t', 10, -1)]:\n    try:\n        make()\n    except Exception as e:\n        print(type(e).__name__)", expected: 'InvalidValueError\nInvalidValueError\nInvalidValueError\nInvalidValueError\nInvalidValueError\nInvalidValueError' },
      { code: "for v in [Car('a', 10, 4), Motorbike('b', 10), Truck('c', 10, 1)]:\n    try:\n        v.rental_cost(0)\n    except Exception as e:\n        print(type(e).__name__)", expected: 'InvalidValueError\nInvalidValueError\nInvalidValueError' },
      { code: "try:\n    Vehicle('x', 10)\nexcept Exception as e:\n    print(str(type(e)) + ' was raised')\nc = Car('a', 1, 2)\nprint(isinstance(c, Vehicle), c.rented, c)", expected: "<class 'TypeError'> was raised\nTrue False Car a" },
      { code: "shop = RentalShop()\nshop.add(Car('a', 10, 4))\nsteps = [lambda: shop.add(Motorbike('a', 5)), lambda: shop.rent('zz', 1), lambda: shop.give_back('a'), lambda: shop.rent('a', 0), lambda: shop.give_back('zz')]\nfor step in steps:\n    try:\n        step()\n    except Exception as e:\n        print(type(e).__name__)\nprint(shop.available(), shop.revenue())", expected: "ValueError\nKeyError\nValueError\nInvalidValueError\nKeyError\n['a'] 0" },
      { code: "shop = RentalShop()\nshop.add(Truck('t', 100, 1))\nshop.rent('t', 1)\nfor days in [2, 0]:\n    try:\n        shop.rent('t', days)\n    except Exception as e:\n        print(str(type(e)) + ' was raised')\nprint('%.2f' % shop.revenue())", expected: "<class '__main__.VehicleNotAvailableError'> was raised\n<class '__main__.VehicleNotAvailableError'> was raised\n150.00" },
      { code: "shop = RentalShop()\nfor v in [Motorbike('c', 5), Car('a', 20, 4), Truck('b', 50, 1)]:\n    shop.add(v)\nprint(shop.available())\nshop.rent('b', 2)\nprint(shop.available())\nshop.give_back('b')\nshop.rent('b', 1)\nprint('%.2f' % shop.revenue())", expected: "['a', 'b', 'c']\n['a', 'c']\n250.00" },
      { code: "shop = RentalShop()\nprint(shop.available(), shop.revenue())\nprint(Motorbike('29X', 3))", expected: '[] 0\nMotorbike 29X' },
    ],
    solution: `from abc import ABC, abstractmethod


class InvalidValueError(Exception):
    pass  # only used for raising, nothing to change here


class VehicleNotAvailableError(Exception):
    pass  # only used for raising, nothing to change here


class Vehicle(ABC):
    def __init__(self, plate, daily_rate):
        if daily_rate <= 0:
            raise InvalidValueError("daily rate must be positive")
        self.plate = plate
        self.daily_rate = daily_rate
        self.rented = False

    @abstractmethod
    def rental_cost(self, days):
        pass

    def __str__(self):
        return type(self).__name__ + " " + self.plate


def check_days(days):
    if days < 1:
        raise InvalidValueError("days must be >= 1")


class Car(Vehicle):
    def __init__(self, plate, daily_rate, seats):
        super().__init__(plate, daily_rate)
        if seats < 2 or seats > 9:
            raise InvalidValueError("seats must be between 2 and 9")
        self.seats = seats

    def rental_cost(self, days):
        check_days(days)
        cost = days * self.daily_rate
        if self.seats >= 7:
            cost += 20 * days
        return cost


class Motorbike(Vehicle):
    # no extra data: the inherited __init__ is enough
    def rental_cost(self, days):
        check_days(days)
        cost = days * self.daily_rate
        if days >= 7:
            cost *= 0.8
        return cost


class Truck(Vehicle):
    def __init__(self, plate, daily_rate, load):
        super().__init__(plate, daily_rate)
        if load <= 0:
            raise InvalidValueError("load must be positive")
        self.load = load

    def rental_cost(self, days):
        check_days(days)
        return days * self.daily_rate + 50 * self.load


class RentalShop:
    def __init__(self):
        self.vehicles = {}   # plate -> vehicle
        self.total = 0

    def add(self, vehicle):
        if vehicle.plate in self.vehicles:
            raise ValueError("duplicate plate")
        self.vehicles[vehicle.plate] = vehicle

    def rent(self, plate, days):
        if plate not in self.vehicles:
            raise KeyError(plate)
        vehicle = self.vehicles[plate]
        if vehicle.rented:
            raise VehicleNotAvailableError(plate)
        cost = vehicle.rental_cost(days)   # may raise InvalidValueError
        vehicle.rented = True
        self.total += cost
        return cost

    def give_back(self, plate):
        if plate not in self.vehicles:
            raise KeyError(plate)
        vehicle = self.vehicles[plate]
        if not vehicle.rented:
            raise ValueError("vehicle is not rented")
        vehicle.rented = False

    def available(self):
        plates = []
        for plate, vehicle in self.vehicles.items():
            if not vehicle.rented:
                plates.append(plate)
        return sorted(plates)

    def revenue(self):
        return self.total
`,
    explanation: `### Ý tưởng
Lớp trừu tượng \`Vehicle\` giữ phần chung (biển số, giá thuê, trạng thái, \`__str__\`) và bắt mọi lớp con cài \`rental_cost\`. Mỗi lớp con chỉ thêm dữ liệu riêng và công thức giá của mình. \`RentalShop\` **không cần biết** đang làm việc với loại xe nào: nó chỉ gọi \`vehicle.rental_cost(days)\` và đa hình chọn đúng công thức.

### Từng bước
1. \`check_days(days)\` là hàm phụ dùng chung cho ba lớp: \`days < 1\` → \`InvalidValueError\`.
2. \`Car.__init__\`: \`super().__init__(plate, daily_rate)\` chạy trước (kiểm tra giá thuê và tạo \`plate\`, \`rented\`), sau đó kiểm tra \`seats < 2 or seats > 9\`. \`rental_cost\` cộng thêm \`20 * days\` nếu \`self.seats >= 7\`.
3. \`Motorbike\` không có dữ liệu riêng nên **không cần** \`__init__\`: Python dùng luôn \`Vehicle.__init__\`. \`rental_cost\` nhân \`0.8\` khi \`days >= 7\`.
4. \`Truck.__init__\` gọi \`super().__init__\` rồi kiểm tra \`load <= 0\`; \`rental_cost\` là \`days * daily_rate + 50 * load\` (phí tải trọng tính một lần).
5. \`RentalShop.__init__\` tạo dict \`self.vehicles\` (biển số → xe) và \`self.total = 0\`.
6. \`rent\` kiểm tra lần lượt: biển số lạ → \`KeyError\`; \`vehicle.rented\` → \`VehicleNotAvailableError\`; rồi \`cost = vehicle.rental_cost(days)\`. Nếu dòng này ném \`InvalidValueError\`, các dòng sau không chạy nên xe vẫn trống. Thành công thì đặt \`rented = True\`, cộng \`self.total\`, trả về \`cost\`.
7. \`give_back\` kiểm tra biển số và trạng thái rồi đặt \`rented = False\`; \`available\` lọc xe chưa thuê và trả về \`sorted(plates)\`; \`revenue\` trả về \`self.total\`.

### Lỗi hay gặp
- Quên \`super().__init__(plate, daily_rate)\` trong \`Car\`/\`Truck\`: giá thuê \`0\` không bị chặn và \`str(car)\` gây \`AttributeError\` vì thiếu \`self.plate\`.
- Đặt \`vehicle.rented = True\` **trước** khi gọi \`rental_cost\`: số ngày sai làm xe bị "kẹt" ở trạng thái đã thuê.
- Đặt tên thuộc tính trùng tên phương thức (ví dụ \`self.revenue = 0\` trong \`RentalShop\`): thuộc tính che mất phương thức, gọi \`shop.revenue()\` gây \`TypeError: 'int' object is not callable\`.
- Quên cài \`rental_cost\` ở một lớp con: lớp đó vẫn trừu tượng, tạo đối tượng gây \`TypeError\`.

### Độ phức tạp
- Thời gian: \`add\`, \`rent\`, \`give_back\` O(1) nhờ dict; \`available\` O(n log n) do sắp xếp.
- Bộ nhớ: O(n) với n xe trong cửa hàng.`,
    hint: 'Call super().__init__(plate, daily_rate) first in Car and Truck; Motorbike can reuse the inherited __init__. In rent(), compute the cost before marking the vehicle rented, and keep the running total in an attribute not named revenue.',
  },
  {
    id: 'ch8-file-system',
    chapter: 8,
    title: 'Files and folders',
    difficulty: 'hard',
    statement: `Model a tiny file system with an abstract class and recursion. The exceptions \`InvalidNameError\` and \`DuplicateNameError\` and the **abstract** base class \`Node\` are given — do not change them.

\`Node(name)\` raises \`InvalidNameError\` if \`name\` is empty or contains \`/\`, and stores \`self.name\`. Subclasses must implement its abstract methods \`size()\` and \`show(indent=0)\`.

**\`File(Node)\`**
- \`File(name, size)\` calls the parent constructor first, then raises \`ValueError\` if \`size < 0\`.
- \`size()\` returns the size.
- \`show(indent=0)\` prints one line: \`indent\` times two spaces, then \`<name> (<size>)\`, e.g. \`  notes.txt (120)\`.

**\`Folder(Node)\`**
- \`Folder(name)\` starts with no children.
- \`add(node)\` adds a \`File\` or \`Folder\` as a child and **returns that node** (handy for chaining, see the example). Raise \`DuplicateNameError\` if this folder already has a child with the same name.
- \`size()\` returns the total size of all files inside, at every depth (\`0\` for an empty folder).
- \`count_files()\` returns how many files it contains, at every depth (folders are not counted).
- \`show(indent=0)\` prints \`indent\` times two spaces, then \`<name>/\`; then it shows every child with \`indent + 1\`, children ordered by name.
- \`find(name)\` returns a **sorted list of paths** of all nodes *below* this folder (files and folders, at any depth) whose name equals \`name\`. A path joins names with \`/\` and starts with this folder's name, e.g. \`root/docs/a.txt\`. The folder itself is not checked.

**Example**

\`\`\`python
root = Folder("root")
docs = root.add(Folder("docs"))
docs.add(File("a.txt", 100))
root.add(File("b.txt", 20))
root.show()
# root/
#   b.txt (20)
#   docs/
#     a.txt (100)
print(root.size(), root.count_files())   # 120 2
print(root.find("a.txt"))                # ['root/docs/a.txt']
\`\`\`

**Constraints:** sizes are ints; the tree has at most 200 nodes and depth at most 20.`,
    starterCode: `from abc import ABC, abstractmethod


class InvalidNameError(Exception):
    pass  # only used for raising, nothing to change here


class DuplicateNameError(Exception):
    pass  # only used for raising, nothing to change here


class Node(ABC):
    def __init__(self, name):
        if name == "" or "/" in name:
            raise InvalidNameError(name)
        self.name = name

    @abstractmethod
    def size(self):
        pass

    @abstractmethod
    def show(self, indent=0):
        pass


class File(Node):
    # YOUR CODE HERE
    pass


class Folder(Node):
    # YOUR CODE HERE
    pass
`,
    sampleTests: [
      { code: 'root = Folder("root")\ndocs = root.add(Folder("docs"))\ndocs.add(File("a.txt", 100))\nroot.add(File("b.txt", 20))\nroot.show()\nprint(root.size(), root.count_files())\nprint(root.find("a.txt"))', expected: "root/\n  b.txt (20)\n  docs/\n    a.txt (100)\n120 2\n['root/docs/a.txt']" },
      { code: "root = Folder('root')\nroot.add(File('x', 1))\ntry:\n    root.add(Folder('x'))\nexcept Exception as e:\n    print(str(type(e)) + ' was raised')\nprint(root.size())", expected: "<class '__main__.DuplicateNameError'> was raised\n1" },
    ],
    hiddenTests: [
      { code: 'f = Folder("empty")\nprint(f.size(), f.count_files(), f.find("x"))\nf.show()', expected: '0 0 []\nempty/' },
      { code: "for make in [lambda: File('', 1), lambda: File('a/b', 1), lambda: Folder(''), lambda: Folder('x/')]:\n    try:\n        make()\n    except Exception as e:\n        print(type(e).__name__)", expected: 'InvalidNameError\nInvalidNameError\nInvalidNameError\nInvalidNameError' },
      { code: "try:\n    File('neg', -1)\nexcept Exception as e:\n    print(str(type(e)) + ' was raised')\nprint(File('zero', 0).size())", expected: "<class 'ValueError'> was raised\n0" },
      { code: "try:\n    Node('n')\nexcept Exception as e:\n    print(str(type(e)) + ' was raised')", expected: "<class 'TypeError'> was raised" },
      { code: 'f = File("song.mp3", 4000)\nf.show()\nf.show(2)', expected: 'song.mp3 (4000)\n    song.mp3 (4000)' },
      { code: 'root = Folder("r")\ncur = root\nfor i in range(4):\n    cur = cur.add(Folder("d" + str(i)))\n    cur.add(File("f.txt", i + 1))\nprint(root.size(), root.count_files())\nprint(root.find("f.txt"))\nprint(root.find("d2"))', expected: "10 4\n['r/d0/d1/d2/d3/f.txt', 'r/d0/d1/d2/f.txt', 'r/d0/d1/f.txt', 'r/d0/f.txt']\n['r/d0/d1/d2']" },
      { code: 'root = Folder("root")\na = root.add(Folder("a"))\nb = root.add(Folder("b"))\na.add(File("x", 1))\nb.add(File("x", 2))\nroot.add(File("x", 3))\nprint(root.find("x"))\nprint(a.find("x"))\nprint(root.find("root"))', expected: "['root/a/x', 'root/b/x', 'root/x']\n['a/x']\n[]" },
      { code: 'root = Folder("proj")\nsrc = root.add(Folder("src"))\nsrc.add(File("main.py", 30))\nsrc.add(File("app.py", 70))\nroot.add(File("README", 5))\nroot.add(Folder("build"))\nroot.show()\nprint(src.size(), root.size(), root.count_files())', expected: 'proj/\n  README (5)\n  build/\n  src/\n    app.py (70)\n    main.py (30)\n100 105 3' },
      { code: 'r = Folder("r")\nf = r.add(File("a", 5))\nprint(f.name, f.size())\nitems = [File("x", 1), Folder("y")]\nprint([n.size() for n in items], all(isinstance(n, Node) for n in items))', expected: 'a 5\n[1, 0] True' },
    ],
    solution: `from abc import ABC, abstractmethod


class InvalidNameError(Exception):
    pass  # only used for raising, nothing to change here


class DuplicateNameError(Exception):
    pass  # only used for raising, nothing to change here


class Node(ABC):
    def __init__(self, name):
        if name == "" or "/" in name:
            raise InvalidNameError(name)
        self.name = name

    @abstractmethod
    def size(self):
        pass

    @abstractmethod
    def show(self, indent=0):
        pass


class File(Node):
    def __init__(self, name, size):
        super().__init__(name)
        if size < 0:
            raise ValueError("size must be >= 0")
        self.file_size = size      # not self.size: that would hide size()

    def size(self):
        return self.file_size

    def show(self, indent=0):
        print("  " * indent + self.name + " (" + str(self.file_size) + ")")


class Folder(Node):
    def __init__(self, name):
        super().__init__(name)
        self.children = {}         # child name -> File or Folder

    def add(self, node):
        if node.name in self.children:
            raise DuplicateNameError(node.name)
        self.children[node.name] = node
        return node

    def size(self):
        total = 0
        for child in self.children.values():
            total += child.size()
        return total

    def count_files(self):
        count = 0
        for child in self.children.values():
            if isinstance(child, Folder):
                count += child.count_files()
            else:
                count += 1
        return count

    def show(self, indent=0):
        print("  " * indent + self.name + "/")
        for name in sorted(self.children):
            self.children[name].show(indent + 1)

    def find(self, name):
        result = []
        for child in self.children.values():
            if child.name == name:
                result.append(self.name + "/" + child.name)
            if isinstance(child, Folder):
                for path in child.find(name):
                    result.append(self.name + "/" + path)
        return sorted(result)
`,
    explanation: `### Ý tưởng
Cây thư mục là cấu trúc **đệ quy**: một \`Folder\` chứa các \`Node\`, mà mỗi \`Node\` lại có thể là \`Folder\`. Nhờ đa hình, \`Folder.size()\` chỉ cần gọi \`child.size()\` cho từng con mà không cần biết con là file hay thư mục: file trả về kích thước của nó (trường hợp cơ sở), thư mục tự đệ quy tiếp.

### Từng bước
1. \`File.__init__\`: \`super().__init__(name)\` kiểm tra tên, rồi \`size < 0\` → \`ValueError\`. Kích thước lưu trong \`self.file_size\` (**không** đặt tên \`self.size\`).
2. \`File.size\` trả về \`self.file_size\`; \`File.show\` in \`"  " * indent + name + " (" + size + ")"\` (nhân chuỗi để tạo thụt lề).
3. \`Folder.__init__\`: gọi \`super().__init__(name)\` rồi tạo \`self.children = {}\` (tên → node), giúp kiểm tra trùng tên trong O(1).
4. \`add\`: tên đã có → \`DuplicateNameError\`; ngược lại lưu vào dict và \`return node\` để có thể viết \`docs = root.add(Folder("docs"))\`.
5. \`size\` cộng \`child.size()\` của mọi con; \`count_files\` dùng \`isinstance(child, Folder)\` để đệ quy vào thư mục con, còn file thì cộng 1.
6. \`show\` in dòng của chính mình rồi duyệt \`sorted(self.children)\` và gọi \`show(indent + 1)\` cho từng con.
7. \`find\`: với mỗi con, nếu tên khớp thì thêm \`self.name + "/" + child.name\`; nếu con là thư mục thì gọi đệ quy \`child.find(name)\` (các đường dẫn bắt đầu từ tên con) và gắn thêm tiền tố \`self.name + "/"\`. Cuối cùng \`return sorted(result)\`.

\`\`\`python
def size(self):
    total = 0
    for child in self.children.values():
        total += child.size()   # File hay Folder đều có size()
    return total
\`\`\`

### Lỗi hay gặp
- Viết \`self.size = size\` trong \`File\`: thuộc tính của đối tượng **che** phương thức \`size()\`, gọi \`f.size()\` gây \`TypeError: 'int' object is not callable\`.
- Quên \`super().__init__(name)\`: tên sai (\`""\`, \`"a/b"\`) không bị chặn và node không có \`self.name\`.
- Dùng \`self.children = []\` ở mức lớp (ngoài \`__init__\`): mọi thư mục dùng chung một danh sách con.
- \`add\` không \`return node\`: \`docs = root.add(Folder("docs"))\` cho \`docs = None\`.

### Độ phức tạp
- Thời gian: \`size\`, \`count_files\` O(n) với n node trong cây con; \`show\` O(n log n) do sắp xếp con ở mỗi thư mục; \`find\` O(n · d + k log k) với d là độ sâu (ghép chuỗi đường dẫn) và k kết quả.
- Bộ nhớ: O(d) cho ngăn xếp đệ quy, cộng O(k) cho danh sách kết quả.`,
    hint: 'Store the file size in an attribute with another name (e.g. self.file_size) so it does not hide the size() method. Folder.size() just sums child.size(); find() calls child.find(name) on sub-folders and prefixes self.name + "/".',
  },
]
