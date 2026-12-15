# Bàn giao – Bài thực hành Advance Front-end

> File này ghi lại lịch sử làm việc với Claude Code để tiếp tục trên máy khác.
> Khi mở lại trên máy mới, chỉ cần nói với Claude: **"Đọc file bàn giao.md rồi làm tiếp"**.

- **Ngày làm:** 13/12/2026
- **Môn:** Phát triển ứng dụng Web/TMĐT (UEH)
- **Thư mục:** `G:\My Drive\UEH\PHAT TRIEN UNG DUNG\Advance Font-end` (Google Drive nên đồng bộ sang máy khác được)

---

## 1. Yêu cầu ban đầu của mình

> "Với vai trò là một sinh viên đang học môn phát triển ứng dụng thương mại điện tử. Áp dụng vào tình huống thực tế. Nội dung tại file pdf: Hoàn thiện bài e-commerce, Jquery cho trang LMS-Ueh, Hoàn thiện game Flappy Bird.
> Lưu ý: sử dụng những từ ngữ, ngôn ngữ phù hợp với sinh viên, không quá chuyên sâu trình độ cao."

### Đề bài (tóm tắt từ `BaiThucHanh_Responsive_JQuery.pdf`)

**Bài 1 – E-commerce**
- Làm theo file hướng dẫn trên Google Drive của thầy (link riêng tư, Claude **không mở được**).
- Tự chọn 1 loại hình kinh doanh, thay nội dung tương ứng.
- Dùng thư viện xZoom (https://payalord.github.io/xZoom/) để hiển thị, chọn và zoom ảnh.
- Dùng Progress bar của Bootstrap 3.4 để làm trạng thái kho.
- Hiện % giảm giá ở góc trên bên trái, New / Best seller ở góc phải.
- Dùng bootstrap-star-rating (kartik-v) thay tất cả glyphicon-star.

**Bài 2 – jQuery LMS**, dựa trên đoạn code mẫu `$(".modtype_assign").each(...)`:
- In ra bài nộp thứ 5 trên trang LMS của môn học.
- Hiển thị tất cả chủ đề. Với mỗi chủ đề cho biết có bài tập không và deadline ngày nào. Ví dụ: "Tài liệu tham khảo" không có bài tập.

**Bài 3 – Flappy Bird**, theo hướng dẫn freetuts.net:
- Đổi hình ống khói và Bird theo cá nhân.
- Hiện Level ở góc trên bên trái.
- 5 điểm lên Level 2, 20 điểm lên Level 3, 40 điểm lên Level 4, 50 điểm thì dừng game và báo chiến thắng.
- Interval: L1 = 40, L2 = 30, L3 = 25, L4 = 20.
- Thay mousedown bằng keydown phím mũi tên xuống.
- Nâng cao (+1 điểm phát biểu): sửa cho game chơi mượt hơn, đề xuất tính năng khác.

---

## 2. Đã làm xong

### Cấu trúc thư mục
```
Advance Font-end/
├── BaiThucHanh_Responsive_JQuery.pdf   (đề bài)
├── README.md                           (báo cáo: giải thích + áp dụng thực tế)
├── bàn giao.md                         (file này)
├── Bai1_Ecommerce/
│   ├── index.html, detail.html
│   ├── css/style.css
│   ├── js/data.js      ← dữ liệu sản phẩm, đổi sản phẩm thì sửa ở đây
│   ├── js/main.js      ← hàm dùng chung: nhãn, progress kho, sao, giỏ hàng
│   ├── js/index.js, js/detail.js
│   └── images/sp1_1.svg … sp6_4.svg   (6 sản phẩm × 4 ảnh, hình minh họa)
├── Bai2_jQuery_LMS/
│   ├── lms_script.js   ← dán vào Console trên trang môn học LMS
│   └── demo_lms.html   ← trang giả lập Moodle để test
└── Bai3_FlappyBird/
    ├── index.html, css/style.css, js/script.js
    └── images/bird.svg, pencil-body.svg, pencil-cap.svg, bg.svg
```

### Bài 1 – Shop giày "UEH Sneaker"
- Thư viện dùng (CDN jsdelivr): Bootstrap 3.4.1, jQuery 1.12.4, xzoom 1.0.15, bootstrap-star-rating 4.1.2 (theme `krajee-svg`).
- Trang chủ có:
  - Banner.
  - Lọc theo danh mục, tìm kiếm (sự kiện `input`), sắp xếp.
  - Thẻ sản phẩm gồm nhãn %, New/Best seller, sao, giá và progress kho.
- Progress kho đổi màu theo % còn lại: trên 50% xanh, 20–50% vàng, dưới 20% đỏ. Còn 0 thì báo "Hết hàng" và khóa nút mua.
- Trang chi tiết có:
  - xZoom: phóng to bên phải trên máy tính, phóng to bên trong ảnh trên điện thoại.
  - Chọn size, chỉnh số lượng (không vượt tồn kho).
  - Form đánh giá có chấm sao, mục sản phẩm liên quan.
- Giỏ hàng lưu bằng `localStorage`, hiện trong modal, có xóa món và thanh toán demo.

### Bài 2 – jQuery LMS
- Giữ đoạn code gốc của thầy. Có hàm bỏ chữ ẩn `.accesshide` trong `.instancename`.
- **Yêu cầu 1:** `$(".modtype_assign").eq(4)`. In tên bài, chủ đề và link, đồng thời tô cam và cuộn tới bài đó.
- **Yêu cầu 2:**
  - Duyệt `li.section`, tên chủ đề lấy từ `.sectionname`.
  - Deadline đọc trong `.activity-dates` ("Đến hạn: …").
  - Nếu trang không hiện deadline thì `$.get()` trang bài tập và đọc dòng "Hạn chót / Due date".
  - In từng dòng ra Console, sau đó in thêm `console.table`.
- Nếu trang chưa có jQuery thì script tự tải jQuery về.

### Bài 3 – Flappy UEH
- Hình cá nhân: chim đội mũ tốt nghiệp, ống khói là cây bút chì, nền có tòa nhà UEH.
- Mảng `LEVELS` chứa điểm cần đạt và interval. Khi lên level thì `clearInterval` rồi `setInterval` lại. Đủ 50 điểm thì hiện màn hình chiến thắng.
- Điều khiển bằng phím `ArrowDown` (có `preventDefault`), thay cho mousedown.
- Phần nâng cao:
  - Sửa lỗi `clearInterval(playGame())` của bài gốc.
  - Chế độ "mượt": có trọng lực và vận tốc, khe hở 170px, ống chậm hơn, khung va chạm nới 6px, chạm trần không chết.
  - Có checkbox để chuyển về chế độ classic giống bài gốc.
  - Kỷ lục lưu bằng `localStorage`, phím P tạm dừng, Enter chơi lại, M tắt/bật âm thanh (Web Audio), chữ "LEVEL UP!", nút cảm ứng cho điện thoại.

### Đã kiểm tra
Đã chạy bằng Playwright (Python) + Chrome headless:
- **Bài 1:** hiện đủ 6 sản phẩm với sao, nhãn và progress. Thêm vào giỏ, tìm kiếm, xZoom và đổi ảnh đều chạy đúng. Trên màn hình 390px không bị cuộn ngang.
- **Bài 2:** trang demo in đúng bài thứ 5 ("Bài tập 5 - jQuery đọc dữ liệu LMS") và đúng danh sách chủ đề kèm deadline.
- **Bài 3:** bot tự chơi đạt 7 điểm, lên Level 2.
- Không có lỗi trong Console.
- Script test nằm trong thư mục tạm của máy cũ, **không mang theo** được. Cần thì viết lại.

---

## 3. Còn tồn đọng / việc nên làm tiếp

- [ ] **Chạy `lms_script.js` trên LMS thật** (lms.ueh.edu.vn). Mới test trên trang giả lập. Nếu không ra kết quả, Inspect để xem class thật của Moodle UEH (`li.section`, `.sectionname`, `.modtype_assign`, `.activity-dates`) rồi sửa selector.
- [ ] **So lại với file hướng dẫn e-commerce trên Drive của thầy.** Claude không mở được link đó, nên trang được dựng theo cấu trúc riêng.
- [ ] **Thay ảnh sản phẩm thật** vào `Bai1_Ecommerce/images/`, giữ nguyên tên file. Hiện ảnh chỉ là SVG minh họa bằng emoji.
- [ ] **Tự chơi Flappy Bird tới 50 điểm** để xem Level 3, Level 4 và màn hình chiến thắng. Bot mới test tới Level 2.
- [ ] (Tùy chọn) Đổi thông tin cá nhân như tên shop, địa chỉ, số điện thoại trong footer.
- [ ] (Tùy chọn) Làm slide thuyết trình hoặc file Word nộp bài dựa trên `README.md`.

---

## 4. Ghi chú cho Claude ở máy mới

- Người dùng là **sinh viên**. Viết giải thích bằng **tiếng Việt, ngôn ngữ đơn giản**, không quá chuyên sâu.
- Thư mục không phải git repo.
- Máy cũ không có Node.js. Có Python với `playwright` và `PyMuPDF (fitz)`, cùng Chrome.
- Khi đọc PDF bằng Python trên Windows, cần thêm `sys.stdout.reconfigure(encoding='utf-8')` để không lỗi font tiếng Việt.
- Các trang mở trực tiếp bằng `file://`, không cần server. Cần có mạng để tải thư viện CDN.
