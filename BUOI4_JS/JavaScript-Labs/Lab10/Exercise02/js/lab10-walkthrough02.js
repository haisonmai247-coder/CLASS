/* try the different selection calls here */
/* Exercise 10.2 - Basic selectors */

// bước 2: chọn textarea bằng $('#id') và gán giá trị bằng val()
var msg = $('#msgArea');
msg.val("here is some new text");

// bước 3: html() đọc/ghi nội dung HTML.
// Đề bài dùng $('#first'), nhưng #first là cả khối chứa luôn textarea,
// ghi đè vào đó sẽ làm mất textarea ở bước 4. Vì vậy em chọn tiêu đề #pageTitle.
$('#pageTitle').html("new Title");

// bước 4: attr() đọc thuộc tính class
$('#msgArea').val("My class is " + $('#msgArea').attr("class"));

// bước 5: áp dụng css() cho TẤT CẢ <button> mà không cần vòng lặp
var buttons = $('button');
buttons.css('background-color', 'red');

// bước 6: dù chỉ có một <body>, jQuery vẫn trả về một tập hợp
var temp = $('body');
temp.css("background-color", "ivory");

// bước 7: gọi nối tiếp (chaining) ngay sau khi chọn
$('.center-icons').addClass('selected');
