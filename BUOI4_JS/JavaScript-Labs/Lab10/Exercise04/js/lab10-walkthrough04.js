/* put your event code here */
/* Exercise 10.4 - jQuery listeners

   bước 2: $(".panel").click(function() {...});           phương thức tắt
   bước 3: $(".panel").on("click", function() {...});      on() dùng được cho mọi sự kiện
   bước 4: bọc trong $(function () {...}) = sự kiện document ready
   bước 5 (bản cuối): gắn nối tiếp nhiều sự kiện */
$(function () {
   // chaining handlers
   $(".panel")
      .on("mousemove", function (e) {
         $("#message").html("x=" + e.pageX + " y=" + e.pageY);
      })
      .on("mouseleave", function (e) {
         $("#message").html("goodbye!");
      })
      .on("click", function () {
         $("#message").html("stopped move reporting");
         // off() gỡ bỏ sự kiện mousemove đã gắn ở trên
         $(".panel").off("mousemove");
      });
});
