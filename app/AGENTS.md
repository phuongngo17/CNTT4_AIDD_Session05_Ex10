# AGENTS.md — quy ước cho starter-booking-app
1. Chữ trên giao diện và thông báo lỗi viết tiếng Việt có dấu.
2. Ngày hiển thị dạng `Thứ Hai, 14/12`, giờ dạng `09:00–10:00` (gạch dài `–`), giống màn "Lịch của tôi".
3. Màn nào tải dữ liệu cũng có đủ 3 trạng thái: đang tải (`.status-text`), lỗi (`.error-text`), rỗng (`.empty-state` kèm lời nhắn).
4. Phòng, lịch, người đặt chỉ lấy từ `/api/...`; không hardcode tên phòng hay lịch trong `src/`.
5. Lịch đã hủy (`cancelled_at` khác NULL) không bao giờ hiện trên giao diện.
6. Danh sách lịch xếp tăng dần theo ngày, cùng ngày thì theo giờ bắt đầu.
7. Chỉ dùng class và biến màu có sẵn trong `src/styles.css`; không thêm dependency, thư viện UI hay CSS framework.
8. Màn mới phải có mục trong `TITLES` và một nút `nav-btn` trên thanh điều hướng ở `src/main.jsx`.
9. Thêm API thì chỉ thêm mới; không đổi đường dẫn, tham số hay dạng dữ liệu trả về của endpoint đang có.
10. Người dùng hiện tại cố định là `Nam` (chưa có đăng nhập); không tự thêm đăng nhập hay phân quyền.
11. Màn chỉ để xem thì không có nút sửa/hủy/đặt và không gửi request nào ngoài GET.
12. Chỉ báo xong khi đã chạy server + web, bấm thử màn mới và mở lại cả ba màn cũ; "build thành công" chưa đủ.
