# AI Log - Session 13 Exercise 09

## Thông tin chung
- **Bài tập:** Tách phần lịch ra file riêng
- **Mục tiêu:** Bổ sung test giữ hành vi cho đường chưa có test, rồi refactor an toàn
- **Dự án:** starter-booking-app
- **Ngày thực hiện:** 30/12/2026

## Các bước thực hiện

### 1. Khám phá cấu trúc dự án và liệt kê API routes
- Đọc file `server/index.js` để hiểu cấu trúc hiện tại
- Xác định các API routes:
  - GET /api/health
  - GET /api/rooms (với/without date parameter)
  - GET /api/bookings (với/without owner parameter)
  - POST /api/bookings (single và recurring)
  - PATCH/POST /api/bookings/:id/cancel
  - PATCH /api/bookings/:id/reschedule
- Đọc file test hiện tại `tests/booking.api.test.js` và `tests/safety.api.test.js`

### 2. Xác định trường hợp chưa có test và chọn 3 trường hợp
Các trường hợp chưa có test:
- GET /api/rooms không có date parameter
- POST /api/bookings với weeks = 12 (giá trị tối đa)
- POST /api/bookings khi tất cả tuần đều có lịch đặt
- GET /api/bookings không có owner parameter
- POST /api/bookings với weeks = 2 (giá trị tối thiểu)
- POST /api/bookings với weeks > 12

Đã chọn:
1. GET /api/rooms không có date parameter
2. POST /api/bookings với weeks = 12
3. POST /api/bookings khi tất cả tuần đều có lịch đặt

### 3. Viết test cho 3 trường hợp đã chọn
Thêm 3 test mới vào `tests/booking.api.test.js`:
- `returns rooms without bookedSlots when no date parameter is provided`
- `accepts weeks = 12 (maximum valid) for recurring bookings`
- `returns specific error when all weeks in recurring booking have conflicts`

### 4. Commit test mới
- Chạy `node --test` để verify: 30 tests pass
- Commit với message: "Add tests for untested API cases: GET /api/rooms without date, weeks=12 max validation, all weeks conflict"

### 5. Refactor tách booking routes sang server/bookings.js
- Tạo file mới `server/bookings.js` chứa:
  - Hàm `registerBookingRoutes(request, response, url, send)` async
  - Xử lý: GET /api/bookings, POST /api/bookings, PATCH /api/bookings/:id/cancel, PATCH /api/bookings/:id/reschedule
  - Hàm trả về `true` nếu route được xử lý, `null` nếu không
- Sửa `server/index.js`:
  - Import `registerBookingRoutes` từ `./bookings.js`
  - Gọi `await registerBookingRoutes(request, response, url, send)` trong request handler
  - Giữ lại /api/health và /api/rooms routes trong index.js

### 6. Verify test sau refactor
- Chạy `node --test`: 30 tests pass (không đổi)
- Hành vi được giữ nguyên

### 7. So sánh số lượng test trước và sau
- Trước: 30 tests, 30 pass
- Sau: 30 tests, 30 pass
- Không có test nào bị hỏng

### 8. Liệt kê file thay đổi
- server/bookings.js (mới)
- server/index.js (sửa)
- tests/booking.api.test.js (sửa - thêm 3 test)

### 9. Test web app
- Không thể build frontend do vấn đề quyền PowerShell (npm script bị chặn)
- Tuy nhiên, tất cả API tests đều pass, đảm bảo hành vi backend được giữ nguyên

### 10. Tạo tài liệu
- Tạo `answers.md` với các bảng yêu cầu
- Tạo `ai-log.md` (file này)

## Kết quả
- Refactor thành công mà không làm hỏng test nào
- Code được tổ chức tốt hơn với booking routes tách riêng
- Test coverage được cải thiện với 3 test mới
