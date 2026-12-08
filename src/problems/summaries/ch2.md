# Chương 2 · Control flow

## Toán tử so sánh và logic

```python
a, b = 5, 8
print(a < b, a >= b, a == b, a != b)   # True False False True
print(a < b and b < 10)                # True
print(not (a == b))                    # True
```

- So sánh trả về `bool`. `and` chỉ `True` khi cả hai `True`; `or` chỉ `False` khi cả hai `False`.
- Có thể viết so sánh dây chuyền: `0 <= x < 10`.

## Rẽ nhánh `if / elif / else`

```python
score = 7.5
if score >= 8.5:
    grade = "A"
elif score >= 7:
    grade = "B"
else:
    grade = "C"
print(grade)   # B
```

- Sau điều kiện phải có dấu `:`; khối lệnh **thụt lề** (4 dấu cách) để chỉ phạm vi.
- Chỉ nhánh đầu tiên đúng được chạy; `elif` và `else` là tuỳ chọn.

## Vòng lặp `for` và `range`

```python
for i in range(5):          # 0 1 2 3 4
    print(i, end=" ")
for i in range(2, 10, 3):   # 2 5 8
    print(i, end=" ")
for ch in "abc":
    print(ch)
```

- `range(stop)`, `range(start, stop)`, `range(start, stop, step)`: **không** bao gồm `stop`.

## Vòng lặp `while`

```python
n = 10
total = 0
while n > 0:
    total += n
    n -= 1
print(total)   # 55
```

## `break`, `continue`, `else` của vòng lặp

```python
for n in range(2, 20):
    if n % 7 == 0:
        print("found", n)
        break          # thoát hẳn vòng lặp
    if n % 2 == 0:
        continue       # bỏ qua phần còn lại của lần lặp này
else:
    print("không có")  # chỉ chạy nếu vòng lặp KHÔNG bị break
```

## Mẫu hay gặp

```python
# đếm, tích luỹ, tìm lớn nhất
count = 0
best = None
for x in [3, 9, 4]:
    if x % 2 == 1:
        count += 1
    if best is None or x > best:
        best = x

# lồng vòng lặp: in tam giác
for i in range(1, 4):
    print("*" * i)
```

## Bẫy hay gặp

- **Dùng `=` thay vì `==`** trong điều kiện: `if x = 5:` là `SyntaxError`.
- **Thụt lề sai hoặc trộn Tab với dấu cách** gây `IndentationError`; lệnh nằm ngoài/ trong khối `if` sai chỗ làm kết quả khác hẳn.
- **Quên dấu `:`** sau `if`, `elif`, `else`, `for`, `while`.
- **`range(n)` dừng ở `n - 1`**: muốn gồm cả `n` phải viết `range(1, n + 1)`.
- **Vòng `while` vô hạn** vì quên cập nhật biến điều kiện.
- **`input()` luôn trả về chuỗi**: phải `int(input())` / `float(input())` trước khi so sánh số.
- **Chia nguyên và chia thật**: `7 / 2 = 3.5`, `7 // 2 = 3`, `-7 // 2 = -4` (làm tròn xuống, không phải về 0).
- **`and`/`or` đánh giá tắt**: `x != 0 and 10 / x > 1` an toàn, đảo vế thì có thể lỗi `ZeroDivisionError`.
- **`else` của `for`** chạy khi vòng lặp kết thúc bình thường, không phải khi `break`.
- **Gán lại biến vòng lặp trong thân `for`** không ảnh hưởng đến lần lặp kế tiếp của `range`.
