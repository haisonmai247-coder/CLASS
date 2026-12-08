/* put your DOM code here */
/* Exercise 10.5 - Inserting DOM elements */

$(function () {
   // create a new DOM element
   var img = $('<img src="../images/art/thumbs/13030.jpg" class="inserted">');
   // and now add the new element ... the panel
   var panel = $('.panel');

   // bước 2: panel.after(img);       chèn ngay SAU panel (bên ngoài)
   // bước 3: panel.before(img);      chèn ngay TRƯỚC panel (bên ngoài)
   // bước 4: panel.append(img);      chèn vào CUỐI bên trong panel
   // bước 5: panel.prepend(img);     chèn vào ĐẦU bên trong panel
   // bước 6: img.appendTo(panel);    giống append nhưng đảo chủ ngữ
   // bước 7: img.prependTo(panel);   giống prepend nhưng đảo chủ ngữ
   // bước 8 (bản cuối của đề):
   img.insertBefore(panel);           // giống before nhưng đảo chủ ngữ
   $('#log').text("Khi tải trang: img.insertBefore(panel)");

   // Thêm: mỗi nút tạo một ảnh mới và chèn bằng đúng phương thức ghi trên nút
   $('#methods button[data-method]').on('click', function () {
      var method = $(this).data('method');
      var newImg = $('<img src="../images/art/thumbs/13030.jpg" class="inserted">');
      if (method === 'appendTo' || method === 'prependTo' || method === 'insertBefore') {
         newImg[method](panel);          // img.method(panel)
         $('#log').text("img." + method + "(panel)");
      } else {
         panel[method](newImg);          // panel.method(img)
         $('#log').text("panel." + method + "(img)");
      }
   });

   $('#reset').on('click', function () {
      $('img.inserted').remove();
      $('#log').text("Đã xóa các ảnh đã chèn");
   });
});
