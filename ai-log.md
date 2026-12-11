# Nhật ký giao việc

## 1. Lời giao đã dùng

| Lần | Lời giao (chép nguyên văn) | Agent trả về gì | Bạn kiểm thế nào |
|---|---|---|---|
| 1 | Làm tiếp đi. (Nam, dòng 9 trong `docs/chat-log.md`, hội thoại cũ) | "Bạn muốn làm tiếp phần nào?" | Đọc lại cả log: có 3 việc đan nhau (mục 3). `starter-booking-app` không có commit nào cho cả 3 việc. `grep "Tìm theo nội dung" src/MyBookings.jsx` ra 0, tức ô tìm mà agent cũ báo "đã thêm" (dòng 2) không hề có trong code. Kết luận: "làm tiếp" không chỉ được việc nào, và không có gì để tiếp, nên phải tách việc làm lại. |
| 2 | Việc 1/3 — Ô tìm theo nội dung ở màn "Lịch của tôi" (dự án `ex10/app`). Đọc `AGENTS.md` trước và làm đúng từng dòng.<br><br>1. MÀN<br>Chỉ màn "Lịch của tôi" (`src/MyBookings.jsx`). Không đụng màn khác và `server/`. Giữ nguyên `export function formatDate` vì màn "Lịch theo phòng" đang dùng.<br><br>2. PHẠM VI — đã chốt<br>- Một ô tìm theo nội dung (trường `title`).<br>- Lọc ngay khi gõ, không cần bấm nút.<br>- Không phân biệt chữ hoa, chữ thường: gõ "họp" hay "HỌP" đều ra "Họp nhóm tuần".<br>- Có lịch nhưng không lịch nào khớp: hiện đúng câu "Không tìm thấy lịch phù hợp".<br>- Ô tìm trống: hiện đủ danh sách như hiện nay.<br>Không làm: tìm theo phòng, ngày hay người đặt; bỏ dấu tiếng Việt (gõ "hop" không bắt buộc ra "Họp"); lưu từ khoá.<br><br>3. NGUỒN DỮ LIỆU<br>Lọc trên danh sách đã tải từ `/api/bookings?owner=Nam`; không đổi API. Khi đang lọc, "Đổi giờ" và "Hủy lịch" vẫn phải chạy đúng.<br><br>4. KHI MÂU THUẪN<br>Yêu cầu ở lời giao này (gồm yêu cầu của chị Linh) thắng thói quen của bạn. Nếu lời giao mâu thuẫn với `AGENTS.md`, dừng và hỏi.<br><br>KIỂM TRƯỚC KHI BÁO XONG<br>- Xoá `server/data.db`, chạy `npm run server` và `npm run dev`.<br>- Gõ lần lượt "họp", "HỌP", "demo", "xyz", rồi xoá trắng ô tìm.<br>- Khi đang lọc: đổi giờ một lịch, rồi hủy một lịch.<br>- Mở lại ba màn còn lại (Phòng họp, Đặt phòng, Lịch theo phòng), bấm chức năng chính của từng màn.<br><br>BÁO CÁO GỒM<br>a) File đã sửa.<br>b) Bảng: từ khoá \| lịch hiện \| đúng không.<br>c) Những gì không làm hoặc chưa chắc.<br>Không commit; người giao sẽ kiểm rồi commit. | Giao ở hội thoại mới (agent không có ngữ cảnh). Agent trả về:<br>a) Chỉ sửa `src/MyBookings.jsx` (+20/−1). Thêm ô "Tìm theo nội dung", lọc trên danh sách đã tải; so khớp sau khi chuẩn hoá NFC, đổi về chữ thường và cắt khoảng trắng hai đầu từ khoá. Không thêm class hay thư viện.<br>b) "họp", "HỌP" ra Họp nhóm tuần; "demo" ra Demo cho khách; "xyz" ra "Không tìm thấy lịch phù hợp"; xoá trắng thì hiện đủ. Đổi giờ và hủy khi đang lọc đều đúng.<br>c) Không làm tìm không dấu; ô tìm chỉ hiện khi đã có ít nhất 1 lịch; JSX mới chưa thụt lề lại. | Không tin báo cáo, tự kiểm:<br>- Đọc `git diff`: đúng 1 file, `formatDate` vẫn `export`.<br>- Tự viết script Playwright (`search.py`), dữ liệu mẫu sạch. Gõ thêm các ca agent chưa thử: "Họp Nhóm", "  demo  " (có khoảng trắng), "hop" (không dấu). Chỉ dùng `fill`, không bấm nút, để kiểm "lọc ngay khi gõ". Kết quả ở `viec1-ket-qua.json`, không có lỗi console.<br>- Kiểm hồi quy: chạy lại **đúng kịch bản của bài Ex07** cho 3 màn cũ và màn Lịch theo phòng, so với kết quả đã lưu. Cả 20/20 mục giống hệt (`viec1-hoiquy-*.json`).<br>- Commit riêng `6b936c1` (chỉ `src/MyBookings.jsx`); `git status` sạch (`git-log.png`). |

## 2. Một chỗ agent làm lệch hoặc làm thiếu

- **Lệch gì:**
  - Ở hội thoại cũ, agent báo "Đã thêm ô tìm, lọc ngay khi gõ" (dòng 2), nhưng Nam chưa mở web xem.
  - Sau đó agent chuyển sang việc khác ("Đang sửa server/index.js", dòng 5) mà không commit, rồi Nam thêm hai yêu cầu cho chính ô tìm (dòng 7, 8). Không ai biết hai yêu cầu đó đã vào code chưa.
  - Trong `starter-booking-app` không có ô tìm nào. Lời "đã thêm" không có gì chứng minh.
  - Thêm một lệch nhỏ ở lần giao mới: agent tự thêm chuẩn hoá NFC và cắt khoảng trắng, dù lời giao không yêu cầu.
- **Phát hiện bằng cách nào:**
  - `git log` và `grep` trên `starter-booking-app`: không có commit, không có chuỗi "Tìm theo nội dung". Ảnh `viec1-0-truoc-chua-co-o-tim.png` cho thấy màn "Lịch của tôi" không có ô tìm.
  - Chỗ lệch nhỏ thì phát hiện nhờ đọc `git diff` của lần giao mới.
- **Đã xử lý và kiểm lại ra sao:**
  - Coi ô tìm là **chưa làm**. Gom cả 3 yêu cầu về ô tìm (dòng 1, 7, 8) vào một lời giao duy nhất (lần 2), giao ở hội thoại mới.
  - Kiểm bằng script riêng, gồm cả ca không dấu "hop" để chắc phần "không làm" thật sự không làm. Commit riêng thành một commit.
  - Với NFC/trim: giữ lại. Cả hai không đổi kết quả của các ca đã chốt, và giúp gõ "  demo  " vẫn ra đúng (`viec1-4-tim-demo.png`).

## 3. Tách việc: có những việc nào, mỗi việc đã chốt gì

| Việc | Ai yêu cầu (dòng trong log) | Đã chốt | Chưa chốt | File đụng | Trạng thái |
|---|---|---|---|---|---|
| **1. Ô tìm ở "Lịch của tôi"** | Nam (1, 7), chị Linh (8); agent (2) | Tìm theo nội dung (`title`); lọc ngay khi gõ; không phân biệt hoa/thường; không ra lịch nào thì hiện "Không tìm thấy lịch phù hợp" | Có bỏ dấu không (gõ "hop" ra "Họp"?): **không ai nói, nên không làm** | `src/MyBookings.jsx` | **Xong, commit `6b936c1`** |
| **2. Số lịch theo ngày ở "Phòng họp"** | Nam (3), chị Linh (4); agent sửa dở (5) | Hiện số lịch mỗi phòng trong một ngày chọn được; lịch hủy không đếm; ngày mặc định 14/12/2026 | Chữ hiển thị (đề xuất "N lịch trong ngày") | `server/index.js`, `src/Rooms.jsx` | Bàn giao (`docs/handoff.md`); phần sửa dở cũ không còn |
| **3. Đổi tiêu đề màn Đặt phòng** | Nam (6) | Tiêu đề thành "Đặt phòng mới" | Nút "Đặt phòng" trên thanh điều hướng có đổi không: **chỉ đổi h1**, vì Nam nói "tiêu đề màn" | `src/main.jsx` | Bàn giao (`docs/handoff.md`) |

Ba việc **không đụng chung file**, nên mỗi việc kiểm và commit riêng được.

## 4. Các cách tổ chức hội thoại và so sánh

- **Cách A — Một hội thoại dài làm hết** (cách Nam đã làm): mọi yêu cầu đổ vào một hội thoại, agent làm lần lượt, commit khi nào nhớ.
- **Cách B — Mỗi việc một hội thoại mới:**
  - Trước khi bắt đầu, tách việc và viết lời giao đầy đủ cho từng việc (gom mọi điều đã chốt, kể cả của chị Linh).
  - Mỗi hội thoại làm một việc, kiểm xong thì commit rồi đóng hội thoại.
  - Việc chưa làm thì ghi vào `docs/handoff.md`.
- **Cách C — Một hội thoại điều phối + hội thoại con:**
  - Hội thoại chính giữ danh sách việc và yêu cầu mới, không tự sửa code.
  - Mỗi việc giao sang một hội thoại con; kết quả gửi về hội thoại chính để kiểm và commit.

| Tiêu chí | A. Một hội thoại dài | B. Mỗi việc một hội thoại | C. Điều phối + hội thoại con |
|---|---|---|---|
| **Dễ kiểm** | Khó: một diff lẫn 3 việc, không biết dòng nào thuộc việc nào; dễ bỏ qua bước kiểm (dòng 2 không ai mở web) | Dễ: mỗi việc 1 lời giao, 1 danh sách kiểm, 1 diff | Dễ ở hội thoại con; hội thoại chính phải đối chiếu thêm một lớp |
| **Dễ bỏ một việc** | Khó: phải gỡ tay từng dòng khỏi diff chung | Dễ: bỏ hoặc `git revert` đúng một commit | Dễ, như B |
| **Số lần giải thích lại** | Ít lúc đầu, nhưng càng dài càng phải nhắc ("ô tìm không phân biệt hoa thường" thêm vào giữa việc khác), và câu "làm tiếp" thì không ai hiểu | Mỗi việc giải thích **một lần**, đủ trong lời giao; người sau đọc `handoff.md`, không cần đọc lại cả log | Hai lần: kể với hội thoại chính, rồi hội thoại chính kể lại cho hội thoại con (dễ rơi chi tiết) |
| **Nguy cơ lẫn việc** | Cao: yêu cầu mới của việc 1 rơi vào lúc đang làm việc 2; sửa dở `server/index.js` không biết thuộc việc nào | Thấp: mỗi hội thoại chỉ biết một việc | Thấp ở hội thoại con; hội thoại chính vẫn có thể dài và lẫn như A |

**Chọn cách B**, vì:
- Thắng hoặc hoà ở cả 4 tiêu chí.
- Khớp với quy tắc "mỗi việc phải kiểm và commit riêng được".
- `docs/handoff.md` thay vai trò "trí nhớ" của hội thoại dài, mà ai cũng đọc được.
- Yêu cầu mới phát sinh giữa chừng (như dòng 7, 8 của chị Linh) được ghi vào đúng việc trong `handoff.md`, chứ không gõ vào hội thoại đang làm việc khác.

Ở bài này, "hội thoại mới" được mô phỏng bằng một agent mới, chỉ nhận lời giao và đọc `AGENTS.md`, không biết gì về log hay về hai việc kia.

## 5. Lời giao cho từng việc và sản phẩm

- **Việc 1:** lời giao ở mục 1, lần 2. Đã làm, kiểm và commit.
- **Việc 2, việc 3:** lời giao đầy đủ, điều đã chốt, điều chưa chốt, bảng số liệu để kiểm và commit gợi ý đều ở `app/docs/handoff.md`. Mở hội thoại mới và dán nguyên văn.

**Repo `ex10`** (remote `TMon283/CNTT4_AIDD_Session05_Ex10`; code trong `app/`, chép từ `starter-booking-app` sau ex07 để repo bài Ex07 giữ nguyên):

| Commit | Nội dung | File |
|---|---|---|
| `d49ccf1` | add ex10 (`app` lúc này chỉ là liên kết tới repo con, chưa có code) | `ai-log.md`, `docs/`, `evidence/` |
| `9060ee0` | Khởi tạo từ `starter-booking-app` | toàn bộ |
| `6b936c1` | feat(lich-cua-toi): thêm ô tìm theo nội dung | `src/MyBookings.jsx` |
| `d9299a0` | docs: bàn giao việc 2 và việc 3 | `docs/handoff.md` |

**Ảnh trong `evidence/`:**
- `viec1-0`: trước khi làm, chưa có ô tìm.
- `viec1-1` → `viec1-9`: từng ca tìm, đổi giờ và hủy khi đang lọc.
- `viec1-hoiquy-*`: các màn cũ sau khi làm.
- `git-log.png`: lịch sử commit.

**Chưa kiểm:** giao diện trên điện thoại. Chưa push: repo mới chưa có remote.
