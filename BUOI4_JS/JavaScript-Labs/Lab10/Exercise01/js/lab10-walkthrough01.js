/* Exercise 10.1 - Set up jQuery
   Kiểm tra jQuery đã được nạp chưa và nạp từ đâu (CDN hay file trong máy). */
var msgArea = document.getElementById("msgArea");
if (window.jQuery) {
   var fromCdn = $('script[src*="code.jquery.com"]').length > 0 &&
                 $('script[src="../js/jquery-3.1.1.min.js"]').length === 0;
   $('#msgArea').val("jQuery " + $.fn.jquery + " đã được nạp thành công " +
                     (fromCdn ? "từ CDN code.jquery.com." : "từ file dự phòng ../js/jquery-3.1.1.min.js."));
} else {
   msgArea.value = "Không nạp được jQuery!";
}
