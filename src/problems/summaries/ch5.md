# Chương 5 · Lists, Sets, Dictionaries, Tuples

## List

```python
a = [3, 1, 2]
a.append(5)          # [3, 1, 2, 5]
a.insert(0, 9)       # [9, 3, 1, 2, 5]
a.extend([7, 8])
a.remove(1)          # xoá phần tử đầu tiên có giá trị 1
x = a.pop()          # bỏ và trả về phần tử cuối (a.pop(i): theo chỉ số)
a.sort()             # sắp xếp tại chỗ, trả về None
a.reverse()
print(len(a), min(a), max(a), sum(a))
print(a[1:3], a[::-1])
```

- List **thay đổi được** (mutable), phần tử có thể thuộc nhiều kiểu, kể cả list lồng nhau.
- `a.sort()` sắp xếp **tại chỗ** và trả về `None`; `sorted(a)` trả về list **mới**, không đổi `a`. Cả hai nhận `key=` và `reverse=`.
- `a.index(v)`, `a.count(v)` tìm và đếm.

### Chuyển qua lại giữa chuỗi và list

```python
words = "to be or not".split()      # ['to', 'be', 'or', 'not']
print(" ".join(words))              # to be or not
print(list("abc"))                  # ['a', 'b', 'c']
```

## List comprehension

```python
squares = [x * x for x in range(5)]            # [0, 1, 4, 9, 16]
evens = [x for x in range(10) if x % 2 == 0]
both = [y for y in range(100) if y % 2 == 0 if y % 5 == 0]   # nhiều điều kiện if
labels = ["Even" if i % 2 == 0 else "Odd" for i in range(4)]  # if/else đứng TRƯỚC for
print(sorted(["bb", "a", "ccc"], key=len, reverse=True))
```

Vòng lặp lồng nhau: vòng ngoài viết trước, vòng trong viết sau.

```python
pairs = [(i, j) for i in range(2) for j in range(2)]   # [(0,0),(0,1),(1,0),(1,1)]
matrix = [[1, 2, 3, 4], [4, 5, 6, 8]]
transposed = [[row[i] for row in matrix] for i in range(len(matrix[0]))]
flat = [x for row in matrix for x in row]
```

## map, filter, reduce

```python
from functools import reduce      # Python 3: reduce phải import

nums = [0, 4, 7, 2]
print(list(map(lambda x: x % 5, nums)))          # [0, 4, 2, 2]
print(list(filter(lambda x: x % 2 == 0, nums)))  # [0, 4, 2]
print(reduce(lambda x, y: x + y, nums))          # 13
print(reduce(lambda a, b: a + b, [[1, 2], [3]], []))   # [1, 2, 3]  (có giá trị khởi tạo)
avg = reduce(lambda x, y: x + y, nums) / len(nums)
```

- `map(f, iterable)` áp dụng `f` cho từng phần tử; `filter(f, iterable)` giữ phần tử mà `f` trả về `True`. Cả hai trả về **iterator**, bọc `list(...)` để xem.
- `reduce(f, iterable[, init])` gộp dần dãy thành một giá trị; `f` nhận **hai** tham số.
- `map` có thể nhận nhiều iterable: `list(map(lambda a, b: a + b, [1, 2], [3, 4]))` là `[4, 6]`.
- Mọi `map`/`filter` đều viết lại được bằng comprehension.

## Set (tập hợp)

```python
s = {1, 2, 3}
s.add(4); s.discard(10)
print(2 in s)                  # True
a, b = {1, 2, 3}, {3, 4}
print(a | b, a & b, a - b, a ^ b)   # hợp, giao, hiệu, hiệu đối xứng
print(list(set([1, 1, 2])))    # loại trùng
empty = set()                  # KHÔNG phải {}
```

- Set không có thứ tự, không có phần tử trùng, không truy cập bằng chỉ số.
- Set comprehension: `{x for x in "abracadabra" if x not in "abc"}` là `{'r', 'd'}`.

## Dictionary

```python
d = {"an": 8, "binh": 7}
d["chi"] = 9
print(d["an"], d.get("zzz", 0))
for k, v in d.items():
    print(k, v)
print(list(d.keys()), list(d.values()))
del d["an"]
print("binh" in d)             # kiểm tra theo KHOÁ

count = {}
for ch in "banana":
    count[ch] = count.get(ch, 0) + 1   # {'b':1,'a':3,'n':2}
```

- Khoá phải **hashable** (số, chuỗi, tuple); giá trị là gì cũng được.
- Từ Python 3.7, dict giữ thứ tự chèn.

```python
# dict comprehension
squares = {x: x * x for x in range(6)}                  # {0: 0, 1: 1, 2: 4, ...}
odd_sq = {x: x * x for x in range(11) if x % 2 == 1}

# sắp xếp dict theo GIÁ TRỊ
from operator import itemgetter
d = {"an": 8, "binh": 7, "chi": 9}
by_lambda = sorted(d.items(), key=lambda kv: kv[1])     # [('binh', 7), ('an', 8), ('chi', 9)]
by_getter = sorted(d.items(), key=itemgetter(1), reverse=True)
sorted_dict = dict(by_lambda)                           # dựng lại dict nếu cần
```

- `sorted(d)` chỉ sắp xếp theo **khoá**; muốn theo giá trị phải sắp `d.items()` rồi chọn `key`.

## Tuple

```python
t = (1, 2, 3)
single = (5,)             # một phần tử cần dấu phẩy
a, b = 1, 2
a, b = b, a               # hoán đổi
x, *rest = [1, 2, 3]      # x=1, rest=[2, 3]
```

- Tuple **bất biến**, dùng được làm khoá dict, thích hợp cho giá trị trả về nhiều thành phần.

| | list | tuple |
|---|---|---|
| Cú pháp | `[1, 2]` | `(1, 2)` |
| Sửa phần tử | được | không (`TypeError`) |
| Làm khoá dict / phần tử set | không | được (nếu mọi phần tử hashable) |
| Dùng điển hình | tập dữ liệu thay đổi | bản ghi cố định, trả về nhiều giá trị |

```python
def min_max(a):
    return min(a), max(a)      # trả về tuple
lo, hi = min_max([3, 1, 2])
grid = {(0, 0): "start", (2, 3): "end"}   # tuple làm khoá
```

## Memoization

```python
memo = {}
def fib(n):
    if n < 2:
        return n
    if n not in memo:
        memo[n] = fib(n - 1) + fib(n - 2)
    return memo[n]
```

## Bẫy hay gặp

- **Gán không sao chép**: `b = a` cho hai tên cùng một list. Dùng `b = a.copy()` hoặc `a[:]`; list lồng nhau cần `copy.deepcopy`.
- **`[[0] * 3] * 3`** tạo 3 hàng là **cùng một list**; đúng là `[[0] * 3 for _ in range(3)]`.
- **`a = a.sort()`** gán `None`; `sort`, `append`, `reverse` đều trả về `None`.
- **Sửa list khi đang duyệt** nó (xoá phần tử trong `for x in a`) làm bỏ sót phần tử; hãy duyệt bản sao hoặc dùng comprehension.
- **`{}` là dict rỗng**, tập rỗng là `set()`.
- **`d["x"]` với khoá không tồn tại** gây `KeyError`; dùng `d.get("x")` hoặc kiểm tra `in`.
- **`x in d`** kiểm tra khoá, không phải giá trị.
- **`remove` khi không có** gây `ValueError`; `discard` của set thì không.
- **`(5)` không phải tuple**, `(5,)` mới là tuple. Tuple không gán được phần tử `t[0] = 1`.
- **`range(4)` ở Python 3 không phải list**: cần `list(range(4))` nếu muốn in ra list.
- **`pop()` trên list rỗng** gây `IndexError`.
- **`map`/`filter` trả về iterator** (Python 3): `print(map(...))` không hiện list; quên `from functools import reduce` thì `NameError`.
- **`sorted(d)` trên dict** chỉ cho danh sách khoá đã sắp xếp, không phải sắp theo giá trị.
- **Trong comprehension**, `if` lọc đứng **sau** `for`, còn `x if c else y` đứng **trước** `for`; nhầm vị trí gây `SyntaxError`.
- **`{x for x in ...}` là set, `{k: v for ...}` là dict**: có dấu `:` mới là dict.
