// =============================================
// CÁC HÀM DÙNG CHUNG CHO CẢ 2 TRANG (index.html và detail.html)
// =============================================

// Định dạng tiền: 1200000 -> "1.200.000đ"
function formatMoney(n) {
    return n.toLocaleString("vi-VN") + "đ";
}

// Tính giá sau khi giảm
function salePrice(p) {
    return Math.round(p.price * (100 - p.discount) / 100);
}

// Tìm sản phẩm theo id
function findProduct(id) {
    for (var i = 0; i < products.length; i++) {
        if (products[i].id == id) return products[i];
    }
    return null;
}

// ---------- Nhãn giảm giá (trái) + New / Best seller (phải) ----------
function badgeHtml(p) {
    var html = "";
    if (p.discount > 0) {
        html += '<span class="badge-sale">-' + p.discount + '%</span>';
    }
    if (p.tag == "new") {
        html += '<span class="badge-tag tag-new">New</span>';
    } else if (p.tag == "best") {
        html += '<span class="badge-tag tag-best">Best seller</span>';
    }
    return html;
}

// ---------- Trạng thái kho bằng Bootstrap Progress bar ----------
// Còn nhiều (>50%): xanh lá | Sắp hết (20-50%): vàng | Gần hết (<20%): đỏ
function stockHtml(p) {
    var percent = Math.round(p.stock / p.maxStock * 100);
    var color, text;

    if (p.stock == 0) {
        return '<p class="stock-text text-danger"><b>Hết hàng</b></p>' +
               '<div class="progress"><div class="progress-bar progress-bar-danger" style="width:100%">Hết hàng</div></div>';
    }
    if (percent > 50) {
        color = "progress-bar-success"; text = "Còn hàng";
    } else if (percent >= 20) {
        color = "progress-bar-warning"; text = "Sắp hết";
    } else {
        color = "progress-bar-danger"; text = "Gần hết hàng";
    }

    return '<p class="stock-text">' + text + ': còn <b>' + p.stock + '</b> sản phẩm</p>' +
           '<div class="progress">' +
           '<div class="progress-bar progress-bar-striped active ' + color + '" role="progressbar" ' +
           'aria-valuenow="' + percent + '" aria-valuemin="0" aria-valuemax="100" style="width:' + percent + '%">' +
           percent + '%</div></div>';
}

// ---------- Đánh giá sao (thư viện bootstrap-star-rating) ----------
// Tạo thẻ input, sau đó gọi .rating() để thư viện vẽ ngôi sao
function ratingHtml(p) {
    return '<input class="star-view" value="' + p.rating + '" ' +
           'data-display-only="true" data-size="xs" data-show-caption="false">';
}

function initStars(selector) {
    $(selector).rating({ step: 0.5, showClear: false, theme: "krajee-svg" });
}

// =============================================
// GIỎ HÀNG - lưu bằng localStorage để không mất khi load lại trang
// =============================================
function getCart() {
    try {
        return JSON.parse(localStorage.getItem("cart")) || [];
    } catch (e) {
        return [];
    }
}

function saveCart(cart) {
    try { localStorage.setItem("cart", JSON.stringify(cart)); } catch (e) { }
    updateCartCount();
}

function addToCart(id, qty, size) {
    var p = findProduct(id);
    if (p.stock == 0) {
        alert("Sản phẩm này đã hết hàng!");
        return;
    }
    var cart = getCart();
    var found = false;
    $.each(cart, function (i, item) {
        if (item.id == id && item.size == size) {
            item.qty += qty;
            found = true;
        }
    });
    if (!found) cart.push({ id: id, qty: qty, size: size });
    saveCart(cart);

    // Hiệu ứng nhỏ cho icon giỏ hàng
    $("#cart-count").addClass("bump");
    setTimeout(function () { $("#cart-count").removeClass("bump"); }, 300);
    showToast("Đã thêm \"" + p.name + "\" vào giỏ hàng");
}

function updateCartCount() {
    var total = 0;
    $.each(getCart(), function (i, item) { total += item.qty; });
    $("#cart-count").text(total);
}

function renderCart() {
    var cart = getCart();
    var html = "";
    var sum = 0;

    if (cart.length == 0) {
        $("#cart-body").html('<p class="text-center text-muted">Giỏ hàng đang trống</p>');
        $("#cart-total").text(formatMoney(0));
        return;
    }

    html += '<table class="table"><tr><th>Sản phẩm</th><th>Size</th><th>SL</th><th>Thành tiền</th><th></th></tr>';
    $.each(cart, function (i, item) {
        var p = findProduct(item.id);
        var money = salePrice(p) * item.qty;
        sum += money;
        html += '<tr>' +
            '<td><img src="images/' + p.images[0] + '" width="40"> ' + p.name + '</td>' +
            '<td>' + item.size + '</td>' +
            '<td>' + item.qty + '</td>' +
            '<td>' + formatMoney(money) + '</td>' +
            '<td><button class="btn btn-xs btn-danger btn-remove" data-index="' + i + '">' +
            '<span class="glyphicon glyphicon-trash"></span></button></td></tr>';
    });
    html += '</table>';

    $("#cart-body").html(html);
    $("#cart-total").text(formatMoney(sum));
}

// Thông báo nhỏ góc dưới màn hình
function showToast(msg) {
    var $t = $('<div class="my-toast"></div>').text(msg);
    $("body").append($t);
    $t.fadeIn(200).delay(1500).fadeOut(400, function () { $(this).remove(); });
}

$(function () {
    updateCartCount();

    // Mở giỏ hàng
    $("#cart-modal").on("show.bs.modal", renderCart);

    // Xóa 1 sản phẩm khỏi giỏ
    $(document).on("click", ".btn-remove", function () {
        var cart = getCart();
        cart.splice($(this).data("index"), 1);
        saveCart(cart);
        renderCart();
    });

    // Thanh toán (demo)
    $("#btn-checkout").click(function () {
        if (getCart().length == 0) {
            alert("Giỏ hàng trống!");
            return;
        }
        alert("Đặt hàng thành công! Cảm ơn bạn đã mua sắm tại UEH Sneaker.");
        saveCart([]);
        $("#cart-modal").modal("hide");
    });
});
