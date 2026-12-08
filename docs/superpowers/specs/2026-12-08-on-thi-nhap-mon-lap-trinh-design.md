# Thiết kế: Web ôn thi cuối kì IT1110E – Nhập môn lập trình (Python)

Ngày: 2026-12-08 · Người dùng: 1 (chủ dự án) · Không deploy, chạy local.

## 1. Mục đích và lý do

Bạn cần một nơi luyện thi cuối kì môn IT1110E (SoICT, Python), với hình thức lập trình trên máy giống trang Practice của trường (bài dạng notebook có `# YOUR CODE HERE`). Trang của trường xấu và không có chế độ luyện tập kiểu LeetCode, nên web này có hai việc:

1. **Ôn theo chuyên đề:** làm bài theo từng chương của slide, có khung code, nút **Run** chạy test mẫu và nút **Submit** chạy thêm test ẩn.
2. **Thi thử:** đề **90 phút** mô phỏng bài thi cuối kì, có đồng hồ, nộp bài, chấm điểm theo test ẩn.

Thành công nghĩa là: bạn mở web, chọn chương, làm bài, biết ngay đúng/sai ở test nào; thi thử 90 phút ra điểm và xem lại được bài.

## 2. Mục tiêu / Không làm / Điều cấm kỵ

**Mục tiêu**
- Ngân hàng đề bám đúng 6 chương trong `Slides bài giảng/`: Control flow, Functions (gồm đệ quy, lambda/map/filter/reduce, scope), Strings, Lists/Sets/Dicts/Tuples, Modules & Files, OOP (class, getter/setter, kế thừa, abstract class) + Exceptions (theo Prac 5).
- Chạy Python thật trong trình duyệt, chấm tự động.
- Giao diện đẹp, rõ ràng hơn hẳn web trường (dùng skill ui-ux-pro-max, impeccable, design).
- Lưu tiến độ, code nháp, lịch sử thi.

**Không làm**
- Không deploy, không đăng nhập, không backend, không nhiều người dùng.
- Không chấm theo AI / chấm tay; chỉ chấm theo test.
- Không làm phần lý thuyết dài; chỉ có tóm tắt ngắn mỗi chương.

**Cấm kỵ (coi là thất bại dù chạy được)**
- Code vòng lặp vô hạn làm treo tab.
- Test ẩn lộ ra trước khi nộp (lộ đáp án là mất ý nghĩa ôn thi).
- Mất code đang làm khi tải lại trang / lỡ tay đóng tab giữa giờ thi.
- Đề sai (đáp án mẫu không qua test của chính nó).

## 3. Ràng buộc

- Windows 11, Node 24 có sẵn. Mở web bằng `npm run dev` (hoặc `npm run build` + `npm run preview`).
- Lần đầu cần Internet để tải Pyodide từ CDN; sau đó trình duyệt cache. Python trong Pyodide là 3.12/3.13 — đủ cho kiến thức nhập môn.
- Đề viết bằng **tiếng Anh** như đề của trường; giao diện (nút, nhãn, thông báo) bằng **tiếng Việt**. *(quyết định của mình — đổi được)*

## 4. Các hướng đã cân nhắc

| Hướng | Ưu | Nhược | Kết quả |
|---|---|---|---|
| **A. Pyodide trong trình duyệt** (Web Worker) | Không backend, một lệnh là chạy, cách ly code trong worker, ngắt được vòng lặp vô hạn | Lần đầu cần mạng, Python 3.12/3.13 | **Bạn chọn** |
| B. Server FastAPI chạy Python 3.15 trên máy | Môi trường thật, offline hoàn toàn | Phải chạy 2 tiến trình, tự lo timeout/sandbox | Loại |
| C. Lai A + B | Linh hoạt | Gấp đôi công sức cho 1 người dùng | Loại |

## 5. Thiết kế

### 5.1 Công nghệ *(quyết định của mình)*
- Vite + React + TypeScript, React Router.
- Trình soạn code: CodeMirror 6 (`@uiw/react-codemirror` + `@codemirror/lang-python`), có Tab thụt lề 4 dấu cách, tô màu, số dòng.
- Pyodide nạp từ CDN jsDelivr trong một **Web Worker**.
- Lưu trữ: `localStorage` (code nháp theo bài, trạng thái đã giải, lịch sử thi, phiên thi đang làm).
- Kiểm thử: Vitest cho logic chấm/so khớp; một script Node kiểm tra **mọi đáp án mẫu pass mọi test** của bài (chạy bằng Pyodide trong Node).

### 5.2 Mô hình bài tập
Mỗi bài là một object TypeScript trong `src/problems/<chapter>.ts`:

```ts
{
  id: "ch5-word-frequency",
  chapter: 5,                 // 2,3,4,5,67,8
  title: "Word Frequency Counter",
  difficulty: "easy" | "medium" | "hard",
  statement: "...markdown (EN)...",
  starterCode: "def word_freq(text):\n    # YOUR CODE HERE\n    pass\n",
  files?: { "data.txt": "..." },   // nạp vào FS ảo trước khi chạy (chương 6-7)
  sampleTests: Test[],             // hiện ra, chạy khi Run
  hiddenTests: Test[],             // chỉ chạy khi Submit, không hiển thị input/expected
  solution: string,                // dùng để kiểm định đề; hiện sau khi Submit pass hoặc khi bấm "Xem lời giải" (ngoài chế độ thi)
  hint?: string
}
Test = { name?: string; code: string; stdin?: string; expected: string }
```

**Cách chấm thống nhất:** mỗi test = code người dùng + `test.code` (đoạn gọi hàm/khởi tạo class rồi `print`), chạy trong namespace mới, `stdin` giả lập `input()`, so stdout với `expected` (bỏ khoảng trắng cuối mỗi dòng và dòng trống cuối). Cách này bao được cả bài hàm, bài nhập/xuất, bài class và bài exception kiểu `print(str(type(e)) + ' was raised')` như Prac 5.

Giới hạn mỗi lần chạy: **5 giây**; quá giờ thì `terminate()` worker, báo "Time Limit Exceeded", khởi động lại worker.

Kết quả mỗi test: Passed / Wrong Answer (hiện expected vs got với test mẫu; test ẩn chỉ hiện "Hidden test #k failed") / Runtime Error (traceback) / TLE.

### 5.3 Ngân hàng đề *(quyết định của mình)*
- Khoảng **10–12 bài mỗi chương, tổng ~65 bài**, phân dễ/trung bình/khó, bám các ví dụ và "Exercise" trong slide (Fibonacci/memo, prime factorization, word frequency, palindrome/anagram, student name sorter, list statistics, LIS, file counting lines/words, JSON, Coordinate/Animal/Rabbit, abstract class, Figure/Rectangle/Circle/Triangle + exceptions…) và các dạng bài nhập môn phổ biến trên mạng (viết lại, không chép nguyên văn).
- Mỗi bài: 2–3 test mẫu, 5–10 test ẩn (gồm biên: rỗng, âm, 0, lớn).
- Mỗi chương có trang **Tóm tắt kiến thức** ngắn (cú pháp + bẫy hay gặp), rút từ slide.

### 5.4 Thi thử 90 phút *(quyết định của mình)*
- Đề gồm **5 câu**, mỗi câu lấy ngẫu nhiên từ ngân hàng, cân theo chương: (1) Control flow/Functions, (2) Strings, (3) Lists/Dicts/Tuples, (4) Files/Modules, (5) OOP + Exceptions. Độ khó tăng dần. Mỗi câu **2 điểm**, tổng 10.
- Điểm một câu = 2 × (số test **ẩn + mẫu** pass / tổng test).
- Trong giờ thi: có Run (chỉ test mẫu), không có Submit từng câu, không xem lời giải/gợi ý. Đồng hồ đếm ngược luôn hiển thị; còn 10 phút đổi màu cảnh báo; hết giờ tự nộp.
- Phiên thi lưu liên tục vào localStorage (thời điểm bắt đầu + code từng câu) → tải lại trang vẫn tiếp tục, đồng hồ tính theo thời điểm bắt đầu.
- Sau khi nộp: bảng điểm từng câu, test nào trượt, xem lời giải; lưu vào **Lịch sử thi**.
- Ưu tiên bài chưa từng gặp trong các đề trước khi chọn ngẫu nhiên.

### 5.5 Trang và bố cục
- **Trang chủ / Dashboard:** tiến độ theo chương (đã giải / tổng), nút "Thi thử 90 phút", bài làm dở gần nhất, điểm các lần thi gần đây.
- **Chuyên đề:** danh sách chương → danh sách bài (lọc độ khó, trạng thái), link Tóm tắt kiến thức.
- **Làm bài (kiểu LeetCode):** chia đôi màn hình kéo được — trái: đề (markdown), tab Lời giải/Gợi ý; phải: editor + bảng kết quả test bên dưới; nút Run / Submit / Reset code. Phím tắt `Ctrl+Enter` = Run, `Ctrl+Shift+Enter` = Submit.
- **Phòng thi:** thanh trên có đồng hồ + danh sách 5 câu (trạng thái), cùng bố cục làm bài; nút Nộp bài có xác nhận.
- **Kết quả thi / Lịch sử.**
- Có chế độ sáng/tối. Thiết kế thị giác giao cho các skill design (ui-ux-pro-max để chọn style/palette/font, impeccable để dựng và rà soát); hướng: gọn, tập trung, dễ đọc code lâu.

## 6. Để lại cho người xây dựng
- Chi tiết palette/typography/animation (theo skill design).
- Cách hiển thị markdown của đề (vd. `react-markdown`).
- Cấu trúc thư mục cụ thể, tên component.
- Nội dung cụ thể từng bài, miễn đáp án mẫu pass toàn bộ test (bắt buộc kiểm bằng script).
