# PRE-TEST E1 — REACT NATIVE (E1-A)

- Mã sinh viên: CDCNTT18B16
- Mã lớp: CDCNTT18B
- Ngày thực hiện: 2026-12-03
- Môi trường: Expo Snack
- Hình thức: Open-book / No-AI; 45 phút; 100 điểm
- Giáo trình tham khảo: https://hoctructuyencntt.github.io/ltdd.html#bai-0
- Cam kết không dùng AI: Đã xác nhận

## PHẦN 1 — PHÂN TÍCH YÊU CẦU (20 ĐIỂM)

### 1.1. Đầu vào và kết quả hiển thị

Dữ liệu đầu vào : Nội dung do mình nhập vào ô nhập liệu
Kết quả hiển thị : Giao diện gồm ô nhập nội dung, nút Lưu, nút Xóa và phần hiển thị nội dung đã lưu. Chưa có nội dung thì hiển thị “Chưa lưu nội dung”

### 1.2. Các state và vai trò

inputText: Dùng để lưu nội dung khi mình đang nhập vào ô nhập liệu
savedText: Dùng để lưu và hiển thị nội dung khi mình đã nhấn nút Lưu

### 1.3. Luồng nhập / Lưu / Xóa

Khi nhập: Nhập nội dung vào ô TextInput, ứng dụng cập nhật nội dung vào state inputText
Khi nhấn Lưu: Ứng dụng lấy nội dung đã nhập, dùng trim() để loại bỏ khoảng trắng ở đầu và cuối. Nếu nội dung không rỗng thì lưu và hiển thị kết quả. Nếu nội dung rỗng thì giữ nguyên kết quả cũ
Khi nhấn Xóa: Ứng dụng xóa nội dung trong ô nhập và đưa kết quả hiển thị về trạng thái ban đầu là “Chưa lưu nội dung”

### 1.4. Đầu vào không hợp lệ và cách xử lý

Tình huống: Người dùng không nhập nội dung hoặc chỉ nhập khoảng trắng rồi nhấn nút Lưu
Cách xử lý: Sử dụng trim() để loại bỏ khoảng trắng ở đầu và cuối. Nội dung sau khi xử lý vẫn rỗng thì không lưu và giữ nguyên kết quả cũ

## PHẦN 2 — LẬP TRÌNH (35 ĐIỂM)

- Mã nguồn React Native: xem `App.js` cùng repository
- Link Expo Snack (nếu có): https://snack.expo.dev/@lengockhoi0601/ghi-chu-nhanh

### Ghi chú triển khai

[Chưa trả lời]

## PHẦN 3 — PHÁT HIỆN VÀ SỬA LỖI (25 ĐIỂM)

### 3.1. Dòng / biểu thức lỗi

<Button title="Tăng" onPress={increase()} />

### 3.2. Nguyên nhân và hiện tượng có thể xảy ra

Khi viết increase(), hàm được gọi ngay khi component hiển thị thay vì chờ người dùng nhấn nút Tăng.
Điều này có thể làm count tăng liên tục, gây lỗi cập nhật và khiến ứng dụng không hoạt động đúng

### 3.3. Cách sửa

<Button title="Tăng" onPress={increase} />

## PHẦN 4 — KIỂM THỬ (20 ĐIỂM)

### T1 — Dữ liệu hợp lệ

**Dữ liệu/trạng thái ban đầu:**

Ô nhập đang trống, kết quả hiển thị “Chưa lưu nội dung”

**Hành động:**

Nhập nội dung Xin chào vào ô nhập, sau đó nhấn nút Lưu

**Kết quả mong đợi:**

Ứng dụng hiển thị “Nội dung đã lưu: Xin chào”

**Kết quả quan sát:**

Sau khi nhập Xin chào và nhấn nút Lưu, ứng dụng hiển thị “Nội dung đã lưu: Xin chào”

**Kết luận:** Đạt — đã kiểm chứng

### T2 — Chuỗi rỗng

**Dữ liệu/trạng thái ban đầu:**

Ô nhập đang trống, kết quả hiển thị “Chưa lưu nội dung”.

**Hành động:**

Không nhập nội dung, nhấn nút Lưu.

**Kết quả mong đợi:**

Ứng dụng không lưu nội dung và vẫn hiển thị “Chưa lưu nội dung”

**Kết quả quan sát:**

Sau khi nhấn Lưu, ứng dụng không thay đổi kết quả, vẫn hiển thị “Chưa lưu nội dung”

**Kết luận:** Đạt — đã kiểm chứng

### T3 — Chỉ có khoảng trắng

**Dữ liệu/trạng thái ban đầu:**

Ô nhập đang trống, kết quả hiển thị “Chưa lưu nội dung”

**Hành động:**

Nhập một vài dấu cách vào ô nhập rồi nhấn nút Lưu

**Kết quả mong đợi:**

Ứng dụng không lưu nội dung và vẫn hiển thị “Chưa lưu nội dung”

**Kết quả quan sát:**

Chưa kiểm chứng

**Kết luận:** Chưa kiểm chứng

### T4 — Xóa

**Dữ liệu/trạng thái ban đầu:**

Ô nhập có nội dung Xin chào, kết quả hiển thị “Nội dung đã lưu: Xin chào”

**Hành động:**

Nhấn nút Xóa

**Kết quả mong đợi:**

Ô nhập được xóa hết nội dung và kết quả hiển thị trở về “Chưa lưu nội dung”

**Kết quả quan sát:**

Sau khi nhấn Xóa, nội dung trong ô nhập được xóa, kết quả trở về “Chưa lưu nội dung”

**Kết luận:** Đạt — đã kiểm chứng

## THÔNG TIN NỘP BÀI

- GitHub repository: https://github.com/lengockhoi-0601/react-native-pretest
- Commit khi hết giờ: [Chưa trả lời]
- Đã đưa App.js: Có
- Đã đưa TRA_LOI.md: Có
- Đã bổ sung README.md: Có

> Lưu ý: ghi rõ "Chưa kiểm chứng" nếu chưa thực hiện ca kiểm thử thực tế.
