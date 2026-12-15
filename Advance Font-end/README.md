# Bài thực hành Advance Front-end

Môn: Phát triển ứng dụng Web/TMĐT

Gồm 3 bài, mỗi bài nằm trong một thư mục riêng:

```
Advance Font-end/
├── Bai1_Ecommerce/      → Trang bán giày "UEH Sneaker"
├── Bai2_jQuery_LMS/     → Script jQuery đọc bài tập trên LMS UEH
└── Bai3_FlappyBird/     → Game "Flappy UEH"
```

> **Cách chạy:** mở file `.html` bằng Chrome. 
---

## Bài 1 – Hoàn thiện trang E-commerce

### Loại hình kinh doanh em chọn
**Shop giày cho sinh viên – "UEH Sneaker"**: bán giày chạy bộ, sneaker, dép, giày công sở và giày trẻ em, giá phù hợp với sinh viên.

### Các file
| File | Nội dung |
|---|---|
| `index.html` | Trang chủ: banner, lọc theo danh mục, tìm kiếm, sắp xếp, danh sách sản phẩm |
| `detail.html` | Trang chi tiết: xem ảnh + zoom, chọn size, số lượng, đánh giá |
| `js/data.js` | Dữ liệu sản phẩm (muốn đổi sản phẩm thì chỉ cần sửa file này) |
| `js/main.js` | Các hàm dùng chung: nhãn giảm giá, thanh tồn kho, sao, giỏ hàng |
| `js/index.js`, `js/detail.js` | Code riêng của từng trang |
| `images/` | Hình sản phẩm (có thể thay bằng ảnh thật, giữ nguyên tên file) |

### Các yêu cầu của đề và cách em làm
| Yêu cầu | Cách làm |
|---|---|
| Chọn 1 loại hình kinh doanh, thay nội dung | Đổi toàn bộ sang shop giày: tên shop, banner, danh mục, sản phẩm, footer |
| Dùng **xZoom** để hiển thị, chọn và zoom ảnh | Trang chi tiết có 1 ảnh lớn + 4 ảnh nhỏ. Rê chuột lên ảnh lớn thì phóng to bên phải. Bấm ảnh nhỏ thì đổi ảnh lớn. Trên điện thoại, ảnh phóng to ngay bên trong khung ảnh (`position: "inside"`) |
| Dùng **Progress bar** của Bootstrap cho trạng thái kho | Tính `% = tồn kho / sức chứa`. Trên 50% thì thanh màu **xanh** (còn hàng). Từ 20–50% thì **vàng** (sắp hết). Dưới 20% thì **đỏ** (gần hết). Còn 0 thì báo "Hết hàng" và khóa nút mua |
| % giảm giá ở **góc trên bên trái**, New / Best seller ở **góc phải** | Dùng `position: absolute` cho `.badge-sale` (left) và `.badge-tag` (right) bên trong khung ảnh `position: relative` |
| Dùng **bootstrap-star-rating** thay cho glyphicon-star | Mọi chỗ hiện sao (thẻ sản phẩm, trang chi tiết, bình luận) đều dùng thẻ `<input>` + `.rating()`. Ô "Viết đánh giá" cho khách bấm chọn từ 1 đến 5 sao |

### Chức năng làm thêm
- Giỏ hàng lưu bằng `localStorage`, nên load lại trang không bị mất. Có thể xóa từng món và bấm thanh toán (demo).
- Lọc theo danh mục, tìm theo tên, sắp xếp theo giá hoặc số sao.
- Không cho chọn số lượng vượt quá số hàng còn trong kho.
- Giao diện responsive: điện thoại xem 1 cột, tablet 2 cột, máy tính 3 cột.

---

## Bài 2 – jQuery cho trang LMS UEH

### Các file
- `lms_script.js`: code chính, dán vào Console trên LMS thật.
- `demo_lms.html`: trang **giả lập** có cấu trúc HTML giống Moodle, để test khi không đăng nhập LMS.

### Cách chạy trên LMS thật
1. Đăng nhập **lms.ueh.edu.vn**, rồi mở trang chính của một môn học.
2. Nhấn **F12** và chọn tab **Console**.
3. Copy toàn bộ `lms_script.js`, dán vào rồi nhấn **Enter**. Nếu Chrome chặn dán, gõ `allow pasting` rồi nhấn Enter trước.

### Giải thích
LMS UEH dùng **Moodle**. Mỗi chủ đề là một thẻ `li.section`, tên chủ đề nằm trong `.sectionname`. Mỗi bài tập có class `.modtype_assign`, tên bài nằm trong `.instancename`.

**Yêu cầu 1 – In bài nộp thứ 5**
```js
var $fifth = $(".modtype_assign").eq(4);   // eq(4) vì jQuery đếm từ 0
console.log($fifth.find(".instancename").text());
```
Script còn tô màu cam bài thứ 5 trên trang và cuộn tới đó cho dễ thấy.

**Yêu cầu 2 – Liệt kê chủ đề, có bài tập không, deadline ngày nào**
- Duyệt từng chủ đề bằng `$("li.section").each(...)`.
- Trong mỗi chủ đề, đếm số `.modtype_assign`. Nếu bằng 0 thì in "không có bài tập", ví dụ chủ đề *Tài liệu tham khảo*.
- Deadline:
  - Moodle bản mới hiện sẵn dòng "Đến hạn: ..." ở khung `.activity-dates`, nên đọc trực tiếp.
  - Nếu trang không hiện deadline, script dùng `$.get()` mở trang chi tiết bài tập và đọc dòng "Hạn chót / Due date" trong bảng.
- Kết quả in từng dòng dễ đọc, sau đó in thêm bảng bằng `console.table()`.

Kết quả khi chạy trên trang demo:
```
📂 Tài liệu tham khảo  →  không có bài tập
📂 Chương 4: jQuery  →  📝 Bài tập 5 - jQuery đọc dữ liệu LMS  |  ⏰ Deadline: Chủ Nhật, 2 tháng 11 2025, 11:59 PM
```

---

## Bài 3 – Game Flappy Bird ("Flappy UEH")

Làm dựa trên hướng dẫn của freetuts.net, sau đó sửa và thêm chức năng.

### Các yêu cầu của đề
| Yêu cầu | Cách làm |
|---|---|
| Đổi hình ống khói và Bird theo cá nhân | Chim xanh **đội mũ tốt nghiệp** (`images/bird.svg`). Ống khói đổi thành **cây bút chì** có cục tẩy (`pencil-body.svg`, `pencil-cap.svg`). Nền trời có tòa nhà UEH (`bg.svg`) |
| Hiển thị Level ở góc trên bên trái | Thẻ `#level` dùng `position: absolute; top; left` |
| 5 điểm → Level 2, 20 → Level 3, 40 → Level 4, 50 → Chiến thắng | Mảng `LEVELS` chứa điểm cần đạt và interval. Mỗi lần cộng điểm, hàm `checkLevel()` kiểm tra lại level |
| Interval: L1 = 40, L2 = 30, L3 = 25, L4 = 20 | Khi lên level thì `clearInterval()` vòng lặp cũ rồi `setInterval()` lại với interval mới. Interval nhỏ hơn nên game chạy nhanh hơn |
| Thay mousedown bằng keydown phím **mũi tên xuống** | `$(document).on("keydown")` kiểm tra `e.key == "ArrowDown"`. Có thêm `preventDefault()` để trang không bị cuộn |

### Phần nâng cao: game chơi mượt hơn
Code gốc có mấy chỗ làm game khó chơi và bị lỗi:
1. **Lỗi dừng game:** code gốc gọi `clearInterval(playGame())`, tức là lại tạo thêm một vòng lặp mới, nên game không dừng hẳn. Em sửa thành lưu id vào biến `the_game` rồi `clearInterval(the_game)`.
2. **Chim di chuyển giật cục:** code gốc lúc nào cũng rơi đúng 10px, bay lên đúng 20px. Em thêm **trọng lực và vận tốc**: chim rơi nhanh dần đều, mỗi lần nhấn phím thì nhảy lên một cái. Chim cũng nghiêng đầu theo vận tốc nên nhìn tự nhiên hơn.
3. **Khó qua ống:** khe hở rộng hơn (170px thay vì 140px), ống chạy chậm hơn một chút, và khung va chạm được nới vài px nên đỡ "chết oan" khi chỉ chạm sát mép.
4. Chạm trần không bị thua nữa, chim chỉ bị chặn lại.

Ở màn hình bắt đầu có ô **"Chế độ mượt (nâng cao)"**. Bỏ chọn thì chơi giống bài gốc (giữ phím để bay), nên lúc thuyết trình có thể so sánh trước và sau.

### Đề xuất / tính năng thêm đã làm
- 🏆 **Kỷ lục** lưu bằng `localStorage`.
- ⏸ **Tạm dừng** bằng phím `P`, **chơi lại** bằng `Enter` mà không cần load lại trang.
- 🔊 **Âm thanh** khi nhảy, ghi điểm, lên level, thua hoặc thắng (dùng Web Audio, không cần file mp3). Phím `M` để tắt hoặc bật.
- ✨ Hiệu ứng chữ **"LEVEL UP!"** khi lên level.
- 📱 Nút **"Bay lên"** cho điện thoại, vì điện thoại không có phím mũi tên.

### Ý tưởng có thể phát triển thêm
- Hiện nhiều cặp ống cùng lúc, mỗi level đổi màu bút chì.
- Vật phẩm "khiên" giúp đỡ một lần va chạm.
- Bảng xếp hạng online (lưu điểm lên server, ví dụ Firebase).
- Chọn nhân vật (chim, máy bay giấy...).

---

## Áp dụng vào tình huống thực tế

**Bài 1 – E-commerce:** Các thành phần trong bài cũng có trên các sàn TMĐT thật như Shopee, Tiki hay trang của Nike, và có tác dụng tăng tỉ lệ khách mua hàng:
- **Zoom ảnh:** khách mua online không cầm được sản phẩm, nên ảnh rõ, phóng to được giúp họ tin tưởng hơn. Đặc biệt quan trọng với giày, quần áo, đồ điện tử.
- **Thanh tồn kho "Gần hết hàng":** tạo cảm giác khan hiếm, khiến khách quyết định mua nhanh hơn. Shop cũng tránh bán vượt số hàng đang có.
- **Nhãn -20%, New, Best seller:** giúp khách nhìn là thấy ngay món đang giảm giá hoặc bán chạy, giống chương trình khuyến mãi ngày 11/11, 12/12.
- **Đánh giá sao:** khách hay tin đánh giá của người mua trước hơn là lời quảng cáo của shop.
- Một cửa hàng nhỏ (shop giày, quán trà sữa, tiệm bánh...) có thể dùng trang này để bán online. Chỉ cần sửa `data.js` và thay ảnh thật.

**Bài 2 – jQuery LMS:** Đây là kỹ thuật **đọc dữ liệu từ trang web** (web scraping ở mức đơn giản). Ứng dụng thực tế:
- Sinh viên tự tổng hợp **danh sách deadline** của tất cả các môn, không cần bấm vào từng bài, nên tránh bị trễ hạn nộp.
- Có thể phát triển thành **tiện ích Chrome (extension)** nhắc deadline, hoặc xuất ra Excel / Google Calendar.
- Trong kinh doanh, kỹ thuật này dùng để **theo dõi giá đối thủ**: đọc giá sản phẩm trên các trang khác để so sánh. Khi dùng cần tôn trọng quy định của trang web.

**Bài 3 – Flappy Bird:** Game nhỏ được dùng nhiều trong **marketing (gamification)**:
- Mini game trên website hoặc app (như "Shopee Xu", "lắc xì") giúp giữ chân khách lâu hơn. Đạt điểm cao thì tặng mã giảm giá.
- Tính năng **level, kỷ lục, chiến thắng** chính là cách tạo động lực để người chơi quay lại.
- Có thể đổi hình chim và ống thành logo, sản phẩm của nhãn hàng để quảng bá thương hiệu, ví dụ chạy chương trình cho ngày hội tuyển sinh UEH.
