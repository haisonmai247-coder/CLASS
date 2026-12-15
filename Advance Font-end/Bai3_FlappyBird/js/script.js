// =====================================================================
// FLAPPY UEH - dựa trên hướng dẫn Flappy Bird của freetuts.net
// Các phần đã làm thêm:
//   1. Đổi hình chim (chim đội mũ tốt nghiệp) và ống khói (cây bút chì)
//   2. Level hiển thị góc trên bên trái, đổi tốc độ (interval) theo level
//   3. Đổi sự kiện mousedown -> keydown phím mũi tên xuống
//   4. Nâng cao: chế độ "mượt" có trọng lực, kỷ lục, tạm dừng, âm thanh...
// =====================================================================
$(function () {

    // ---------- Lấy các phần tử ----------
    var container = $("#container");
    var bird = $("#bird");
    var pole = $(".pole");
    var pole_1 = $("#pole_1");
    var pole_2 = $("#pole_2");
    var score = $("#score");
    var level_text = $("#level");
    var overlay = $("#overlay");

    // ---------- Cấu hình LEVEL theo đề bài ----------
    // Đạt minScore điểm thì lên level đó, interval là số mili-giây giữa 2 lần cập nhật
    var LEVELS = [
        { level: 1, minScore: 0,  interval: 40 },
        { level: 2, minScore: 5,  interval: 30 },
        { level: 3, minScore: 20, interval: 25 },
        { level: 4, minScore: 40, interval: 20 }
    ];
    var WIN_SCORE = 50; // đủ 50 điểm thì thắng

    // ---------- Thông số cho 2 chế độ chơi ----------
    // classic: giống bài gốc (giữ phím thì chim bay lên đều, thả ra thì rơi)
    // easy   : chế độ mượt - nhấn 1 cái chim nhảy lên, có trọng lực kéo xuống từ từ
    var CONFIG = {
        classic: { speed: 10, gap: 140, upStep: 20, downStep: 10 },
        easy:    { speed: 6,  gap: 170, jump: -9, gravity: 0.7, maxFall: 10 }
    };

    // ---------- Biến trạng thái game ----------
    var container_width, container_height, pole_width, bird_left, bird_width, bird_height;
    var the_game = null;     // id của setInterval
    var current_level;       // level hiện tại (1..4)
    var current_score;
    var pole_current_position;
    var score_updated;       // đã cộng điểm cho cặp ống hiện tại chưa
    var bird_top, velocity;  // vị trí và vận tốc của chim
    var go_up = false;       // (chế độ classic) đang giữ phím mũi tên xuống
    var state = "ready";     // ready | playing | paused | over
    var easy = true;         // đang chơi chế độ mượt?
    var cfg;
    var sound_on = true;

    // Kỷ lục được lưu trong trình duyệt
    var best_score = 0;
    try { best_score = parseInt(localStorage.getItem("flappy_best")) || 0; } catch (e) { }
    $("#best").text("🏆 " + best_score);

    // =================================================================
    // ÂM THANH (dùng Web Audio tạo tiếng "bíp", không cần file mp3)
    // =================================================================
    var audioCtx = null;
    function beep(freq, duration) {
        if (!sound_on) return;
        try {
            audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
            var osc = audioCtx.createOscillator();
            var gain = audioCtx.createGain();
            osc.frequency.value = freq;
            gain.gain.value = 0.08;
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start();
            osc.stop(audioCtx.currentTime + duration);
        } catch (e) { }
    }

    // =================================================================
    // KHỞI TẠO / CHƠI LẠI (không cần load lại trang như bài gốc)
    // =================================================================
    function resetGame() {
        easy = $("#easy-mode").is(":checked");
        cfg = easy ? CONFIG.easy : CONFIG.classic;

        container_width = container.width();
        container_height = container.height();
        pole_width = pole.width();
        bird_left = parseInt(bird.css("left"));
        bird_width = bird.width();
        bird_height = bird.height();

        current_score = 0;
        current_level = 1;
        score_updated = false;
        go_up = false;
        velocity = 0;
        bird_top = container_height / 2 - bird_height;

        score.text(0);
        level_text.text("Level 1");
        bird.css({ top: bird_top, transform: "rotate(0deg)" });
        pole_current_position = -pole_width;
        pole.css("right", pole_current_position);
        newPoleHeight();
    }

    // Chọn ngẫu nhiên khe hở giữa 2 ống
    function newPoleHeight() {
        var min = 50;
        var max = container_height - cfg.gap - 50;
        var top_height = min + Math.floor(Math.random() * (max - min));
        pole_1.css("height", top_height);
        pole_2.css("height", container_height - cfg.gap - top_height);
    }

    // Lấy interval của level hiện tại
    function getInterval() {
        return LEVELS[current_level - 1].interval;
    }

    // Bắt đầu (hoặc chạy lại) vòng lặp game với interval của level hiện tại
    function startLoop() {
        clearInterval(the_game);
        the_game = setInterval(gameLoop, getInterval());
    }

    function playGame() {
        resetGame();
        state = "playing";
        overlay.hide();
        startLoop();
    }

    // =================================================================
    // VÒNG LẶP CHÍNH - chạy mỗi "interval" mili-giây
    // =================================================================
    function gameLoop() {

        // ----- 1. Di chuyển chim -----
        var angle;
        if (easy) {
            // Có trọng lực: vận tốc tăng dần => chim rơi nhanh dần, nhìn tự nhiên hơn
            velocity = Math.min(velocity + cfg.gravity, cfg.maxFall);
            bird_top += velocity;
            if (bird_top < 0) { bird_top = 0; velocity = 0; } // chạm trần không chết
            angle = Math.max(-25, Math.min(velocity * 6, 70));
        } else {
            // Giống bài gốc: giữ phím thì bay lên, thả ra thì rơi xuống
            if (go_up) { bird_top -= cfg.upStep; angle = -10; }
            else { bird_top += cfg.downStep; angle = 50; }
        }
        bird.css({ top: bird_top, transform: "rotate(" + angle + "deg)" });

        // ----- 2. Di chuyển ống khói -----
        pole_current_position += cfg.speed;

        // Ống đã đi hết màn hình => đưa về bên phải, đổi chiều cao mới
        if (pole_current_position > container_width) {
            pole_current_position = -pole_width;
            newPoleHeight();
            score_updated = false;
        }
        pole.css("right", pole_current_position);

        // ----- 3. Cộng điểm khi chim đã bay qua ống -----
        var pole_left = container_width - pole_current_position - pole_width;
        if (!score_updated && pole_left + pole_width < bird_left) {
            score_updated = true;
            current_score++;
            score.text(current_score);
            beep(880, 0.08);
            checkLevel();
            if (state != "playing") return;
        }

        // ----- 4. Kiểm tra va chạm -----
        if (isHit()) {
            gameOver(false);
        }
    }

    // =================================================================
    // KIỂM TRA LEVEL - đổi interval khi lên level, thắng khi đủ 50 điểm
    // =================================================================
    function checkLevel() {
        if (current_score >= WIN_SCORE) {
            gameOver(true);
            return;
        }

        var new_level = current_level;
        $.each(LEVELS, function (i, lv) {
            if (current_score >= lv.minScore) new_level = lv.level;
        });

        if (new_level != current_level) {
            current_level = new_level;
            level_text.text("Level " + current_level);
            startLoop(); // chạy lại setInterval với interval mới
            beep(1200, 0.2);
            $("#level-up").text("LEVEL " + current_level + "!").stop(true, true).fadeIn(150).delay(700).fadeOut(300);
        }
    }

    // =================================================================
    // VA CHẠM: so sánh hình chữ nhật của chim với 2 ống
    // Chế độ mượt cho "khoan dung" thêm vài px để đỡ chết oan
    // =================================================================
    function isHit() {
        // chạm đất (classic: chạm trần cũng chết như bài gốc)
        if (bird_top + bird_height >= container_height) return true;
        if (!easy && bird_top <= 0) return true;

        var pad = easy ? 6 : 0;
        var b = {
            x1: bird_left + pad, y1: bird_top + pad,
            x2: bird_left + bird_width - pad, y2: bird_top + bird_height - pad
        };
        var px1 = container_width - pole_current_position - pole_width;
        var px2 = px1 + pole_width;

        // chim không nằm ngang hàng với ống => không thể va chạm
        if (b.x2 < px1 || b.x1 > px2) return false;

        var top_pole_bottom = pole_1.height();
        var bottom_pole_top = container_height - pole_2.height();
        return b.y1 < top_pole_bottom || b.y2 > bottom_pole_top;
    }

    // =================================================================
    // KẾT THÚC GAME (thua hoặc thắng)
    // =================================================================
    function gameOver(win) {
        clearInterval(the_game); // sửa lỗi bài gốc: clearInterval đúng id
        state = "over";
        go_up = false;

        if (current_score > best_score) {
            best_score = current_score;
            try { localStorage.setItem("flappy_best", best_score); } catch (e) { }
            $("#best").text("🏆 " + best_score);
        }

        overlay.removeClass("win lose").addClass(win ? "win" : "lose");
        if (win) {
            beep(523, 0.15); setTimeout(function () { beep(659, 0.15); }, 150); setTimeout(function () { beep(784, 0.3); }, 300);
            $("#overlay-title").text("🎉 CHIẾN THẮNG! 🎉");
            $("#overlay-text").html("Bạn đã đạt <b>" + WIN_SCORE + " điểm</b> - Tốt nghiệp loại Xuất sắc! 🎓");
        } else {
            beep(150, 0.4);
            $("#overlay-title").text("Game Over");
            $("#overlay-text").html("Điểm: <b>" + current_score + "</b> &nbsp;|&nbsp; Level: <b>" + current_level + "</b>");
        }
        $("#hint-text").text("Nhấn Enter hoặc ⬇ để chơi lại");
        overlay.fadeIn(200);
    }

    function togglePause() {
        if (state == "playing") {
            clearInterval(the_game);
            state = "paused";
            $("#overlay-title").text("⏸ Tạm dừng");
            $("#overlay-text").html("Nhấn <b>P</b> để chơi tiếp");
            $("#hint-text").text("");
            overlay.removeClass("win lose").show();
        } else if (state == "paused") {
            state = "playing";
            overlay.hide();
            startLoop();
        }
    }

    // =================================================================
    // ĐIỀU KHIỂN
    // Bài gốc: $('#container').mousedown(...) / mouseup(...)
    // Bài này: thay bằng keydown / keyup của phím mũi tên xuống (ArrowDown)
    // =================================================================
    function pressDown(isRepeat) {
        if (state == "ready" || state == "over") {
            playGame();
        }
        if (state != "playing") return;

        if (easy) {
            if (!isRepeat) {           // giữ phím không tính, phải nhấn từng cái
                velocity = cfg.jump;
                beep(600, 0.05);
            }
        } else {
            go_up = true;
        }
    }

    function releaseDown() {
        go_up = false;
    }

    $(document).on("keydown", function (e) {
        if (e.key == "ArrowDown" || e.keyCode == 40) {
            e.preventDefault(); // không cho trang bị cuộn xuống
            pressDown(e.originalEvent.repeat);
        } else if (e.key == "p" || e.key == "P") {
            togglePause();
        } else if (e.key == "Enter" && state == "over") {
            playGame();
        } else if (e.key == "m" || e.key == "M") {
            sound_on = !sound_on;
        }
    });

    $(document).on("keyup", function (e) {
        if (e.key == "ArrowDown" || e.keyCode == 40) {
            releaseDown();
        }
    });

    // Điện thoại không có bàn phím => thêm nút cảm ứng
    $("#touch-btn").on("touchstart", function (e) { e.preventDefault(); pressDown(false); });
    $("#touch-btn").on("touchend", function (e) { e.preventDefault(); releaseDown(); });

    // Đổi chế độ chơi: không để checkbox giữ focus (tránh phím bị "ăn" mất)
    $("#easy-mode").on("change", function () {
        $(this).blur();
        $("#hint-text").text(this.checked
            ? "Nhấn ⬇ từng cái để chim nhảy lên"
            : "Giữ ⬇ để bay lên, thả ra để rơi (giống bài gốc)");
    }).trigger("change");

    resetGame();
});
