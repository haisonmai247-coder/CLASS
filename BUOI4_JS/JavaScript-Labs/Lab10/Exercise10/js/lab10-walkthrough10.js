/* Exercise 10.10 - jqXHR handling */

// Giống Exercise 10.9: trên https dùng bản sao JSON cùng thư mục web để tránh bị chặn mixed content.
var REMOTE_URL = "http://www.randyconnolly.com/funwebdev/services/travel/cities.php";
var LOCAL_URL = "../data/cities.json";

function getServiceUrl() {
   return (location.protocol === "https:") ? LOCAL_URL : REMOTE_URL;
}

function loadCities(url) {
   $('.animLoading').show();
   $("#source").text("Nguồn dữ liệu: " + url);
   $("div#results ul").empty();     // xóa kết quả cũ để không bị lặp khi bấm nhiều lần

   $.get(url)
      // done will happen first
      .done(function (data) {
         $.each(data, function (index, value) {
            var li = $('<li/>').html(value.name);
            li.appendTo("div#results ul");
         });
      })
      // if error occurs will execute, but before always()
      .fail(function (xhr, status, error) {
         $("div#results ul").html("<li><strong>Lỗi:</strong> status=" + status +
                                  " error=" + error + " (HTTP " + xhr.status + ")</li>");
         alert("failed loading data - status=" + status + " error=" + error);
      })
      // always should be last
      .always(function (data) {
         $('.animLoading').fadeOut("slow");
      });
}

$(function () {
   $('.animLoading').hide();

   $("#consume").click(function () {
      loadCities(getServiceUrl());
   });

   // gọi một file không tồn tại để kiểm tra nhánh fail()
   $("#consumeError").click(function () {
      loadCities("../data/khong-ton-tai.json");
   });
});
