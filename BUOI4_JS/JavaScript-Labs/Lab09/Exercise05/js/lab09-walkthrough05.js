
// this variable has global scope
var boxClass = 'movingDiv';

function outputBox(num) {
   var box = "<div class='" + boxClass + "' id='div" + num + "'>";
   box += "This is div " + num;
   box += "</div>";
   return box;
}

/* your code goes here */
/* Exercise 9.5 - Responding to load events

   Bước 2-3: nếu viết trực tiếp
      var divToGet = document.getElementById("div1");
      alert(divToGet.innerHTML);
   thì sẽ lỗi "Cannot read properties of null", vì file này nằm trong <head>
   và chạy TRƯỚC khi các div được tạo ra.

   Bước 4: đặt code vào sự kiện load để chờ trang tải xong. */
window.addEventListener("load", function () {
   var divToGet = document.getElementById("div1");
   alert(divToGet.innerHTML);
});
