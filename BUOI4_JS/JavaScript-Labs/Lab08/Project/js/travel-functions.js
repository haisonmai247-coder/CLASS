/* Lab 08 - Bài tập tổng hợp
   Mỗi hàm nhận dữ liệu từ travel-data.js và trả về chuỗi HTML.
   Trang index.html chỉ việc gọi document.write(tênHàm(...)). */

// Danh sách châu lục cho khung "Continents"
function outputContinents(list) {
   var html = '<ul class="list-group">';
   for (var i = 0; i < list.length; i++) {
      html += '<li class="list-group-item"><a href="#">' + list[i] + '</a></li>';
   }
   html += '</ul>';
   return html;
}

// Danh sách quốc gia; quốc gia đang chọn (active) không có link
function outputCountries(list, active) {
   var html = '<ul class="list-group">';
   for (var i = 0; i < list.length; i++) {
      if (list[i] === active) {
         html += '<li class="list-group-item active">' + list[i] + '</li>';
      } else {
         html += '<li class="list-group-item"><a href="#">' + list[i] + '</a></li>';
      }
   }
   html += '</ul>';
   return html;
}

// Một bài viết: ảnh thumbnail + tiêu đề + người đăng + ngày + đoạn trích
function outputPost(post) {
   var link = 'post.php?id=' + post.id;
   var html = '<div class="row">';
   html += '<div class="col-md-2">';
   html += '<a href="' + link + '"><img src="../images/travel/' + post.thumb + '" alt="' + post.title + '" class="img-thumbnail"/></a>';
   html += '</div>';
   html += '<div class="col-md-10">';
   html += '<h2>' + post.title + '</h2>';
   html += '<div class="details">Posted by ' + post.user;
   html += '<span class="pull-right">' + post.postdate + '</span></div>';
   html += '<p class="excerpt">' + post.excerpt + '</p>';
   html += '<p><a href="' + link + '" class="btn btn-primary btn-sm">Read more</a></p>';
   html += '</div>';
   html += '</div>';
   return html;
}

// Toàn bộ danh sách bài viết, ngăn cách bằng <hr/>
function outputPosts(list) {
   var html = '';
   for (var i = 0; i < list.length; i++) {
      html += outputPost(list[i]);
      if (i < list.length - 1) {
         html += '<hr/>';
      }
   }
   return html;
}

// Thanh phân trang gồm totalPages trang, trang activePage được tô đậm
function outputPagination(totalPages, activePage) {
   var html = '<ul class="pagination">';
   html += '<li><a href="#">&laquo;</a></li>';
   for (var i = 1; i <= totalPages; i++) {
      if (i === activePage) {
         html += '<li class="active"><a href="#">' + i + '</a></li>';
      } else {
         html += '<li><a href="#">' + i + '</a></li>';
      }
   }
   html += '<li><a href="#">&raquo;</a></li>';
   html += '</ul>';
   return html;
}
