/* put your animation code here */
/* Exercise 10.6 - Simple jQuery animation */

$(function () {
   // fade: thay đổi độ trong suốt trong 1000 ms
   $("#btnFadeIn").click(function () {
      $("figure").fadeIn(1000);
   });
   $("#btnFadeOut").click(function () {
      $("figure").fadeOut(1000);
   });
   // fadeToggle: đang hiện thì mờ đi, đang ẩn thì hiện ra
   $("#btnFade").click(function () {
      $("figure").fadeToggle(500);
   });

   // slide: thay đổi chiều cao
   $("#btnSlideDown").click(function () {
      $("figure").slideDown("slow");
   });
   $("#btnSlideUp").click(function () {
      $("figure").slideUp("slow");
   });
   $("#btnSlide").click(function () {
      $("figure").slideToggle(2000);
   });
});
