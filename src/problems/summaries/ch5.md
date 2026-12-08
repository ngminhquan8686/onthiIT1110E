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
- `sorted(a)` trả về list mới, không đổi `a`; `a.index(v)`, `a.count(v)` tìm và đếm.

## List comprehension, map/filter

```python
squares = [x * x for x in range(5)]            # [0, 1, 4, 9, 16]
evens = [x for x in range(10) if x % 2 == 0]
pairs = [(i, j) for i in range(2) for j in range(2)]
print(sorted(["bb", "a", "ccc"], key=len, reverse=True))
```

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

## Tuple

```python
t = (1, 2, 3)
single = (5,)             # một phần tử cần dấu phẩy
a, b = 1, 2
a, b = b, a               # hoán đổi
x, *rest = [1, 2, 3]      # x=1, rest=[2, 3]
```

- Tuple **bất biến**, dùng được làm khoá dict, thích hợp cho giá trị trả về nhiều thành phần.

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
