// define functions in this file
/* Exercise 8.8 - JavaScript functions */

// bước 8: biến này có phạm vi toàn cục (global scope)
var boxClass = 'movingDiv';

// bước 1: function outputBox() { document.write(...) }  -> tự in ra trang
// bước 4: hàm trả về chuỗi HTML thay vì tự in
// bước 6: thêm tham số num để tạo nhiều hộp khác nhau
function outputBox(num) {
   var box = "<div class='" + boxClass + "' id='div" + num + "'>";
   box += "This is div " + num;
   box += "</div>";
   return box;
}

// bước 10: cùng nội dung nhưng KHÔNG dùng var -> box bị biến thành biến toàn cục.
// Đây là lỗi hay gặp, nên luôn khai báo biến bằng var (hoặc let/const).
function outputBoxNoVar(num) {
   box = "<div class='" + boxClass + "' id='div" + num + "'>";
   box += "This is div " + num;
   box += "</div>";
   return box;
}
