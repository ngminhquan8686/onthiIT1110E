# Chương 4 · Strings

## Chuỗi, chỉ số và độ dài

```python
s = "banana"
print(len(s))      # 6
print(s[0], s[5])  # b a
print(s[-1])       # a   (chỉ số âm đếm từ cuối)
```

- Chuỗi là dãy ký tự, chỉ số bắt đầu từ `0`. Truy cập ngoài phạm vi gây `IndexError`.
- Chuỗi **bất biến**: `s[0] = "B"` gây `TypeError`; muốn đổi phải tạo chuỗi mới.

## Cắt chuỗi (slicing)

```python
s = "Hello, world"
print(s[0:5])     # Hello
print(s[:5])      # Hello
print(s[7:])      # world
print(s[::2])     # Hlo ol
print(s[::-1])    # dlrow ,olleH
```

- `s[a:b]` lấy từ chỉ số `a` đến `b - 1`; `s[a:b:k]` có bước nhảy `k`.
- Cắt vượt phạm vi **không** gây lỗi, chỉ trả về phần có sẵn.

## Duyệt chuỗi, nối chuỗi, toán tử `in`

```python
for ch in "abc":
    print(ch)
for i in range(len(s)):
    print(i, s[i])

print("ab" + "cd")        # abcd
print("-" * 5)            # -----
print("an" in "banana")   # True
```

## So sánh chuỗi

- So sánh theo thứ tự từ điển, theo mã ký tự: `"apple" < "banana"` là `True`.
- **Chữ hoa đứng trước chữ thường**: `"Z" < "a"` là `True`.

## Các phương thức thường dùng

```python
s = "  Hello World  "
print(s.strip())              # "Hello World"
print(s.lower(), s.upper())
print("a,b,c".split(","))     # ['a', 'b', 'c']
print("-".join(["a", "b"]))   # a-b
print("banana".find("na"))    # 2   (-1 nếu không có)
print("banana".count("a"))    # 3
print("banana".replace("a", "o"))   # bonono
print("abc".startswith("ab"), "abc".endswith("c"))
print("abc123".isdigit(), "abc".isalpha())
print("Hello".capitalize(), "hello world".title())
```

## Định dạng chuỗi

```python
name, score = "An", 8.5
print(f"{name} đạt {score:.1f} điểm")   # An đạt 8.5 điểm
print("{} - {}".format(1, 2))
print(f"{7:03d}")                       # 007
```

## Bẫy hay gặp

- **Chuỗi bất biến**: các phương thức như `upper()`, `replace()`, `strip()` **trả về chuỗi mới**; phải gán lại `s = s.upper()`.
- **Trộn chuỗi và số**: `"a" + 1` gây `TypeError`, cần `str(1)`; ngược lại `input()` trả về chuỗi nên cần `int(...)`.
- **`find` trả về `-1`** khi không thấy, còn `index` thì ném `ValueError`. `-1` cũng là chỉ số hợp lệ, dễ bị nhầm khi dùng làm chỉ số.
- **`s[len(s)]`** vượt phạm vi: chỉ số cuối cùng là `len(s) - 1`.
- **`split()` không đối số** tách theo mọi khoảng trắng và bỏ phần rỗng; `split(" ")` giữ lại chuỗi rỗng khi có nhiều dấu cách liên tiếp.
- **`strip()`** chỉ bỏ ở hai đầu, không bỏ khoảng trắng ở giữa.
- **`in` với chuỗi** kiểm tra chuỗi con, còn `==` kiểm tra bằng nhau hoàn toàn; `"" in s` luôn `True`.
- **Phân biệt hoa thường**: so sánh không phân biệt thì chuyển `lower()` cả hai vế.
- **`*` với chuỗi** cần số nguyên: `"ab" * 2.0` gây `TypeError`.
