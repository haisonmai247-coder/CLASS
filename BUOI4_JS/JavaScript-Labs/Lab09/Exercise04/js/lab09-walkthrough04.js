/* code goes here */
/* Exercise 9.4 - Simple event handling */

// bước 2: function simpleHandler(event) { alert("button was clicked"); }
// bước 5: bật/tắt đoạn văn bằng style.display
// bước 6 (bản cuối): dùng class CSS3 transition kết hợp setTimeout
function simpleHandler(event) {
   var content = document.getElementById("content");
   if (btn.innerHTML == "Hide") {
      btn.innerHTML = "Show";
      content.className = "makeItDisappear";
      // đợi 1000 ms cho hiệu ứng mờ dần xong rồi mới ẩn hẳn
      setTimeout(function () {
         content.style.display = "none";
      }, 1000);
   }
   else {
      btn.innerHTML = "Hide";
      content.style.display = "block";
      // đổi class sau 500 ms để đoạn văn hiện dần trở lại
      setTimeout(function () {
         content.className = "makeItNormal";
      }, 500);
   }
}

var btn = document.getElementById("testButton");
btn.addEventListener("click", simpleHandler);

// bước 3: ảnh chuyển xám khi rê chuột vào (hàm vô danh)
var img = document.getElementById("mainImage");
img.addEventListener("mouseover", function (event) {
   img.className = "makeItGray";
});

// bước 4: bỏ hiệu ứng xám khi chuột rời khỏi ảnh
img.addEventListener("mouseout", function (event) {
   img.className = "makeItNormal";
});
