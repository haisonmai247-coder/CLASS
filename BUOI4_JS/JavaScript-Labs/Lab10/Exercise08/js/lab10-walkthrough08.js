/* put your animation code here */
/* Exercise 10.8 - Complex animations */

$(function () {
   $("button").click(function () {
      // bước 2: $("#box").animate({left: '495px'});
      // bước 3: animate nhiều thuộc tính CSS cùng lúc
      // bước 4 (bản cuối): xếp hàng 3 animation, cái sau chạy khi cái trước xong
      $("#box")
         .animate({
            left: '495px',
            opacity: '1',
            height: '50px'
         })
         .animate({ top: '400px', opacity: '0.2' })
         .animate({ height: '200px' }, 2000);
   });
});
