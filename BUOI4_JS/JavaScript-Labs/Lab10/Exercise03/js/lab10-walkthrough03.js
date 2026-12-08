/* try the different advanced selection calls here */
/* Exercise 10.3 - Advanced selectors */

// bước 2-3: chọn mọi ô password (đã comment lại theo đề)
//$(':password').css('background-color', 'yellow');

// bước 4: mỗi phần tử con thứ 4n bên trong form
$('form :nth-child(4n)').css('background-color', 'yellow');

// bước 5: các <label> có chứa chữ "word" (Password, Password Again)
$('label:contains("word")').css("color", "black");
