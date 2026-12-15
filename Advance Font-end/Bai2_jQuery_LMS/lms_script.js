/* =====================================================================
   BÀI 2 - DÙNG JQUERY ĐỌC DỮ LIỆU TRÊN TRANG LMS UEH (Moodle)

   CÁCH CHẠY TRÊN LMS THẬT:
   1. Đăng nhập lms.ueh.edu.vn, mở trang chính của 1 môn học
      (link dạng .../course/view.php?id=xxxx)
   2. Nhấn F12 -> chọn tab "Console"
   3. Copy toàn bộ file này, dán vào Console rồi nhấn Enter
      (Nếu Chrome báo không cho dán, gõ chữ: allow pasting  rồi Enter, sau đó dán lại)

   Moodle đã có sẵn jQuery. Nếu không có, đoạn code bên dưới sẽ tự tải jQuery.
   ===================================================================== */

(function () {

    // Nếu trang chưa có jQuery thì tải về rồi mới chạy
    if (typeof window.jQuery === "undefined") {
        var s = document.createElement("script");
        s.src = "https://code.jquery.com/jquery-3.7.1.min.js";
        s.onload = function () { runLMS(window.jQuery); };
        document.head.appendChild(s);
    } else {
        runLMS(window.jQuery);
    }

    function runLMS($) {

        // ---------------------------------------------------------------
        // HÀM PHỤ: lấy tên bài tập "sạch"
        // Trong Moodle, .instancename có chứa thêm chữ ẩn "Bài tập"/"Assignment"
        // (thẻ .accesshide) => cần bỏ đi
        // ---------------------------------------------------------------
        function cleanName($el) {
            var $copy = $el.clone();
            $copy.find(".accesshide").remove();
            return $.trim($copy.text());
        }

        // ---------------------------------------------------------------
        // HÀM PHỤ: tìm ngày deadline ngay trên trang môn học
        // Moodle 4.x hiển thị: "Đến hạn: Thứ Hai, 15 tháng 12 2025, 11:59 PM"
        // trong khung .activity-dates (hoặc .activity-information)
        // ---------------------------------------------------------------
        function findDeadlineOnPage($assign) {
            var deadline = "";
            $assign.find(".activity-dates div, .activity-information div, .description div").each(function () {
                var text = $.trim($(this).text());
                if (/(Đến hạn|Hạn chót|Hạn nộp|Due)/i.test(text)) {
                    deadline = text.replace(/^(Đến hạn|Hạn chót|Hạn nộp|Due)\s*:?\s*/i, "");
                    return false; // tìm thấy thì dừng vòng lặp
                }
            });
            return deadline;
        }

        // ---------------------------------------------------------------
        // HÀM PHỤ: nếu trang môn học không hiện deadline (Moodle bản cũ)
        // thì mở trang chi tiết bài tập bằng $.get để đọc ngày hạn chót
        // ---------------------------------------------------------------
        function loadDeadlineFromAssignPage(url) {
            return $.get(url).then(function (html) {
                var $page = $("<div>").html(html);
                var deadline = "";

                // Moodle 4: khung .activity-dates
                $page.find(".activity-dates div").each(function () {
                    var t = $.trim($(this).text());
                    if (/(Đến hạn|Hạn chót|Due)/i.test(t)) {
                        deadline = t.replace(/^(Đến hạn|Hạn chót|Due)\s*:?\s*/i, "");
                        return false;
                    }
                });

                // Moodle 3: bảng trạng thái bài nộp, dòng "Hạn chót" / "Due date"
                if (!deadline) {
                    $page.find("table tr").each(function () {
                        var th = $.trim($(this).find("th, td:first").first().text());
                        if (/(Hạn chót|Due date)/i.test(th)) {
                            deadline = $.trim($(this).find("td").last().text());
                            return false;
                        }
                    });
                }
                return deadline || "Không ghi deadline";
            }, function () {
                return "Không đọc được";
            });
        }

        // ===============================================================
        // ĐOẠN CODE GỐC CỦA THẦY: in tên tất cả bài tập
        // ===============================================================
        console.log("%c===== TẤT CẢ BÀI TẬP TRÊN LMS =====", "color:#1e88e5;font-weight:bold;font-size:14px");
        $(".modtype_assign").each(function (index, value) {
            $(value).find(".instancename").each(function (index_Instancename, value_Instancename) {
                console.log((index + 1) + ". " + cleanName($(value_Instancename)));
            });
        });

        // ===============================================================
        // YÊU CẦU 1: In ra bài nộp thứ 5
        // .eq(4) vì vị trí trong jQuery bắt đầu đếm từ 0
        // ===============================================================
        var $allAssign = $(".modtype_assign");
        console.log("%c===== YÊU CẦU 1: BÀI NỘP THỨ 5 =====", "color:#e53935;font-weight:bold;font-size:14px");
        console.log("Môn học có tổng cộng " + $allAssign.length + " bài nộp.");

        if ($allAssign.length >= 5) {
            var $fifth = $allAssign.eq(4);
            var fifthName = cleanName($fifth.find(".instancename").first());
            var fifthTopic = $.trim($fifth.closest("li.section").find(".sectionname").first().text());
            console.log("👉 Bài nộp thứ 5: " + fifthName);
            console.log("   Thuộc chủ đề: " + fifthTopic);
            console.log("   Link: " + $fifth.find("a").first().attr("href"));

            // Tô sáng bài thứ 5 trên trang cho dễ nhìn + cuộn tới
            $fifth.css({ background: "#fff3cd", outline: "3px solid #ff9800" });
            $("html, body").animate({ scrollTop: $fifth.offset().top - 120 }, 600);
        } else {
            console.log("Môn học này chưa có đủ 5 bài nộp.");
        }

        // ===============================================================
        // YÊU CẦU 2: Liệt kê các chủ đề, mỗi chủ đề có bài tập không,
        // deadline ngày nào
        // ===============================================================
        var report = [];        // lưu kết quả để in bảng
        var waitList = [];      // các yêu cầu $.get đang chờ

        $("li.section").each(function (i, section) {
            var $section = $(section);
            var topic = $.trim($section.find(".sectionname").first().text()) || ("Chủ đề " + i);
            var $assigns = $section.find(".modtype_assign");

            if ($assigns.length == 0) {
                report.push({ "Chủ đề": topic, "Có bài tập?": "Không", "Tên bài tập": "-", "Deadline": "-" });
                return; // sang chủ đề tiếp theo
            }

            $assigns.each(function () {
                var $a = $(this);
                var row = {
                    "Chủ đề": topic,
                    "Có bài tập?": "Có (" + $assigns.length + ")",
                    "Tên bài tập": cleanName($a.find(".instancename").first()),
                    "Deadline": findDeadlineOnPage($a)
                };
                report.push(row);

                // Không thấy deadline trên trang -> mở trang bài tập để đọc
                var link = $a.find("a.aalink, a").first().attr("href");
                if (!row["Deadline"] && link && link.indexOf("#") !== 0) {
                    var req = loadDeadlineFromAssignPage(link).then(function (d) {
                        row["Deadline"] = d;
                    });
                    waitList.push(req);
                } else if (!row["Deadline"]) {
                    row["Deadline"] = "Không ghi deadline";
                }
            });
        });

        // Chờ tất cả $.get xong rồi mới in bảng
        $.when.apply($, waitList).always(function () {
            console.log("%c===== YÊU CẦU 2: CHỦ ĐỀ - BÀI TẬP - DEADLINE =====", "color:#43a047;font-weight:bold;font-size:14px");

            $.each(report, function (i, r) {
                if (r["Có bài tập?"] == "Không") {
                    console.log("📂 " + r["Chủ đề"] + "  →  không có bài tập");
                } else {
                    console.log("📂 " + r["Chủ đề"] + "  →  📝 " + r["Tên bài tập"] + "  |  ⏰ Deadline: " + r["Deadline"]);
                }
            });

            console.table(report);

            // Gửi kết quả ra ngoài (trang demo dùng để vẽ bảng lên giao diện)
            $(document).trigger("lms:done", [report]);
        });
    }
})();
