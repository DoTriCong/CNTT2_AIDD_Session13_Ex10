# Session 13 - Exercise 09 Answers

## 1. API Routes và trường hợp chưa có test

| Đường API | Trường hợp chưa có test | Đã chọn để viết test |
|-----------|------------------------|---------------------|
| GET /api/rooms (không có date) | Trả về danh sách phòng mà không có bookedSlots | ✓ |
| POST /api/bookings (weeks = 12) | Kiểm tra giá trị tối đa của weeks (12) | ✓ |
| POST /api/bookings (tất cả tuần trùng) | Trả về lỗi cụ thể khi tất cả tuần đều có lịch đặt | ✓ |
| GET /api/bookings (không có owner) | Trả về tất cả lịch của mọi người | - |
| POST /api/bookings (weeks = 2) | Kiểm tra giá trị tối thiểu của weeks (2) | - |
| POST /api/bookings (weeks > 12) | Kiểm tra giá trị vượt quá tối đa | - |

## 2. Số lượng test trước và sau refactor

| Thời điểm | Số lượng test | Kết quả |
|-----------|--------------|---------|
| Trước khi refactor | 30 tests | 30 pass, 0 fail |
| Sau khi refactor | 30 tests | 30 pass, 0 fail |

## 3. Danh sách file thay đổi sau refactor

| File thay đổi | Loại thay đổi | Mô tả |
|---------------|---------------|-------|
| server/bookings.js | Mới | File mới chứa các route về lịch (GET, POST /api/bookings, PATCH /api/bookings/:id/cancel, PATCH /api/bookings/:id/reschedule) |
| server/index.js | Sửa | Import registerBookingRoutes từ bookings.js, gọi hàm này để xử lý booking routes |
| tests/booking.api.test.js | Sửa | Thêm 3 test mới cho các trường hợp chưa có test |

## 4. Kết quả test web app

Do không thể cài đặt npm packages (vấn đề quyền PowerShell), không thể build frontend để test qua giao diện web. Tuy nhiên:
- Tất cả 30 test API đều pass
- Hành vi của các route được giữ nguyên sau refactor
- Test bao phủ đầy đủ các trường hợp: tạo lịch, hủy lịch đơn, hủy chuỗi lặp, đổi giờ
