# Ôn thi IT1110E

Web chạy trên máy (local) để ôn thi cuối kỳ học phần **IT1110E – Nhập môn lập trình (Python)**:

- **Tổng quan**: tiến độ theo chuyên đề, làm tiếp bài đang dở, điểm các lần thi gần nhất.
- **Lộ trình** (`/lo-trinh`): ngọn núi pixel — trại gốc, sáu trại cho sáu chuyên đề, đỉnh là đề thi thử; chú rắn python đứng ở chặng bạn đang học và bò theo đường mòn khi cuộn trang.
- **Chuyên đề**: 6 chuyên đề theo slide bài giảng (Ch 2, 3, 4, 5, 6–7, 8), mỗi chuyên đề có bản tóm tắt lý thuyết và danh sách bài.
- **Giải bài** kiểu LeetCode: đề bên trái, trình soạn thảo + kết quả test bên phải. *Chạy thử* chạy test mẫu, *Nộp bài* chạy thêm test ẩn. Sau lần nộp đầu tiên (đúng hay sai), tab **Lời giải chi tiết** mở: ý tưởng, từng bước, lỗi hay gặp, độ phức tạp và lời giải mẫu có nút sao chép. Python chạy ngay trong trình duyệt bằng [Pyodide](https://pyodide.org) trong một Web Worker (vòng lặp vô hạn bị dừng sau 5 giây, không treo tab).
- **Thi thử** 90 phút, 5 câu theo cấu trúc đề thật, tự lưu code và đồng hồ khi tải lại trang, chấm bằng toàn bộ test khi nộp; xem **kết quả** từng câu và **lịch sử** các lần thi.
- Ngân hàng 67 bài. Đề bài viết bằng tiếng Anh như đề của trường; giao diện bằng tiếng Việt.

Không có máy chủ hay đăng nhập: tiến độ, code nháp và lịch sử thi lưu trong `localStorage` của trình duyệt (khoá bắt đầu bằng `it1110e:v1:`).

## Chạy

Cần Node.js 20 trở lên.

```bash
npm install
npm run dev
```

Mở địa chỉ Vite in ra (mặc định http://localhost:5173). Lần đầu mở trang giải bài, ứng dụng tải Python (Pyodide, vài MB) từ CDN jsDelivr nên **cần mạng**; những lần sau trình duyệt dùng bản đã lưu. Nếu không tải được, trang hiện thông báo lỗi tải Python.

## Lệnh

| Lệnh | Việc làm |
|---|---|
| `npm run dev` | Chạy máy chủ phát triển. |
| `npm test` | Chạy unit test (Vitest). |
| `npm run verify` | Chạy **lời giải mẫu** của mọi bài với mọi test mẫu và test ẩn bằng Pyodide (Node), và kiểm tra quy tắc của ngân hàng đề. Phải xanh trước khi commit đề mới. |
| `npm run build` | Kiểm tra kiểu TypeScript và đóng gói vào `dist/`. |
| `npm run preview` | Xem thử bản đã build. |

## Thêm một bài

1. Mở file của chuyên đề trong `src/problems/` (`ch2.ts`, `ch3.ts`, `ch4.ts`, `ch5.ts`, `ch67.ts`, `ch8.ts`) và thêm một đối tượng `Problem` (kiểu trong `src/problems/types.ts`) vào mảng:
   - `id` duy nhất, dạng `ch2-ten-bai`; `chapter`; `title`; `difficulty` (`easy` / `medium` / `hard`).
   - `statement`: Markdown tiếng Anh, nói rõ định dạng in ra (ví dụ "printed with exactly 2 digits after the decimal point") và ràng buộc.
   - `starterCode`: phải chứa dòng `# YOUR CODE HERE`.
   - `sampleTests` (ít nhất 2) và `hiddenTests` (ít nhất 5); `solution`; `hint` (tiếng Việt, không bắt buộc); `files` nếu bài đọc file.
2. **Test dựa trên những gì được in ra.** Mỗi test là `{ code, stdin?, expected, name? }`: chạy code của người học, rồi chạy `code` của test trong cùng phạm vi (ví dụ `print(is_prime(7))`), và so sánh **stdout** với `expected`. Khi so sánh, khoảng trắng cuối mỗi dòng và dòng trống ở cuối được bỏ qua; mọi thứ khác phải khớp. Với bài đọc từ bàn phím, để `code: ''` và đưa dữ liệu vào `stdin`.
3. Test ẩn không bao giờ hiện nội dung trước khi nộp, nên đặt các trường hợp biên (số âm, rỗng, giá trị lớn) vào đó và để test mẫu minh hoạ đúng ví dụ trong đề.
4. Chạy `npm run verify`: lời giải mẫu phải qua **tất cả** test và bài phải đúng các quy tắc trên. Sau đó `npm test`.

Bài mới tự xuất hiện trong chuyên đề và có thể được chọn vào đề thi thử (theo chuyên đề và độ khó của từng câu, xem `src/exam/buildExam.ts`).

## Cấu trúc

- `src/pages/` – các trang; `src/components/` – khung ứng dụng, trình soạn thảo, bảng kết quả.
- `src/runner/` – Pyodide trong Web Worker, giới hạn thời gian, chấm kết quả.
- `src/exam/` – tạo đề, phiên thi, chấm điểm. `src/store/` – lưu trữ `localStorage`.
- `src/problems/` – ngân hàng đề và `summaries/` (tóm tắt lý thuyết từng chuyên đề).
- `DESIGN.md`, `PRODUCT.md` – hệ thống thiết kế và bối cảnh sản phẩm.
