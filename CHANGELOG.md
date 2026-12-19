# Changelog

Các thay đổi đáng kể của Lucent theo từng bản phát hành. Định dạng theo [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), version theo [SemVer](https://semver.org/). Version nằm ở file [VERSION](VERSION); mỗi bản phát hành có git tag `vX.Y.Z`.

## [Chưa phát hành]

## [1.1.0] - 2026-12-19

### Thêm
- Che thông báo nhóm ("đã rời khỏi nhóm", "được thêm vào nhóm"…) trong khung chat, kể cả nền viên thuốc.
- Che sticker tự tạo từ ảnh (iPhone) khi bật "Ảnh / album".
- Che tên người gửi, nội dung và avatar tin nhắn trong kết quả tìm kiếm (tìm toàn cục và tìm trong hội thoại), theo ba mục "Tin nhắn", "Tên", "Ảnh đại diện" của danh sách hội thoại.
- Windows: chạy được trên Zalo 26.12+ có kiểm tra toàn vẹn asar, bằng cách móc vào `app.asar.unpacked`.
- Mục "Kiểm tra cập nhật" trong menu bánh răng của Zalo (macOS) và `update.sh`.
- macOS: ký Zalo bằng chứng chỉ tự ký ổn định (`mac-cert.sh`) để quyền và danh sách Focus không bị reset sau mỗi lần cài.
- Pet Bò Sữa.

### Đổi
- Zalo 26.12+ (mọi hệ điều hành) đã có sẵn sao chép chữ từ ảnh nên Lucent không nạp module OCR, không biên dịch helper OCR và ẩn mục OCR trong menu. Zalo cũ hơn vẫn dùng OCR của Lucent.

### Sửa
- Zalo 26.12 không khởi động được khi đặt `js-flags`: bỏ cài đặt này.
- Trình xem ảnh trống khi bật giảm tải: không giảm tải cửa sổ xem ảnh, và nhả cửa sổ chính khi đang mở trình xem.
- Bỏ qua file hook không có trong bản Zalo hiện tại và ghi log lỗi hook.

## [1.0.0] - 2026-11-04

Bản nền tảng, gom toàn bộ giai đoạn phát triển đầu (từ 2026-10-14):

- Giao diện kính mờ cho Zalo PC (macOS, Windows, Linux), nhiều theme, sáng/tối, chọn theme bằng thẻ xem trước.
- Che nội dung kiểu ZaDark: danh sách hội thoại, khung chat, ảnh, thẻ, QR, vị trí, tin ghim, tin hệ thống.
- OCR chọn chữ trên ảnh trong trình xem ảnh; dịch tin nhắn và dịch trực tiếp khi soạn tin; kéo file ra ngoài chat; xem album theo dải ngang; phím tắt.
- Pet (Mập, Luffy Gear 5, Bò Sữa…), tuỳ chọn hiệu năng và thông báo.
