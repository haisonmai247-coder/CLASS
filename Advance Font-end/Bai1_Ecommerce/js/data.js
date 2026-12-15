// =============================================
// DỮ LIỆU SẢN PHẨM - Shop giày "UEH Sneaker"
// Mỗi sản phẩm gồm: tên, giá, % giảm, nhãn (new / best seller),
// số sao đánh giá, số lượng tồn kho và danh sách hình ảnh
// =============================================
var products = [
    {
        id: 1, name: "Giày chạy bộ Air Run", category: "Chạy bộ",
        price: 1200000, discount: 20, tag: "new",
        rating: 4.5, reviews: 32, stock: 45, maxStock: 50,
        images: ["sp1_1.svg", "sp1_2.svg", "sp1_3.svg", "sp1_4.svg"],
        desc: "Đế êm, nhẹ, thoáng khí. Phù hợp chạy bộ buổi sáng hoặc tập gym."
    },
    {
        id: 2, name: "Sneaker Street Pro", category: "Thời trang",
        price: 950000, discount: 15, tag: "best",
        rating: 5, reviews: 120, stock: 8, maxStock: 50,
        images: ["sp2_1.svg", "sp2_2.svg", "sp2_3.svg", "sp2_4.svg"],
        desc: "Mẫu hot nhất của shop, phối đồ đi học hay đi chơi đều đẹp."
    },
    {
        id: 3, name: "Giày cổ cao Classic High", category: "Thời trang",
        price: 1500000, discount: 0, tag: "new",
        rating: 4, reviews: 15, stock: 25, maxStock: 40,
        images: ["sp3_1.svg", "sp3_2.svg", "sp3_3.svg", "sp3_4.svg"],
        desc: "Phong cách cổ điển, chất liệu vải canvas bền đẹp."
    },
    {
        id: 4, name: "Dép quai Sandal Chill", category: "Dép - Sandal",
        price: 350000, discount: 30, tag: "best",
        rating: 4.5, reviews: 88, stock: 3, maxStock: 60,
        images: ["sp4_1.svg", "sp4_2.svg", "sp4_3.svg", "sp4_4.svg"],
        desc: "Mang đi biển, đi dạo cực thoải mái, chống trơn trượt."
    },
    {
        id: 5, name: "Giày da Office Leather", category: "Công sở",
        price: 1800000, discount: 10, tag: "",
        rating: 3.5, reviews: 9, stock: 18, maxStock: 30,
        images: ["sp5_1.svg", "sp5_2.svg", "sp5_3.svg", "sp5_4.svg"],
        desc: "Da bò thật, lịch sự, phù hợp đi làm hoặc đi phỏng vấn."
    },
    {
        id: 6, name: "Giày trẻ em Kid Jump", category: "Trẻ em",
        price: 450000, discount: 25, tag: "new",
        rating: 4, reviews: 21, stock: 0, maxStock: 40,
        images: ["sp6_1.svg", "sp6_2.svg", "sp6_3.svg", "sp6_4.svg"],
        desc: "Màu sắc tươi vui, quai dán tiện lợi cho bé tự mang."
    }
];
