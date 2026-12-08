# Web ôn thi IT1110E — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Web local để ôn thi Python IT1110E: luyện theo chương kiểu LeetCode (Run test mẫu / Submit thêm test ẩn) và thi thử 90 phút, chạy Python bằng Pyodide trong trình duyệt.

**Architecture:** SPA tĩnh (Vite + React + TS). Python chạy trong một Web Worker nạp Pyodide; mỗi test chạy code người dùng + đoạn test trong namespace mới, so stdout. Lõi chấm (`harness`) dùng chung cho worker và cho script Node kiểm định ngân hàng đề. Mọi trạng thái lưu localStorage.

**Tech Stack:** Vite 6, React 19, TypeScript, React Router 7, CodeMirror 6 (`@uiw/react-codemirror`, `@codemirror/lang-python`), `react-markdown` + `remark-gfm`, `pyodide` (npm, cho Node script + bản CDN cho trình duyệt), Vitest, `tsx`.

**Spec:** `docs/superpowers/specs/2026-12-08-on-thi-nhap-mon-lap-trinh-design.md`

## Global Constraints

- Không backend, không deploy, không đăng nhập. Chạy bằng `npm run dev`.
- Pyodide trình duyệt: `https://cdn.jsdelivr.net/pyodide/v0.27.7/full/` (cùng version với gói npm `pyodide@0.27.7`).
- Giới hạn chạy mỗi test: **5000 ms**; quá giờ → `terminate()` worker, kết quả `TLE`, tạo worker mới.
- Đề bài tiếng Anh; toàn bộ chữ giao diện tiếng Việt.
- Test ẩn: không bao giờ render `code`/`stdin`/`expected` của test ẩn ra DOM; chỉ "Hidden test #k: Passed/Failed (loại lỗi)".
- Thi: 90 phút, 5 câu × 2 điểm; điểm câu = 2 × pass/tổng (mẫu + ẩn), làm tròn 2 chữ số; cảnh báo khi còn ≤ 10 phút; hết giờ tự nộp.
- So khớp output: tách dòng, `rstrip()` mỗi dòng, bỏ dòng trống ở cuối, rồi so bằng nhau; `\r\n` coi như `\n`.
- Mọi đáp án mẫu phải pass toàn bộ test của bài (`npm run verify` phải xanh).
- Hệ thiết kế (màu, font, spacing) sinh bằng skill `ui-ux-pro-max` rồi dựng/rà bằng `impeccable`; có sáng/tối.

## Review Focus

1. Code người dùng gọi `input()` khi test không có `stdin` → phải ra Runtime Error `EOFError` rõ ràng, không treo (Task 2).
2. Mở lại trang thi khi thời gian đã hết (đóng tab rồi quay lại sau 2 giờ) → tự nộp ngay với code đã lưu, không cho làm tiếp (Task 5).
3. Sau một lần TLE, lần Run kế tiếp vẫn chạy bình thường (worker mới đã nạp lại Pyodide) (Task 3).
4. localStorage chứa JSON hỏng / schema cũ → app không trắng trang, rơi về trạng thái rỗng (Task 4).
5. Code người dùng gọi `exit()`/`sys.exit()` hoặc đệ quy vô hạn → Runtime Error (`SystemExit`/`RecursionError`), không làm chết worker (Task 2).

---

### Task 1: Scaffold dự án

**Files:**
- Create: `package.json`, `vite.config.ts`, `tsconfig.json`, `index.html`, `src/main.tsx`, `src/App.tsx`, `.gitignore`

- [ ] **Step 1:** `git init`; tạo dự án Vite React-TS tại thư mục gốc (không ghi đè `Slides bài giảng/`, `docs/`).
- [ ] **Step 2:** Cài deps ở Tech Stack. Scripts: `dev`, `build`, `preview`, `test` (`vitest run`), `verify` (`tsx scripts/verify-problems.ts`).
- [ ] **Step 3:** `vite.config.ts`: `worker: { format: 'es' }`; vitest `environment: 'node'`, `testTimeout: 60000`.
- [ ] **Step 4:** `npm run build` → thành công. `.gitignore` có `node_modules`, `dist`.
- [ ] **Step 5:** Commit `chore: scaffold vite react ts`.

### Task 2: Kiểu dữ liệu bài + lõi chấm (harness) + script kiểm định

**Files:**
- Create: `src/problems/types.ts`, `src/runner/compare.ts`, `src/runner/harness.ts`, `src/runner/harness.test.ts`, `scripts/verify-problems.ts`, `src/problems/index.ts`, `src/problems/ch2.ts` (2 bài mẫu)

**Interfaces:**
- Produces:
  - `type ChapterId = 2 | 3 | 4 | 5 | 67 | 8`
  - `type Difficulty = 'easy' | 'medium' | 'hard'`
  - `interface TestCase { name?: string; code: string; stdin?: string; expected: string }`
  - `interface Problem { id: string; chapter: ChapterId; title: string; difficulty: Difficulty; statement: string; starterCode: string; files?: Record<string,string>; sampleTests: TestCase[]; hiddenTests: TestCase[]; solution: string; hint?: string }`
  - `type Verdict = 'AC' | 'WA' | 'RE' | 'TLE'`
  - `interface TestResult { index: number; hidden: boolean; verdict: Verdict; stdout: string; error?: string }` (với test ẩn, tầng UI tự giấu `stdout`)
  - `normalizeOutput(s: string): string`, `outputsMatch(got: string, expected: string): boolean` trong `compare.ts`
  - `PY_HARNESS: string` và `runTestInPyodide(py: PyodideInterface, userCode: string, test: TestCase, files?: Record<string,string>): { stdout: string; error?: string }` trong `harness.ts`
  - `allProblems: Problem[]`, `problemsByChapter(ch: ChapterId): Problem[]`, `getProblem(id: string): Problem | undefined` trong `index.ts`

- [ ] **Step 1: Test** `compare.test` trong `harness.test.ts`: `outputsMatch("a  \nb\n\n", "a\nb") === true`; `outputsMatch("a\r\nb", "a\nb") === true`; `outputsMatch("a\nb", "a\nB") === false`.
- [ ] **Step 2: Test** harness (nạp `loadPyodide()` một lần trong `beforeAll`):
  - `runTestInPyodide(py, "def f(x): return x*2", {code:"print(f(3))", expected:"6"})` → `stdout` `"6\n"`, không `error`.
  - stdin: user `"n=int(input())\nprint(n+1)"`, test `{code:"", stdin:"4\n"}` → `stdout` `"5\n"`.
  - Không stdin mà gọi `input()` → `error` chứa `"EOFError"`.
  - `"import sys\nsys.exit(1)"` → `error` chứa `"SystemExit"`; lần gọi sau vẫn chạy được.
  - `"def r(): return r()\nr()"` → `error` chứa `"RecursionError"`.
  - files: `{ "data.txt": "x\ny\n" }`, code `print(len(open('data.txt').readlines()))` → `"2\n"`; lần sau không có files thì `data.txt` không còn tồn tại.
  - Hai lần chạy liên tiếp không chia sẻ biến (namespace mới).
- [ ] **Step 3:** Chạy `npm test` → FAIL.
- [ ] **Step 4: Implement.** `PY_HARNESS` định nghĩa hàm Python `_run(user_code, test_code, stdin, files_json)`: `chdir` vào thư mục tạm mới `/tmp/run_<n>`, ghi files, thay `sys.stdin=io.StringIO(stdin or '')`, `redirect_stdout` vào `StringIO`, `exec(user_code + "\n" + test_code, {'__name__':'__main__'})`, bắt `BaseException` → `traceback.format_exc()` (cắt các frame của harness), trả `json.dumps({stdout, error})`. `runTestInPyodide` nạp harness một lần (cờ trên đối tượng py) rồi gọi `_run`.
- [ ] **Step 5:** `npm test` → PASS.
- [ ] **Step 6:** `scripts/verify-problems.ts`: với mỗi bài trong `allProblems`, chạy `solution` trên `sampleTests ∪ hiddenTests`; in `✗ <id> test #k` khi lỗi/không khớp; exit code 1 nếu có lỗi. Kiểm thêm: id duy nhất, mỗi bài có ≥2 test mẫu và ≥5 test ẩn, `starterCode` chứa `YOUR CODE HERE`. 2 bài mẫu ch2 → `npm run verify` xanh.
- [ ] **Step 7:** Commit `feat: problem types, python harness, verify script`.

### Task 3: Worker Pyodide + client có timeout

**Files:**
- Create: `src/runner/pyodide.worker.ts`, `src/runner/client.ts`

**Interfaces:**
- Consumes: `runTestInPyodide`, `outputsMatch`, `TestCase`, `TestResult` (Task 2).
- Produces: `class PyRunner { status: 'loading'|'ready'|'error'; onStatus(cb): () => void; runTests(userCode: string, tests: {test: TestCase; hidden: boolean}[], files?: Record<string,string>, onResult?: (r: TestResult) => void): Promise<TestResult[]> }`, singleton `getRunner(): PyRunner`.

- [ ] **Step 1:** Worker: `importScripts`-free ES worker, `loadPyodide({indexURL: CDN})` (dynamic `import(CDN + 'pyodide.mjs')`), nhận `{id, userCode, test, files}`, trả `{id, stdout, error}`; gửi `{type:'ready'}`/`{type:'loadError', message}`.
- [ ] **Step 2:** Client: chạy tuần tự từng test; mỗi test bật timer 5000 ms (tính từ khi worker đã `ready`); hết giờ → `worker.terminate()`, verdict `TLE`, tạo worker mới, chờ `ready`, chạy tiếp test sau. Verdict: có `error` → `RE`; khớp → `AC`; không → `WA`. `loadError` → `status='error'` và reject với thông điệp tiếng Việt "Không tải được Python (Pyodide). Kiểm tra kết nối mạng rồi tải lại trang."
- [ ] **Step 3: Kiểm tra tay** (ghi lại trong commit message): trên `npm run dev`, gọi từ console trang dev một test `while True: pass` → TLE sau ~5s; ngay sau đó test `print(1)` → AC.
- [ ] **Step 4:** Commit `feat: pyodide worker runner with timeout`.

### Task 4: Lưu trữ cục bộ

**Files:**
- Create: `src/store/storage.ts`, `src/store/progress.ts`, `src/store/storage.test.ts`

**Interfaces:**
- Produces:
  - `readJSON<T>(key: string, fallback: T, validate: (v: unknown) => v is T): T`, `writeJSON(key, value)` — key có tiền tố `it1110e:v1:`.
  - progress: `getDraft(problemId): string | null`, `saveDraft(problemId, code)`, `markSolved(problemId)`, `isSolved(problemId): boolean`, `solvedCount(ch: ChapterId): number`, `getLastOpened(): string | null`, `setLastOpened(id)`; hook `useProgress()` (trả về snapshot, cập nhật qua sự kiện `storage`/custom event).

- [ ] **Step 1: Test** (dùng mock `localStorage` Map): JSON hỏng → trả `fallback`; giá trị sai schema → `fallback`; `markSolved` rồi `isSolved` → true; `solvedCount` đếm đúng theo chương.
- [ ] **Step 2:** FAIL → implement → PASS.
- [ ] **Step 3:** Commit `feat: local storage for progress and drafts`.

### Task 5: Logic đề thi và phiên thi

**Files:**
- Create: `src/exam/buildExam.ts`, `src/exam/session.ts`, `src/exam/exam.test.ts`

**Interfaces:**
- Consumes: `allProblems`, `readJSON/writeJSON`.
- Produces:
  - `EXAM_SLOTS: ChapterId[][] = [[2,3],[4],[5],[67],[8]]`, `EXAM_DURATION_MS = 90*60*1000`
  - `buildExam(pool: Problem[], seen: Set<string>, rng: () => number): string[]` — 5 id, mỗi slot 1 bài, ưu tiên bài không thuộc `seen`; độ khó mục tiêu theo slot `['easy','easy','medium','medium','hard']`, thiếu thì lấy độ khó bất kỳ trong slot.
  - `scoreQuestion(passed: number, total: number): number` → `Math.round(2*passed/total*100)/100`
  - `interface ExamSession { id: string; problemIds: string[]; startedAt: number; codes: Record<string,string>; submittedAt?: number; results?: Record<string,{passed:number,total:number,score:number,tests:TestResult[]}> }`
  - `startExam(): ExamSession`, `getActiveExam(): ExamSession | null`, `saveExamCode(id, code)`, `remainingMs(s: ExamSession, now: number): number`, `isExpired(s, now): boolean`, `finishExam(s, results)` (lưu vào lịch sử, xoá active), `getHistory(): ExamSession[]`.
- [ ] **Step 1: Test:** `buildExam` với rng cố định trả 5 id đúng slot; khi mọi bài slot đều `seen` vẫn trả bài; `scoreQuestion(7,10) === 1.4`, `scoreQuestion(0,8) === 0`; `remainingMs` không âm; `isExpired` true khi `now - startedAt ≥ 90 phút`; `finishExam` → `getActiveExam() === null` và `getHistory()[0].id` đúng.
- [ ] **Step 2:** FAIL → implement → PASS.
- [ ] **Step 3:** Commit `feat: exam builder, scoring, session persistence`.

### Task 6: Hệ thiết kế + khung ứng dụng

**Files:**
- Create: `src/styles/tokens.css`, `src/styles/global.css`, `src/components/ui/{Button,Badge,Card,ProgressRing}.tsx`, `src/components/AppShell.tsx`, `src/components/ThemeToggle.tsx`; Modify: `src/App.tsx`
- Create: `DESIGN.md` (ghi lại hệ thiết kế đã chọn)

- [ ] **Step 1:** Gọi skill `ui-ux-pro-max` với bối cảnh "ứng dụng luyện code cho sinh viên, đọc code lâu, tập trung, sáng/tối" → chọn style, palette, cặp font (font code monospace riêng), ghi vào `DESIGN.md`.
- [ ] **Step 2:** Gọi skill `impeccable` để dựng tokens (màu ngữ nghĩa: bg, surface, text, muted, accent, success, danger, warning; radius; spacing; shadow; motion) thành CSS variables, `[data-theme=dark]`.
- [ ] **Step 3:** AppShell: thanh trên với tên app, nav (Tổng quan, Chuyên đề, Thi thử, Lịch sử), ThemeToggle (lưu localStorage, mặc định theo `prefers-color-scheme`); routes: `/`, `/chuong`, `/chuong/:ch`, `/chuong/:ch/tom-tat`, `/bai/:id`, `/thi`, `/thi/ket-qua/:examId`, `/lich-su`.
- [ ] **Step 4:** `npm run dev` → mở trang, chuyển sáng/tối, điều hướng các route (trang trống có tiêu đề).
- [ ] **Step 5:** Commit `feat: design system and app shell`.

### Task 7: Trang Tổng quan, Chuyên đề, Tóm tắt

**Files:**
- Create: `src/pages/Dashboard.tsx`, `src/pages/Chapters.tsx`, `src/pages/ChapterDetail.tsx`, `src/pages/Summary.tsx`, `src/problems/chapters.ts`, `src/problems/summaries/{ch2,ch3,ch4,ch5,ch67,ch8}.md`

**Interfaces:**
- Produces: `CHAPTERS: { id: ChapterId; title: string; short: string }[]` — tiêu đề: 2 "Control flow", 3 "Functions", 4 "Strings", 5 "Lists, Sets, Dictionaries, Tuples", 67 "Modules & Files", 8 "OOP & Exceptions".
- [ ] **Step 1:** Dashboard: thẻ tiến độ mỗi chương (`solvedCount/total`), nút lớn "Thi thử 90 phút" (nếu có phiên đang làm → "Tiếp tục bài thi · còn mm:ss"), "Làm tiếp" bài mở gần nhất, 5 điểm thi gần nhất.
- [ ] **Step 2:** ChapterDetail: danh sách bài (tiêu đề, độ khó, đã giải), lọc độ khó + trạng thái, link Tóm tắt.
- [ ] **Step 3:** Summary: render markdown (import `?raw`) — mỗi chương 1 trang: cú pháp cốt lõi + "Bẫy hay gặp", rút từ slide tương ứng (viết bằng tiếng Việt, code tiếng Anh).
- [ ] **Step 4:** Kiểm tra tay trên `npm run dev`. Commit `feat: dashboard, chapters, summaries`.

### Task 8: Trang làm bài (kiểu LeetCode)

**Files:**
- Create: `src/components/SplitPane.tsx`, `src/components/CodeEditor.tsx`, `src/components/ProblemStatement.tsx`, `src/components/TestResults.tsx`, `src/components/Workspace.tsx`, `src/pages/Solve.tsx`

**Interfaces:**
- Consumes: `getRunner`, `getProblem`, progress store.
- Produces: `<Workspace problem code onCodeChange mode: 'practice'|'exam' onSubmitResult? />` — dùng lại trong phòng thi (mode `exam` ẩn Submit, Lời giải, Gợi ý).
- [ ] **Step 1:** SplitPane ngang kéo được (lưu tỉ lệ), bên phải chia dọc editor/kết quả.
- [ ] **Step 2:** CodeEditor: CodeMirror python, indent 4 space, Tab thụt lề, theme theo token; `Ctrl+Enter` Run, `Ctrl+Shift+Enter` Submit.
- [ ] **Step 3:** Run = `sampleTests`; Submit = mẫu + ẩn; hiển thị tiến trình từng test; test mẫu: input (code test + stdin), expected, got, lỗi; test ẩn: chỉ "Hidden test #k" + verdict. Submit đủ AC → `markSolved`, mở tab Lời giải. Ngoài lúc đó, tab Lời giải hiện nút "Xem lời giải" có xác nhận; tab Gợi ý hiện `hint` nếu có. Trạng thái Pyodide đang tải → nút bị khoá kèm "Đang tải Python…".
- [ ] **Step 4:** Autosave draft (debounce 500 ms); nút Reset về `starterCode` có xác nhận; `setLastOpened`.
- [ ] **Step 5:** Kiểm tra tay: bài ch2 mẫu — code sai → WA với diff; code đúng → Submit AC, đánh dấu đã giải; tải lại trang giữ code. Commit `feat: solve workspace`.

### Task 9: Phòng thi, kết quả, lịch sử

**Files:**
- Create: `src/pages/ExamRoom.tsx`, `src/components/ExamTimer.tsx`, `src/pages/ExamResult.tsx`, `src/pages/History.tsx`

- [ ] **Step 1:** `/thi`: chưa có phiên → màn hình giới thiệu (90 phút, 5 câu, quy tắc) + nút Bắt đầu; có phiên → phòng thi: thanh trên (đồng hồ, 5 tab câu có chấm "đã sửa code"), `Workspace mode='exam'`, code lưu qua `saveExamCode`.
- [ ] **Step 2:** ExamTimer tính từ `remainingMs(session, Date.now())` mỗi giây; ≤ 10 phút đổi sang màu warning; về 0 → nộp tự động. Khi vào `/thi` mà `isExpired` → nộp ngay.
- [ ] **Step 3:** Nộp (nút có hộp xác nhận): chạy toàn bộ test từng câu, `scoreQuestion`, `finishExam`, chuyển `/thi/ket-qua/:id`; màn hình "Đang chấm…" có tiến trình.
- [ ] **Step 4:** ExamResult: tổng điểm /10, từng câu (điểm, số test pass, danh sách verdict), xem code đã nộp + lời giải mẫu. History: danh sách các lần thi (ngày, điểm, thời gian làm).
- [ ] **Step 5:** Kiểm tra tay: bắt đầu thi, sửa code, tải lại trang → còn code & đồng hồ đúng; nộp → ra kết quả. Commit `feat: exam room, results, history`.

### Tasks 10–15: Ngân hàng đề theo chương

Mỗi task một file, mỗi file **10–12 bài** (khoảng 4 easy / 4 medium / 3 hard), id dạng `ch<N>-<slug>`. Đề tiếng Anh, theo phong cách Prac của trường (định nghĩa hàm/lớp ở `# YOUR CODE HERE`; test gọi hàm và `print`). Mỗi bài ≥2 test mẫu, 5–10 test ẩn có ca biên. Lấy cảm hứng từ các "Exercise" trong slide (đã trích ở `Slides bài giảng/`) và dạng bài nhập môn phổ biến, viết lại bằng lời của mình.

| Task | File | Chủ đề bắt buộc phủ |
|---|---|---|
| 10 | `src/problems/ch2.ts` | if/elif/else, while/for, range, break/continue, đếm/tìm min/max, bài nhập `input()` |
| 11 | `src/problems/ch3.ts` | tham số mặc định, return nhiều giá trị, scope, đệ quy (factorial, fibonacci, memo bằng dict), lambda/map/filter/reduce, prime factorization |
| 12 | `src/problems/ch4.ts` | slicing, methods (`split/join/strip/find/replace`), format/`%`, palindrome/anagram, word frequency, string cleaning |
| 13 | `src/problems/ch5.ts` | list methods, list comprehension, dict/get/đếm, sort theo value, tuple so sánh/trả về, set, list statistics, LIS, student name sorter |
| 14 | `src/problems/ch67.ts` | đọc/ghi file (dùng `files`), đếm dòng/từ, CSV thủ công, `json`, `math`/`random` có seed, `if __name__ == '__main__'` |
| 15 | `src/problems/ch8.ts` | class/`__init__`/`__str__`, getter/setter, kế thừa (Animal/Rabbit), abstract class (`abc`), Figure/Rectangle/Circle/Triangle + `LengthException`/`InvalidTriangleException`, custom exceptions, try/except/finally |

Bước cho mỗi task:
- [ ] **Step 1:** Viết bài vào file, đăng ký vào `src/problems/index.ts`.
- [ ] **Step 2:** `npm run verify` → không có `✗`, exit 0.
- [ ] **Step 3:** Mở 2 bài bất kỳ trên `npm run dev`, Submit đáp án mẫu → tất cả AC.
- [ ] **Step 4:** Commit `content: chapter <N> problems`.

### Task 16: Hoàn thiện và rà soát

- [ ] **Step 1:** Gọi `impeccable` (audit/polish) trên các trang Dashboard, Solve, ExamRoom, ExamResult cả sáng/tối; sửa các lỗi đáng kể (tương phản, khoảng cách, trạng thái focus/hover, rỗng/đang tải/lỗi).
- [ ] **Step 2:** `npm test` và `npm run verify` xanh; `npm run build` thành công.
- [ ] **Step 3:** Kiểm tra end-to-end trên trình duyệt: luyện 1 bài từ đầu tới AC; thi thử: bắt đầu → tải lại → nộp → xem kết quả → lịch sử; vòng lặp vô hạn → TLE rồi chạy lại được; ngắt mạng lần đầu → thông báo lỗi tải Python.
- [ ] **Step 4:** Viết `README.md` ngắn (cách chạy: `npm install`, `npm run dev`). Commit `chore: polish and readme`.
