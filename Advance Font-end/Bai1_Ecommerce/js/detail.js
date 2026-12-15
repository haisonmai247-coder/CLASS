// =============================================
// TRANG CHI TIẾT SẢN PHẨM
// - Dùng xZoom để xem / chọn / phóng to hình
// - Dùng Progress bar để hiện tồn kho
// - Dùng star-rating để hiện và cho khách chấm sao
// =============================================

// Lấy id trên URL: detail.html?id=2  ->  2
function getIdFromUrl() {
    var params = new URLSearchParams(window.location.search);
    return params.get("id") || 1;
}

// Một vài đánh giá mẫu
var sampleReviews = [
    { name: "Minh Anh", star: 5, text: "Giày đẹp, mang êm chân, giao hàng nhanh!" },
    { name: "Quốc Bảo", star: 4, text: "Đúng size, màu hơi khác hình một chút nhưng vẫn ok." },
    { name: "Thu Hà", star: 4.5, text: "Giá sinh viên mà chất lượng tốt, sẽ ủng hộ tiếp." }
];

function renderDetail(p) {
    document.title = p.name + " - UEH Sneaker";
    $("#breadcrumb-name").text(p.name);

    // ----- 1. Khu vực hình ảnh (xZoom) -----
    var thumbs = "";
    $.each(p.images, function (i, img) {
        thumbs += '<a href="images/' + img + '">' +
                  '<img class="xzoom-gallery" width="80" src="images/' + img + '" ' +
                  'xpreview="images/' + img + '" title="' + p.name + ' - hình ' + (i + 1) + '">' +
                  '</a>';
    });

    $("#gallery").html(
        '<div class="xzoom-wrap">' + badgeHtml(p) +
            '<img class="xzoom" id="main-img" src="images/' + p.images[0] + '" ' +
            'xoriginal="images/' + p.images[0] + '" title="' + p.name + '">' +
        '</div>' +
        '<div class="xzoom-thumbs">' + thumbs + '</div>' +
        '<p class="text-muted small hidden-xs">💡 Rê chuột lên hình để phóng to, bấm hình nhỏ để đổi hình</p>'
    );

    // Màn hình nhỏ (điện thoại) thì zoom bên trong hình, màn hình lớn thì zoom bên phải
    var isMobile = $(window).width() < 768;
    $(".xzoom, .xzoom-gallery").xzoom({
        position: isMobile ? "inside" : "right",
        zoomWidth: 400,
        zoomHeight: 400,
        tint: "#333",
        Xoffset: 15,
        title: true
    });

    // ----- 2. Thông tin sản phẩm -----
    var priceHtml = '<span class="price-new big">' + formatMoney(salePrice(p)) + '</span>';
    if (p.discount > 0) {
        priceHtml += ' <span class="price-old">' + formatMoney(p.price) + '</span>' +
                     ' <span class="label label-danger">Tiết kiệm ' +
                     formatMoney(p.price - salePrice(p)) + '</span>';
    }

    $("#p-category").text(p.category);
    $("#p-name").text(p.name);
    $("#p-rating").html(ratingHtml(p) + ' <span class="text-muted">' + p.rating + '/5 (' + p.reviews + ' đánh giá)</span>');
    $("#p-price").html(priceHtml);
    $("#p-desc").text(p.desc);
    $("#p-stock").html(stockHtml(p));
    $("#qty").attr("max", p.stock);

    if (p.stock == 0) {
        $("#btn-add-detail").prop("disabled", true).text("Hết hàng");
    }

    initStars("#p-rating .star-view");
}

function renderReviews() {
    var html = "";
    $.each(sampleReviews, function (i, r) {
        html += '<div class="review-item">' +
                '<b>' + $("<span>").text(r.name).html() + '</b> ' +
                '<input class="star-view" value="' + r.star + '" data-display-only="true" data-size="xs" data-show-caption="false">' +
                '<p>' + $("<span>").text(r.text).html() + '</p></div>';
    });
    $("#review-list").html(html);
    initStars("#review-list .star-view");
}

function renderRelated(p) {
    var html = "";
    var count = 0;
    $.each(products, function (i, item) {
        if (item.id == p.id || count >= 4) return; // bỏ qua sản phẩm đang xem, tối đa 4 sp
        count++;
        html += '<div class="col-xs-6 col-sm-3"><a href="detail.html?id=' + item.id + '" class="related-item">' +
                '<img src="images/' + item.images[0] + '" class="img-responsive">' +
                '<p>' + item.name + '<br><b class="text-danger">' + formatMoney(salePrice(item)) + '</b></p></a></div>';
    });
    $("#related").html(html);
}

$(function () {
    var p = findProduct(getIdFromUrl()) || products[0];

    renderDetail(p);
    renderReviews();
    renderRelated(p);

    // Chọn size giày
    $(".size-btn").click(function () {
        $(".size-btn").removeClass("active");
        $(this).addClass("active");
    });

    // Tăng / giảm số lượng (không vượt quá tồn kho)
    $("#qty-plus").click(function () {
        var q = parseInt($("#qty").val()) || 1;
        if (q < p.stock) $("#qty").val(q + 1);
    });
    $("#qty-minus").click(function () {
        var q = parseInt($("#qty").val()) || 1;
        if (q > 1) $("#qty").val(q - 1);
    });

    // Thêm vào giỏ
    $("#btn-add-detail").click(function () {
        var qty = parseInt($("#qty").val()) || 1;
        var size = $(".size-btn.active").data("size");
        if (qty > p.stock) {
            alert("Chỉ còn " + p.stock + " sản phẩm trong kho!");
            return;
        }
        addToCart(p.id, qty, size);
    });

    // Ô cho khách tự chấm sao
    $("#my-rating").rating({
        step: 1, showClear: false, size: "sm", theme: "krajee-svg",
        starCaptions: { 1: "Rất tệ", 2: "Tệ", 3: "Bình thường", 4: "Tốt", 5: "Tuyệt vời" }
    });

    // Gửi đánh giá
    $("#review-form").submit(function (e) {
        e.preventDefault();
        var name = $.trim($("#review-name").val());
        var text = $.trim($("#review-text").val());
        var star = parseFloat($("#my-rating").val());

        if (name == "" || text == "" || !star) {
            alert("Bạn vui lòng nhập tên, nội dung và chọn số sao nhé!");
            return;
        }
        sampleReviews.unshift({ name: name, star: star, text: text });
        renderReviews();
        this.reset();
        $("#my-rating").rating("reset");
        showToast("Cảm ơn bạn đã đánh giá!");
    });
});
