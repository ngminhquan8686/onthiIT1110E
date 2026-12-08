# Chương 8 · OOP & Exceptions

## Lớp và đối tượng

```python
class Point:
    count = 0                      # thuộc tính của lớp, dùng chung

    def __init__(self, x=0, y=0):  # hàm khởi tạo
        self.x = x                 # thuộc tính của đối tượng
        self.y = y
        Point.count += 1

    def dist(self):                # phương thức: tham số đầu là self
        return (self.x ** 2 + self.y ** 2) ** 0.5

    def __str__(self):             # print(p) dùng hàm này
        return f"({self.x}, {self.y})"

p = Point(3, 4)
print(p.dist())    # 5.0
print(p)           # (3, 4)
```

- Mọi thứ trong Python đều là đối tượng; lớp là bản thiết kế, đối tượng là một thể hiện (instance).
- `self` là chính đối tượng đang gọi; khi gọi `p.dist()` Python tự truyền `p` vào `self`.
- Một số phương thức đặc biệt: `__str__`, `__repr__`, `__eq__`, `__lt__`, `__add__`, `__len__`.

## Getter / Setter và đóng gói

Cách trong slide: viết phương thức `get_...` / `set_...` và gọi qua đối tượng, không truy cập thẳng thuộc tính.

```python
class Animal:
    def __init__(self, age):
        self.age = age
        self.name = None

    def get_age(self):
        return self.age

    def get_name(self):
        return self.name

    def set_age(self, newage):
        self.age = newage

    def set_name(self, newname=""):
        self.name = newname

a = Animal(3)
a.set_name("fluffy")
print(a.get_name(), a.get_age())   # fluffy 3
```

- Nên dùng `a.get_age()` thay vì `a.age`: giao diện (phương thức) ổn định, cài đặt bên trong có thể đổi mà không phá code ngoài.

Cách khác (tuỳ chọn): `@property` cho phép truy cập như thuộc tính nhưng vẫn kiểm tra dữ liệu.

```python
class Account:
    def __init__(self, balance):
        self._balance = balance        # _ : quy ước "nội bộ"

    @property
    def balance(self):
        return self._balance

    @balance.setter
    def balance(self, v):
        if v < 0:
            raise ValueError("balance must be >= 0")
        self._balance = v
```

- Tên bắt đầu bằng `_` là quy ước nội bộ; `__x` bị đổi tên (name mangling) để khó truy cập từ ngoài.

## Nạp chồng toán tử

```python
class Fraction:
    def __init__(self, num, den):
        self.num, self.den = num, den

    def __add__(self, other):          # dùng cho a + b
        return Fraction(self.num * other.den + other.num * self.den,
                        self.den * other.den)

    def __eq__(self, other):           # dùng cho a == b
        return self.num * other.den == other.num * self.den

    def __str__(self):
        return f"{self.num}/{self.den}"

print(Fraction(1, 2) + Fraction(1, 3))        # 5/6
print(Fraction(1, 2) == Fraction(2, 4))       # True
```

- `a + b` thực chất gọi `a.__add__(b)`; `a == b` gọi `a.__eq__(b)`. Không định nghĩa `__eq__` thì `==` so sánh danh tính (cùng một đối tượng).

## Kế thừa và đa hình

```python
class Animal:
    def __init__(self, name):
        self.name = name
    def speak(self):
        return "..."

class Dog(Animal):
    def __init__(self, name, breed):
        super().__init__(name)         # gọi hàm khởi tạo lớp cha
        self.breed = breed
    def speak(self):                   # ghi đè (override)
        return "Woof"

for a in [Animal("x"), Dog("Rex", "lab")]:
    print(a.speak())                   # ... rồi Woof
print(isinstance(Dog("a", "b"), Animal))   # True
```

## Lớp trừu tượng

```python
from abc import ABC, abstractmethod

class Shape(ABC):
    @abstractmethod
    def area(self): ...

class Square(Shape):
    def __init__(self, a):
        self.a = a
    def area(self):
        return self.a ** 2

# Shape() -> TypeError (không tạo được đối tượng của lớp trừu tượng)
```

- Lớp con phải cài đặt **tất cả** phương thức trừu tượng thì mới tạo được đối tượng.

## Ngoại lệ (Exceptions)

```python
def safe_div(a, b):
    try:
        r = a / b
    except ZeroDivisionError:
        print("chia cho 0")
        return None
    except (TypeError, ValueError) as e:
        print("lỗi:", e)
        return None
    else:
        return r               # chạy khi KHÔNG có lỗi
    finally:
        print("luôn chạy")     # luôn chạy, kể cả khi return
```

```python
def set_age(age):
    if age < 0:
        raise ValueError("age must be >= 0")   # chủ động ném lỗi

class InsufficientFunds(Exception):            # ngoại lệ tự định nghĩa
    def __init__(self, need):
        super().__init__(f"need {need} more")
        self.need = need

try:
    raise InsufficientFunds(50)
except InsufficientFunds as e:
    print(e, e.need)
```

- Các ngoại lệ hay gặp: `ValueError`, `TypeError`, `IndexError`, `KeyError`, `ZeroDivisionError`, `FileNotFoundError`, `AttributeError`.
- Các khối `except` được xét **từ trên xuống**, khối đầu tiên khớp sẽ chạy; đặt lớp con trước lớp cha (`Exception` để cuối).
- `raise` trơn trong `except` ném lại lỗi đang xử lý.

## Bẫy hay gặp

- **Quên `self`** ở tham số đầu của phương thức hoặc quên `self.` khi dùng thuộc tính: `x = 1` trong `__init__` chỉ là biến cục bộ.
- **Thuộc tính lớp bị dùng chung**: `class A: items = []` dùng chung cho mọi đối tượng; khởi tạo list trong `__init__` bằng `self.items = []`.
- **`__init__` không có `return` giá trị**, và tên đúng là `__init__` (hai dấu gạch dưới mỗi bên).
- **Lớp con ghi đè `__init__` mà quên `super().__init__(...)`** thì thuộc tính của lớp cha không được tạo.
- **`print(obj)` hiện `<... object at 0x...>`** khi chưa định nghĩa `__str__`; `__str__` phải **return** chuỗi, không phải print.
- **Truy cập thẳng `a.age`** thay vì `a.get_age()` làm hỏng tính đóng gói; `set_...` không `return` gì (kết quả `None`).
- **`==` giữa hai đối tượng** mặc định so sánh danh tính; cần định nghĩa `__eq__` để so sánh nội dung.
- **`except:` trống hoặc `except Exception:`** nuốt mọi lỗi và che bug; bắt đúng loại lỗi cần xử lý.
- **Thứ tự `except`**: nếu `except Exception` đứng trước `except ValueError` thì nhánh sau không bao giờ chạy.
- **`finally` luôn chạy**, kể cả khi `try` đã `return`; `return` trong `finally` còn ghi đè kết quả.
- **`raise ValueError` / `raise ValueError("msg")`** đều hợp lệ, nhưng lỗi tự định nghĩa phải kế thừa `Exception`.
- **Gọi phương thức lớp trừu tượng chưa cài đặt hoặc tạo đối tượng từ lớp `ABC`** gây `TypeError`.
