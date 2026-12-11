# Bàn giao: hai việc còn lại từ hội thoại của Nam

Nguồn: `ex10/docs/chat-log.md`, hội thoại dài, ba việc đan nhau, chưa commit gì. Yêu cầu của chị Linh trong log **vẫn có hiệu lực**.

## Trạng thái repo `ex10` (nhánh `main`, code trong `app/`)

| Commit | Nội dung |
|---|---|
| `9060ee0` | Khởi tạo từ `starter-booking-app` (trạng thái sau ex07: 4 màn + `AGENTS.md`) |
| `6b936c1` | **Việc 1 — xong:** ô tìm theo nội dung ở "Lịch của tôi" |
| (commit chứa file này) | Bàn giao việc 2 và 3 |

**Lưu ý:** hội thoại cũ có câu "Đang sửa server/index.js để trả thêm số lịch" (dòng 5). Phần sửa dở đó không được commit và **không có** trong repo này. Đừng tìm nó, cũng đừng tin là đã làm. Việc 2 làm lại từ đầu.

## Cách làm cho mỗi việc

1. Mở **một hội thoại mới** cho mỗi việc. Dán đúng lời giao bên dưới, không nói "làm tiếp".
2. Kiểm theo mục "Kiểm" của việc đó (tự bấm, không tin báo cáo).
3. Commit **riêng** một commit cho việc đó, rồi đóng hội thoại.
4. Việc 2 và 3 không phụ thuộc nhau, làm việc nào trước cũng được. Bỏ một việc thì chỉ cần bỏ (hoặc `git revert`) đúng commit của việc đó.

---

## Việc 2 — Số lịch theo ngày ở màn "Phòng họp"

**Đã chốt:**
- Màn Phòng họp hiện số lịch của mỗi phòng trong **một ngày chọn được** (Nam, dòng 3).
- **Lịch đã hủy không được đếm** (chị Linh, dòng 4).
- **Ngày mặc định là 14/12/2026** (chị Linh, dòng 4).

**Chưa chốt (hỏi Nam trước khi làm, hoặc làm theo đề xuất và ghi rõ):**
- Chữ hiển thị. Đề xuất: "N lịch trong ngày".
- Có cần nút "Hôm nay" không. Đề xuất: không.

**File dự kiến đụng:** `server/index.js`, `src/Rooms.jsx`.

**Kiểm** (dữ liệu mẫu sạch):

| Ngày | Sen | Trúc | Mai |
|---|---|---|---|
| 14/12/2026 (mặc định) | 1 | 1 | 0 |
| 15/12/2026 | 0 | 0 | 1 |
| 14/12 sau khi hủy lịch id 3 ("Phỏng vấn" của Trúc) | 1 | **0** | 0 |

Thêm các điểm sau:
- `GET /api/rooms` không truyền `date` phải trả giống hệt trước.
- "Đặt phòng này" vẫn chọn sẵn đúng phòng.

**Lời giao (dán nguyên văn vào hội thoại mới):**

```text
Việc 2/3 — Số lịch theo ngày ở màn "Phòng họp" (dự án ex10/app). Đọc AGENTS.md trước và làm đúng từng dòng.

1. MÀN
Màn "Phòng họp" (src/Rooms.jsx) và server/index.js. Không đụng màn khác.
Hội thoại cũ từng sửa dở server/index.js nhưng không commit: bỏ qua, làm từ code hiện tại trong repo.

2. PHẠM VI — đã chốt
- Thêm một ô chọn ngày (input type="date") trên màn Phòng họp, mặc định 2026-12-14.
- Mỗi thẻ phòng hiện số lịch của phòng đó trong ngày đang chọn, dạng "N lịch trong ngày".
- Lịch đã hủy KHÔNG được đếm.
- Đổi ngày thì số cập nhật.
Không làm: danh sách chi tiết lịch (đã có màn Lịch theo phòng), lọc hay sắp xếp phòng, đổi nút "Đặt phòng này".

3. NGUỒN DỮ LIỆU
Đếm ở server: thêm tham số mới GET /api/rooms?date=YYYY-MM-DD, trả thêm trường bookingCount cho mỗi phòng.
Gọi /api/rooms không có date phải trả giống hệt hiện nay (AGENTS.md dòng 9), vì màn Đặt phòng và Lịch theo phòng đang dùng.

4. KHI MÂU THUẪN
Yêu cầu ở đây (gồm yêu cầu của chị Linh) thắng thói quen của bạn. Nếu mâu thuẫn với AGENTS.md, dừng và hỏi.

KIỂM TRƯỚC KHI BÁO XONG
- Xoá server/data.db, chạy npm run server và npm run dev.
- Ngày 14/12: Sen 1, Trúc 1, Mai 0. Ngày 15/12: Sen 0, Trúc 0, Mai 1.
- PATCH /api/bookings/3/cancel rồi xem lại 14/12: Trúc phải về 0.
- So curl localhost:5191/api/rooms (không date) trước và sau khi sửa: phải giống hệt.
- Mở lại các màn khác, bấm chức năng chính.

BÁO CÁO GỒM
a) File đã sửa.
b) Bảng: ngày | phòng | số trên màn | số đếm từ API /api/bookings | khớp không.
c) Những gì không làm hoặc chưa chắc.
Không commit; người giao kiểm rồi commit.
```

**Commit gợi ý:** `feat(phong-hop): hiện số lịch theo ngày chọn (không đếm lịch hủy)`

---

## Việc 3 — Đổi tiêu đề màn Đặt phòng

**Đã chốt:** tiêu đề màn Đặt phòng đổi thành **"Đặt phòng mới"** (Nam, dòng 6).

**Chưa chốt:** chữ trên nút "Đặt phòng" ở thanh điều hướng có đổi theo không. Câu của Nam chỉ nói "tiêu đề màn", nên **chỉ đổi tiêu đề h1**. Muốn đổi cả nút thì Nam phải xác nhận, và đó là một việc riêng.

**File dự kiến đụng:** `src/main.jsx` (`TITLES.book`).

**Kiểm:**
- Bấm nút "Đặt phòng" trên thanh điều hướng: h1 là "Đặt phòng mới".
- Bấm "Đặt phòng này" từ màn Phòng họp: h1 cũng là "Đặt phòng mới".
- Ba màn khác giữ nguyên tiêu đề: "Phòng họp", "Lịch của tôi", "Lịch theo phòng".
- Nút trên thanh điều hướng vẫn ghi "Đặt phòng".

**Lời giao (dán nguyên văn vào hội thoại mới):**

```text
Việc 3/3 — Đổi tiêu đề màn Đặt phòng (dự án ex10/app). Đọc AGENTS.md trước.

1. MÀN: màn "Đặt phòng". Chỉ sửa TITLES.book trong src/main.jsx.
2. PHẠM VI: đổi tiêu đề h1 của màn Đặt phòng từ "Đặt phòng họp" thành "Đặt phòng mới".
   Không đổi: chữ nút "Đặt phòng" trên thanh điều hướng, nút trong form, tiêu đề các màn khác, thẻ <title> của trang.
3. DỮ LIỆU: không liên quan API.
4. KHI MÂU THUẪN: lời giao này thắng thói quen của bạn; thấy cần đổi thêm chỗ nào thì hỏi, không tự đổi.

KIỂM: chạy npm run server và npm run dev; vào Đặt phòng bằng nút trên thanh điều hướng VÀ bằng "Đặt phòng này" ở màn Phòng họp, cả hai phải ra h1 "Đặt phòng mới"; các màn khác giữ tiêu đề cũ; nút trên thanh điều hướng vẫn ghi "Đặt phòng".
BÁO CÁO: file đã sửa (đúng 1 dòng), kết quả từng bước kiểm.
Không commit; người giao kiểm rồi commit.
```

**Commit gợi ý:** `feat(dat-phong): đổi tiêu đề màn thành "Đặt phòng mới"`

---

## Việc 1 (đã xong, để tham khảo khi kiểm hồi quy)

Ô "Tìm theo nội dung" ở "Lịch của tôi":
- Lọc ngay khi gõ, không phân biệt hoa/thường, không có lịch khớp thì hiện "Không tìm thấy lịch phù hợp".
- Gõ không dấu (ví dụ "hop") **không** ra "Họp": chưa ai yêu cầu, nếu Nam muốn thì giao thành việc riêng.

Hai việc trên không đụng `src/MyBookings.jsx`. Sau mỗi việc, mở lại "Lịch của tôi", gõ "họp" để chắc ô tìm vẫn chạy.
