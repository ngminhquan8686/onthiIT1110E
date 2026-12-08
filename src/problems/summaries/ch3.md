# Chương 3 · Functions

## Định nghĩa và gọi hàm

```python
def area(w, h=1):
    """Trả về diện tích hình chữ nhật."""
    return w * h

print(area(3, 4))    # 12
print(area(5))       # 5  (h lấy giá trị mặc định)
print(area(h=2, w=6))  # 12 (đối số theo tên)
```

- Hàm gồm: tên, tham số (0 hay nhiều), docstring (tuỳ chọn), thân hàm, giá trị trả về.
- Hàm không có `return` (hoặc `return` trơn) trả về `None`.
- Có thể trả về nhiều giá trị: `return a, b` (thực chất là một tuple).

## `return` khác `print`

```python
def f(x):
    print(x * 2)     # chỉ in ra màn hình

def g(x):
    return x * 2     # đưa giá trị cho nơi gọi

a = f(3)    # in 6, a là None
b = g(3)    # b là 6
```

- Bài chấm tự động thường yêu cầu **return**, không phải print.
- Câu lệnh sau `return` trong cùng hàm không bao giờ chạy.

## Phạm vi biến (scope)

```python
x = 10
def show():
    x = 99            # biến cục bộ, che biến toàn cục
    print(x)
show(); print(x)      # 99 rồi 10

def inc():
    global x          # muốn sửa biến toàn cục
    x += 1
```

- Quy tắc tìm tên: Local, rồi Enclosing, rồi Global, rồi Built-in.
- Tham số và biến gán trong hàm là cục bộ, mất sau khi hàm kết thúc.

## Tham số mặc định, `*args`, `**kwargs`

```python
def total(*nums):          # nums là tuple
    return sum(nums)

def info(**kw):            # kw là dict
    return kw

print(total(1, 2, 3))      # 6
print(info(a=1, b=2))      # {'a': 1, 'b': 2}
```

- Tham số có giá trị mặc định phải đứng **sau** tham số không có mặc định.

## Hàm lambda

```python
sq = lambda x: x * x
print(sq(5))                                   # 25
pairs = [(1, "b"), (2, "a")]
print(sorted(pairs, key=lambda p: p[1]))       # [(2, 'a'), (1, 'b')]
```

- `lambda` chỉ chứa **một biểu thức**, giá trị của nó chính là kết quả trả về.

## Đệ quy

```python
def fact(n):
    if n <= 1:          # trường hợp cơ sở
        return 1
    return n * fact(n - 1)

def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)
```

- Luôn cần **trường hợp cơ sở** và mỗi lời gọi phải tiến gần hơn về nó.
- Giới hạn độ sâu mặc định khoảng 1000: đệ quy quá sâu gây `RecursionError`.

## Bẫy hay gặp

- **In thay vì trả về**: test gọi `print(f(x))` sẽ thấy thêm dòng `None` hoặc sai kết quả.
- **Quên gọi hàm**: `f` là đối tượng hàm, `f()` mới là lời gọi.
- **Giá trị mặc định là đối tượng thay đổi được**: `def add(x, acc=[])` dùng chung một list qua mọi lời gọi. Hãy dùng `acc=None` rồi `if acc is None: acc = []`.
- **Gán trong hàm tạo biến cục bộ mới**: dùng biến toàn cục trước khi gán trong cùng hàm gây `UnboundLocalError`.
- **List/dict truyền vào hàm bị sửa tại chỗ** (tham chiếu), còn `int`/`str`/`tuple` thì không.
- **Đệ quy thiếu trường hợp cơ sở** hoặc `fib` ngây thơ chạy rất chậm với `n` lớn.
- **Đặt tên biến trùng hàm built-in** (`sum`, `max`, `list`, `str`) rồi sau đó gọi hàm built-in cùng tên sẽ lỗi.
- **Thứ tự đối số**: đối số vị trí phải đứng trước đối số theo tên.
- **`return a, b`** trả về tuple, nhớ gán `x, y = f()` hoặc lấy theo chỉ số.
