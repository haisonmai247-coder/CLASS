/* Exercise 10.9 - GET requests */

// Web service của đề chỉ chạy bằng http. Trên GitHub Pages (https) trình duyệt sẽ
// chặn request http (mixed content), nên khi trang chạy bằng https em dùng bản sao
// JSON đã lưu sẵn trong Lab10/data/cities.json (cùng dữ liệu với web service).
var REMOTE_URL = "http://www.randyconnolly.com/funwebdev/services/travel/cities.php";
var LOCAL_URL = "../data/cities.json";

function getServiceUrl() {
   return (location.protocol === "https:") ? LOCAL_URL : REMOTE_URL;
}

$(function () {
   $("#consume").click(function () {
      var url = getServiceUrl();
      $("#source").text("Nguồn dữ liệu: " + url);

      /* bước 3: duyệt mảng JSON bằng vòng for
      $.get(url, function (data, status) {
         var list = "";
         for (var i = 0; i < data.length; i++) {
            list += data[i].name + "<br>";
         }
         $("#results").html(list);
      });
      */

      // bước 4-5 (bản cuối): kiểm tra status và duyệt bằng $.each()
      $("#results").html("<ul></ul>");
      $.get(url, function (data, status) {
         if (status == "success") {
            $.each(data, function (index, value) {
               var li = $('<li/>').html(value.name);
               li.appendTo("div#results ul");
            });
         }
      });
   });
});
