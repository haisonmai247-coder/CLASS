// Exercise 8.5 - bước 4: cố tình viết sai tên đối tượng document.
// Trang không báo lỗi gì, dòng chữ đầu trang chỉ đơn giản là biến mất.
// Mở Console (F12) sẽ thấy: Uncaught ReferenceError: doccumment is not defined
doccumment.write("this text was written from JS");
var count = 1;
document.write(" Count = " + count);

count++;
var output = "<br>Count = " + count;
document.write(output);
