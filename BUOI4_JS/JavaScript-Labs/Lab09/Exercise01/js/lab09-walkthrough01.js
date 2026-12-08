/* Exercise 9.1 - Basic DOM selection */

// bước 2: chọn <textarea> theo id và gán giá trị
var msg = document.getElementById("msgArea");
msg.value = "here is some text";

// bước 3-4: đổi nội dung tiêu đề (bản rút gọn không cần biến tạm)
//var title = document.getElementById("pageTitle");
//title.innerHTML = "New Title";
document.getElementById("pageTitle").innerHTML = "Even newer title";

// bước 5-6: innerHTML trả về cả thẻ HTML, innerText chỉ trả về chữ
msg.value = document.getElementById("first").innerHTML;
msg.value = document.getElementById("first").innerText;

// bước 7: đọc thuộc tính class của textarea
msg.value = "My class is " + msg.getAttribute("class");

// bước 8: getElementsByTagName trả về một danh sách phần tử
var elem = document.getElementsByTagName("textarea");
elem[0].value = "selected by tag name";

// bước 9: nối nội dung của mọi thẻ <span> vào textarea
elem = document.getElementsByTagName("span");
for (var i = 0; i < elem.length; i++) {
   document.getElementById("msgArea").value += "\n" + elem[i].innerText;
}

// bước 10: chọn theo class
document.getElementById("msgArea").value = "";
var counts = document.getElementsByClassName("count-number");
for (i = 0; i < counts.length; i++) {
   document.getElementById("msgArea").value += "\n" + counts[i].innerText;
}

// bước 11: querySelector chỉ trả về phần tử khớp ĐẦU TIÊN
var ps = document.querySelector("#first p");
document.getElementById("msgArea").value = ps.innerHTML;

// bước 12: querySelectorAll trả về TẤT CẢ phần tử khớp
ps = document.querySelectorAll("#first p");
for (i = 0; i < ps.length; i++) {
   document.getElementById("msgArea").value += ps[i].innerHTML + "\n";
}

// bước 14: đổi màu nền của khối #features
document.getElementById("features").style.backgroundColor = "green";

// bước 13: gán class "hidden" (của Bootstrap) để ẩn textarea.
// Em cho chạy sau 3 giây để kịp nhìn thấy nội dung các bước trên trước khi textarea bị ẩn.
setTimeout(function () {
   document.getElementById("msgArea").setAttribute("class", "hidden");
}, 3000);
