# JavaScript Labs – Lab 08, Lab 09, Lab 10

## 1. Thông tin sinh viên
- Họ và tên: Mai Hải Sơn
- MSSV: 87243020286
- Lớp học phần: 26C3INF50902701
- GitHub: https://github.com/haisonmai247-coder

## 2. Mục tiêu
- Lab 08: nắm cú pháp JavaScript, cách nhúng script vào trang, mảng, hàm, đối tượng và dùng Console.
- Lab 09: chọn và thay đổi phần tử bằng DOM, xử lý sự kiện, làm việc với form, kiểm tra dữ liệu và gỡ lỗi sự kiện.
- Lab 10: dùng jQuery để chọn phần tử, xử lý sự kiện, chèn phần tử, tạo hiệu ứng và gửi GET request.

## 3. Cấu trúc thư mục
```
JavaScript-Labs/
├── index.html          Trang chủ: thông tin cá nhân, giới thiệu, liên kết 3 Lab, đã học, tự đánh giá
├── README.md
├── css/
│   ├── style.css       CSS của trang chủ và 3 trang Lab
│   └── lab-bar.css     Thanh điều hướng nhỏ ở đầu mỗi trang Exercise
├── js/main.js          Menu điện thoại, tab "Đã học", khung console, nút lên đầu trang
├── images/avatar.svg
├── Lab08/
│   ├── index.html      Danh sách Exercise của Lab 08
│   ├── css/ flags/ images/          Tài nguyên dùng chung của Lab 08
│   ├── Exercise01/ … Exercise11/    Mỗi thư mục: index.html (+ js/ hoặc hello.js)
│   └── Project/        Bài tổng hợp (exercise.html của bộ đề)
├── Lab09/
│   ├── index.html
│   ├── css/ images/
│   └── Exercise01/ … Exercise08/    Mỗi thư mục: index.html + js/lab09-walkthroughNN.js
└── Lab10/
    ├── index.html
    ├── css/ images/
    ├── js/jquery-3.1.1.min.js       Bản jQuery dự phòng khi không tải được CDN
    ├── data/cities.json             Bản sao dữ liệu web service cho Exercise 10.9, 10.10
    └── Exercise01/ … Exercise10/    Mỗi thư mục: index.html + js/lab10-walkthroughNN.js
```

## 4. Nội dung từng Lab
| Lab | Số bài | Exercise |
|---|---|---|
| [Lab 08](Lab08/index.html) – JavaScript 1: Language Foundations | 12 | [8.1](Lab08/Exercise01/index.html) Enabling/Disabling JavaScript, [8.2](Lab08/Exercise02/index.html) Embedded JavaScript, [8.3](Lab08/Exercise03/index.html) External JavaScript, [8.4](Lab08/Exercise04/index.html) Using noscript, [8.5](Lab08/Exercise05/index.html) Using the Browser Console, [8.6](Lab08/Exercise06/index.html) Using Built-in JavaScript Objects, [8.7](Lab08/Exercise07/index.html) Arrays, [8.8](Lab08/Exercise08/index.html) JavaScript Functions, [8.9](Lab08/Exercise09/index.html) Functions as Objects, [8.10](Lab08/Exercise10/index.html) Creating JavaScript Objects, [8.11](Lab08/Exercise11/index.html) Arrays of Objects, [8.P](Lab08/Project/index.html) Travel Posts (exercise.html) |
| [Lab 09](Lab09/index.html) – JavaScript 2: DOM and Events | 8 | [9.1](Lab09/Exercise01/index.html) Basic DOM Selection, [9.2](Lab09/Exercise02/index.html) DOM Family Relations, [9.3](Lab09/Exercise03/index.html) Modifying the DOM, [9.4](Lab09/Exercise04/index.html) Simple Event Handling, [9.5](Lab09/Exercise05/index.html) Responding to Load Events, [9.6](Lab09/Exercise06/index.html) Debugging Events, [9.7](Lab09/Exercise07/index.html) Working with Forms, [9.8](Lab09/Exercise08/index.html) Form Validation |
| [Lab 10](Lab10/index.html) – JavaScript 3: jQuery | 10 | [10.1](Lab10/Exercise01/index.html) Set Up jQuery, [10.2](Lab10/Exercise02/index.html) Basic Selectors, [10.3](Lab10/Exercise03/index.html) Advanced Selectors, [10.4](Lab10/Exercise04/index.html) jQuery Listeners, [10.5](Lab10/Exercise05/index.html) Inserting DOM Elements, [10.6](Lab10/Exercise06/index.html) Simple jQuery Animation, [10.7](Lab10/Exercise07/index.html) More jQuery Animation, [10.8](Lab10/Exercise08/index.html) Complex Animations, [10.9](Lab10/Exercise09/index.html) GET Requests, [10.10](Lab10/Exercise10/index.html) jqXHR Handling |

## 5. GitHub Pages
- Trang chủ: https://haisonmai247-coder.github.io/CLASS/BUOI4_JS/JavaScript-Labs/
- Lab 08: https://haisonmai247-coder.github.io/CLASS/BUOI4_JS/JavaScript-Labs/Lab08/
- Lab 09: https://haisonmai247-coder.github.io/CLASS/BUOI4_JS/JavaScript-Labs/Lab09/
- Lab 10: https://haisonmai247-coder.github.io/CLASS/BUOI4_JS/JavaScript-Labs/Lab10/

## 6. Hướng dẫn truy cập và kiểm tra
1. Mở trang chủ trên GitHub Pages, chọn **Lab 08**, **Lab 09** hoặc **Lab 10**.
2. Ở trang mỗi Lab, chọn một Exercise. Đầu mỗi trang Exercise có thanh điều hướng để quay lại Lab hoặc trang chủ, kèm dòng gợi ý cách thử.
3. Một số bài cần mở DevTools (`F12`):
   - 8.5, 8.8, 9.2: xem tab **Console**.
   - 9.6: tab **Sources**, đặt breakpoint ở dòng `alert`.
   - 8.1: tắt JavaScript trong cài đặt trình duyệt rồi tải lại trang.
4. Bài 8.2, 8.3, 9.5, 9.6 và 10.10 (nút "Thử lỗi") có hộp thoại `alert`, bấm OK để tiếp tục.
5. Chạy trên máy: mở `index.html` bằng trình duyệt. Lab 10 cần Internet để tải jQuery từ CDN (nếu không có sẽ dùng bản trong `Lab10/js`). Bài 10.9 và 10.10 trên máy gọi web service http của đề; trên GitHub Pages (https) dùng `Lab10/data/cities.json`.
