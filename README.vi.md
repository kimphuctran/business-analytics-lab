# Phòng thực hành phân tích kinh doanh

[English](README.md) · [Français](README.fr.md) · [Nederlands](README.nl.md) · **Tiếng Việt**

**Học phần** Business Analytics (BA) · **Giảng viên** Kim-Phuc Tran · ENSAIT – Université de Lille, Pháp

Sinh viên kết hợp phân tích mô tả, dự báo và đề xuất hành động để ra quyết định quản trị trong ngành dệt may, bán lẻ thời trang và chuỗi cung ứng công nghiệp.

[Mở phòng thực hành](https://kimphuctran.github.io/business-analytics-lab/?lang=vi). Để dùng ngoại tuyến, tải kho hoặc tệp `index.html` rồi mở trong trình duyệt hiện đại. Không cần máy chủ hay thư viện ngoài.

![Hiệu quả bán lẻ](assets/performance.jpg)

[Dự báo](assets/forecasting.jpg) · [Tồn kho](assets/inventory.jpg) · [Giao diện di động](assets/mobile.jpg)

## Sáu bài thực hành

| Chủ đề | Câu hỏi quản trị | Phương pháp |
|---|---|---|
| Hiệu quả | Sản phẩm và kênh nào tạo ra giá trị? | KPI, số dư đảm phí và xu hướng |
| Dự báo | Lập kế hoạch theo mức nhu cầu nào? | Đánh giá cuốn chiếu, trung bình trượt, dự báo đơn giản theo mùa và xu hướng tuyến tính |
| Khách hàng | Chọn hành động nào cho từng khách hàng? | Phân khúc theo quy tắc RFM |
| Giá | Mức giá nào cân bằng doanh thu và lợi nhuận? | Kịch bản độ co giãn không đổi và phân tích số dư đảm phí |
| Tồn kho | Cân bằng mức sẵn có và chi phí ra sao? | Mô phỏng nhu cầu với hạt giống cố định và bổ sung theo vị thế tồn kho |
| Nhà cung cấp | Chi phí, chất lượng và giao hàng ảnh hưởng thế nào đến lựa chọn? | Phân tích đa tiêu chí có trọng số và độ nhạy |

Thay đổi giả định, đọc các chỉ số và đồ thị được tính lại, thảo luận và xuất CSV. Xem bài tập và công thức trong `docs/student-guide.md`. Toàn bộ dữ liệu phục vụ giảng dạy đều là giả lập.

**Kim-Phuc Tran**, Maître de Conférences HDR, ENSAIT – Université de Lille.

## Kiểm tra

Chạy `node tests/models.test.js` với Node.js từ phiên bản 18. Các mô phỏng dùng hạt giống cố định. Kiểm tra ban đầu trên sáu thẻ, thao tác chỉnh tham số, đặt lại, tải CSV và màn hình rộng 390 px không ghi nhận lỗi JavaScript. Ảnh chụp từ ứng dụng thực. Các mô hình giản lược dùng để minh họa, không quy định thời lượng hay hình thức đánh giá.
