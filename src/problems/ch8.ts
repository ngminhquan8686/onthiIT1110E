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
    hint: 'Lưu self.c = list(components) để có bản sao. Cài __add__, __sub__, __mul__, __rmul__, __neg__, __eq__, __len__, __getitem__; viết một hàm kiểm tra độ dài dùng chung để raise DimensionError.',
  },
]
