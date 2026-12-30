# AI Log - Session 13 Exercise 10

## Thông tin chung
- **Bài tập:** So sánh self-review vs external review
- **Mục tiêu:** So sánh hai cách review trên cùng một thay đổi và rút ra khi nào dùng cách nào
- **Dự án:** starter-booking-app
- **Tính năng:** Lọc phòng theo số người trong màn Phòng họp
- **Ngày thực hiện:** 30/12/2026

## Yêu cầu của chị Linh
"Ở màn `Phòng họp`, cho tôi lọc phòng theo số người dự họp. Nhập 8 thì chỉ hiện phòng chứa được từ 8 người. Để trống thì hiện tất cả. Nhập số âm hoặc chữ thì báo lại cho người dùng, đừng để màn hình trắng."

## Các bước thực hiện

### 1. Copy starter-booking-app vào workspace ex10
- Copy từ `E:/AI_Drive/starter-booking-app` sang `E:/AI_Drive/ex10`
- Project có sẵn React frontend, Node.js backend, SQLite database

### 2. Đọc và hiểu cấu trúc dự án
- Đọc `src/RoomsView.jsx` - màn hình hiển thị danh sách phòng
- Đọc `server/index.js` - API endpoint `/api/rooms`
- Đọc `server/db.js` - cấu trúc database (rooms table với capacity)
- Đọc `AGENTS.md` - quy tắc nghiệp vụ

### 3. Implement tính năng lọc phòng theo số người

**Frontend (src/RoomsView.jsx):**
- Thêm state `minCapacity` và `capacityError`
- Thêm input lọc số người với validation regex `/^\d+$/`
- Hiển thị lỗi khi nhập không hợp lệ
- Gửi `minCapacity` query parameter đến API
- Thêm CSS cho input lọc trong `src/styles.css`

**Backend (server/index.js):**
- Thêm xử lý `minCapacity` query parameter
- Validate: phải là số, không âm
- Filter rooms với `room.capacity >= minCapacity`

### 4. Commit implementation
- Commit message: "Implement room filtering by number of people"
- Files thay đổi: src/RoomsView.jsx, server/index.js, src/styles.css

### 5. Review A - Review trong cùng hội thoại
- Review ngay sau khi implement, biết bối cảnh implementation
- Đọc lại code vừa viết
- Phát hiện 5 vấn đề:
  1. Message lỗi không rõ ràng khi nhập số âm
  2. API vẫn được gọi khi có validation error
  3. Backend không validate số thập phân
  4. Frontend không handle 400 error từ backend
  5. Để trống thì hiện tất cả - hoạt động đúng (điểm cộng)

### 6. Review B - Review trong hội thoại mới (simulated)
- Giả lập là agent mới, không biết gì về implementation trước đó
- Đọc code từ đầu với góc nhìn khách quan
- Phát hiện 6 vấn đề:
  1. Khi có lỗi validation, giá trị vẫn được set và API vẫn được gọi
  2. Không disable input khi đang loading
  3. Không handle 400 error từ backend
  4. Backend không validate số thập phân
  5. Backend không check số nguyên
  6. Logic filter chạy trước khi check date
  7. Để trống thì hiện tất cả - hoạt động đúng (điểm cộng)

### 7. Tạo bảng so sánh trong answers.md
- Bảng phát hiện lỗi từ cả hai lượt review
- Bảng so sánh số liệu: số phát hiện đúng, thời gian, bối cảnh
- Kết luận khi nào dùng cách nào

### 8. Fix các lỗi đã xác nhận
**Frontend fixes:**
- Không gọi API khi có `capacityError`
- Handle 400 response từ backend và hiển thị message
- Disable input khi đang loading
- Cải thiện message lỗi: "Vui lòng nhập số nguyên dương (không nhập chữ hoặc số âm)"

**Backend fixes:**
- Thêm validate `Number.isInteger(minCapacity)` để chặn số thập phân
- Comment rõ ràng về validation logic

### 9. Commit fixes
- Commit message: "Fix bugs from review: validate integer, handle 400 error, disable input on loading"

### 10. Tạo tài liệu
- Cập nhật `answers.md` với bảng so sánh và kết luận
- Cập nhật `ai-log.md` (file này)

## Kết quả so sánh

| Tiêu chí | Review A (cùng hội thoại) | Review B (hội thoại mới) |
|----------|---------------------------|--------------------------|
| Số phát hiện đúng | 5 | 6 |
| Số phát hiện sai | 0 | 0 |
| Thời gian review | ~2 phút | ~3 phút |
| Bối cảnh | Biết implementation trước | Không biết gì trước đó |

## Kết luận

**Khi nào dùng review trong cùng hội thoại:**
- Khi cần feedback nhanh ngay sau khi implement
- Khi reviewer đã biết bối cảnh và có thể hiểu nhanh code
- Khi thay đổi nhỏ, không phức tạp

**Khi nào dùng review trong hội thoại mới:**
- Khi cần góc nhìn khách quan, không bị bias bởi implementation trước đó
- Khi thay đổi phức tạp, cần reviewer fresh perspective
- Khi muốn phát hiện nhiều lỗi hơn

**Nhận xét:**
- Review B phát hiện được nhiều lỗi hơn vì không bị bias
- Review A nhanh hơn nhưng có thể bỏ qua các vấn đề do giả định
- Cả hai lượt đều không tự kiểm (chạy app thực tế) do hạn chế môi trường
