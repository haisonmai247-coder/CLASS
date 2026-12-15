// =============================================
// TRANG CHỦ - hiển thị danh sách sản phẩm
// =============================================

function renderProducts(list) {
    var html = "";

    if (list.length == 0) {
        $("#product-list").html('<p class="text-center text-muted">Không tìm thấy sản phẩm phù hợp</p>');
        return;
    }

    $.each(list, function (i, p) {
        var priceHtml = '<span class="price-new">' + formatMoney(salePrice(p)) + '</span>';
        if (p.discount > 0) {
            priceHtml += ' <span class="price-old">' + formatMoney(p.price) + '</span>';
        }

        html += '<div class="col-xs-12 col-sm-6 col-md-4">' +
            '<div class="product-card">' +
                '<a href="detail.html?id=' + p.id + '" class="product-img">' +
                    badgeHtml(p) +
                    '<img src="images/' + p.images[0] + '" alt="' + p.name + '">' +
                '</a>' +
                '<div class="product-info">' +
                    '<small class="text-muted">' + p.category + '</small>' +
                    '<h4><a href="detail.html?id=' + p.id + '">' + p.name + '</a></h4>' +
                    '<div class="rating-row">' + ratingHtml(p) +
                        ' <small class="text-muted">(' + p.reviews + ' đánh giá)</small></div>' +
                    '<p>' + priceHtml + '</p>' +
                    stockHtml(p) +
                    '<button class="btn btn-primary btn-block btn-add" data-id="' + p.id + '"' +
                        (p.stock == 0 ? ' disabled' : '') + '>' +
                        '<span class="glyphicon glyphicon-shopping-cart"></span> ' +
                        (p.stock == 0 ? 'Hết hàng' : 'Thêm vào giỏ') +
                    '</button>' +
                '</div>' +
            '</div></div>';
    });

    $("#product-list").html(html);
    initStars("#product-list .star-view");
}

// Lọc theo danh mục + từ khóa + sắp xếp
function filterProducts() {
    var keyword = $("#search").val().toLowerCase();
    var category = $(".cat-btn.active").data("cat");
    var sort = $("#sort").val();

    var list = $.grep(products, function (p) {
        var okName = p.name.toLowerCase().indexOf(keyword) >= 0;
        var okCat = (category == "all" || p.category == category);
        return okName && okCat;
    });

    if (sort == "asc") list.sort(function (a, b) { return salePrice(a) - salePrice(b); });
    if (sort == "desc") list.sort(function (a, b) { return salePrice(b) - salePrice(a); });
    if (sort == "rating") list.sort(function (a, b) { return b.rating - a.rating; });

    renderProducts(list);
}

$(function () {
    renderProducts(products);

    // Nút thêm vào giỏ (dùng $(document).on vì nút được tạo động)
    $(document).on("click", ".btn-add", function () {
        addToCart($(this).data("id"), 1, 40);
    });

    // Chọn danh mục
    $(".cat-btn").click(function () {
        $(".cat-btn").removeClass("active");
        $(this).addClass("active");
        filterProducts();
    });

    $("#search").on("input", filterProducts); // "input" bắt cả gõ phím lẫn dán chữ
    $("#sort").on("change", filterProducts);
});
