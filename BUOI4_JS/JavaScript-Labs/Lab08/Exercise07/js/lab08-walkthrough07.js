/* Exercise 8.7 - Arrays */

// bước 2: tạo mảng các ngày từ thứ Hai đến thứ Sáu
var daysOfWeek = new Array("Mon", "Tues", "Wed", "Thur", "Fri");
//document.write(daysOfWeek + "<br>");

// bước 3: push() thêm phần tử vào CUỐI mảng
daysOfWeek.push("Sat");
//document.write(daysOfWeek + "<br/>");

// bước 4: unshift() thêm phần tử vào ĐẦU mảng
daysOfWeek.unshift("Sun");
//document.write(daysOfWeek + "<br/>");   // bước 5: đã comment lại

// bước 6-7: duyệt mảng để in hàng tiêu đề của bảng
document.write("<table border=1>");
document.write("<tr>");
var day;
for (var i = 0; i < daysOfWeek.length; i++) {
   // tên ngày dài hơn 3 ký tự (Tues, Thur) được in nghiêng màu đỏ
   if (daysOfWeek[i].length < 4)
      day = daysOfWeek[i];
   else
      day = "<em>" + daysOfWeek[i] + "</em>";

   document.write("<th>" + day + "</th>");
}
document.write("</tr>");

// bước 8: in các ngày 1..30, giả sử ngày 1 rơi vào Chủ nhật
var daysInMonth = 30;
var dayNumber = 1;
while (dayNumber <= daysInMonth) {
   document.write("<tr>");
   for (var col = 0; col < daysOfWeek.length; col++) {
      if (dayNumber <= daysInMonth) {
         document.write("<td>" + dayNumber + "</td>");
      } else {
         document.write("<td></td>");     // ô trống ở cuối tuần cuối cùng
      }
      dayNumber++;
   }
   document.write("</tr>");
}
document.write("</table>");
