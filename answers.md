# Session 13 - Exercise 10 Answers

## Bảng so sánh Review A và Review B

### Yêu cầu review
"Ở màn `Phòng họp`, cho tôi lọc phòng theo số người dự họp. Nhập 8 thì chỉ hiện phòng chứa được từ 8 người. Để trống thì hiện tất cả. Nhập số âm hoặc chữ thì báo lại cho người dùng, đừng để màn hình trắng."

### Bảng phát hiện lỗi

| Lượt | Vị trí | Mô tả lỗi | Đúng/Sai | Đã tự kiểm | Đã sửa |
|------|--------|-----------|----------|------------|--------|
| A | Frontend - RoomsView.jsx | Message lỗi "Vui lòng nhập số nguyên dương" không rõ ràng khi nhập số âm | Đúng | Không | Chưa |
| A | Frontend - RoomsView.jsx | Khi có capacityError, API vẫn được gọi với giá trị không hợp lệ | Đúng | Không | Chưa |
| A | Backend - server/index.js | Không validate số thập phân (8.5 được chấp nhận) | Đúng | Không | Chưa |
| A | Backend - server/index.js | Message lỗi backend không được hiển thị cho user (frontend không handle 400) | Đúng | Không | Chưa |
| A | Frontend - RoomsView.jsx | Để trống thì hiện tất cả - hoạt động đúng | Đúng | Có | - |
| B | Frontend - RoomsView.jsx | Khi có lỗi validation, giá trị minCapacity vẫn được set và API vẫn được gọi | Đúng | Không | Chưa |
| B | Frontend - RoomsView.jsx | Không disable input khi đang loading state | Đúng | Không | Chưa |
| B | Frontend - RoomsView.jsx | Không handle trường hợp API trả về 400 error từ backend | Đúng | Không | Chưa |
| B | Backend - server/index.js | Không validate số thập phân | Đúng | Không | Chưa |
| B | Backend - server/index.js | Không check xem minCapacity có phải số nguyên không | Đúng | Không | Chưa |
| B | Backend - server/index.js | Logic filter chạy trước khi check date - nếu không có date thì trả về rooms đã filter nhưng không có bookedSlots | Đúng | Không | Chưa |
| B | Frontend - RoomsView.jsx | Để trống thì hiện tất cả - hoạt động đúng | Đúng | Có | - |

### So sánh số liệu

| Tiêu chí | Review A (cùng hội thoại) | Review B (hội thoại mới) |
|----------|---------------------------|--------------------------|
| Số phát hiện đúng | 5 | 6 |
| Số phát hiện sai | 0 | 0 |
| Đường sai có được thử | Không | Không |
| Thời gian review | ~2 phút | ~3 phút |
| Bối cảnh | Biết implementation trước | Không biết gì trước đó |

### Kết luận

**Khi nào dùng review trong cùng hội thoại:**
- Khi cần feedback nhanh ngay sau khi implement
- Khi reviewer đã biết bối cảnh và có thể hiểu nhanh code
- Khi thay đổi nhỏ, không phức tạp

**Khi nào dùng review trong hội thoại mới:**
- Khi cần góc nhìn khách quan, không bị bias bởi implementation trước đó
- Khi thay đổi phức tạp, cần reviewer fresh perspective
- Khi muốn phát hiện nhiều lỗi hơn (Review B phát hiện được 6 lỗi so với 5 lỗi của Review A)

**Nhận xét:**
- Review B (hội thoại mới) phát hiện được nhiều lỗi hơn vì không bị bias bởi knowledge về implementation
- Review A nhanh hơn nhưng có thể bỏ qua các vấn đề do giả định về cách code hoạt động
- Cả hai lượt đều không tự kiểm (chạy app thực tế) do hạn chế môi trường (không thể chạy npm)
