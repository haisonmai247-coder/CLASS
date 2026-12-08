/* JavaScript cho trang chủ và trang Lab của JavaScript-Labs.
   Trang vẫn đọc được đầy đủ khi tắt JavaScript: các phần dưới đây chỉ thêm tương tác. */
(function () {
   "use strict";

   // Đánh dấu là JavaScript đang chạy để CSS bật các kiểu dành cho tab và menu thu gọn
   document.documentElement.classList.add("js");

   var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

   /* ---------- 1. Menu thu gọn trên điện thoại ---------- */
   var toggle = document.querySelector(".nav-toggle");
   var menu = document.getElementById("menu");
   if (toggle && menu) {
      toggle.addEventListener("click", function () {
         var open = menu.classList.toggle("open");
         toggle.setAttribute("aria-expanded", open ? "true" : "false");
      });
      // chọn một mục thì đóng menu lại
      menu.addEventListener("click", function (e) {
         if (e.target.tagName === "A") {
            menu.classList.remove("open");
            toggle.setAttribute("aria-expanded", "false");
         }
      });
   }

   /* ---------- 2. Tô sáng mục menu của phần đang xem ---------- */
   var navLinks = document.querySelectorAll('#menu a[href^="#"]');
   if (navLinks.length && "IntersectionObserver" in window) {
      var byId = {};
      navLinks.forEach(function (a) { byId[a.getAttribute("href").slice(1)] = a; });
      var observer = new IntersectionObserver(function (entries) {
         entries.forEach(function (entry) {
            if (entry.isIntersecting && byId[entry.target.id]) {
               navLinks.forEach(function (a) { a.classList.remove("is-active"); });
               byId[entry.target.id].classList.add("is-active");
            }
         });
      }, { rootMargin: "-45% 0px -50% 0px" });
      Object.keys(byId).forEach(function (id) {
         var section = document.getElementById(id);
         if (section) { observer.observe(section); }
      });
   }

   /* ---------- 3. Tab "Những điều đã học" ---------- */
   var tabList = document.querySelector(".tabs");
   if (tabList) {
      var tabs = tabList.querySelectorAll("button");
      var panels = document.querySelectorAll(".panel");
      function selectTab(index, focus) {
         tabs.forEach(function (tab, i) {
            var selected = (i === index);
            tab.setAttribute("aria-selected", selected ? "true" : "false");
            tab.tabIndex = selected ? 0 : -1;
            panels[i].hidden = !selected;
         });
         if (focus) { tabs[index].focus(); }
      }
      tabs.forEach(function (tab, i) {
         tab.addEventListener("click", function () { selectTab(i, false); });
         // phím mũi tên trái/phải để chuyển tab
         tab.addEventListener("keydown", function (e) {
            if (e.key === "ArrowRight") { selectTab((i + 1) % tabs.length, true); }
            if (e.key === "ArrowLeft") { selectTab((i - 1 + tabs.length) % tabs.length, true); }
         });
      });
      tabList.hidden = false;   // khi không có JavaScript, thanh tab bị ẩn và mọi panel đều hiện
      selectTab(0, false);
   }

   /* ---------- 4. Khung console tự gõ ở hero ---------- */
   var consoleBody = document.getElementById("consoleBody");
   if (consoleBody) {
      var sinhVien = {
         hoTen: consoleBody.dataset.name,
         mssv: consoleBody.dataset.mssv,
         lop: consoleBody.dataset.lop
      };
      var labs = ["Lab08", "Lab09", "Lab10"];
      var exerciseCount = Number(consoleBody.dataset.exercises);
      var lines = [
         ["sinhVien.hoTen", JSON.stringify(sinhVien.hoTen), "str"],
         ["sinhVien.mssv", JSON.stringify(sinhVien.mssv), "str"],
         ["labs.length", String(labs.length), ""],
         ["labs.join(\" · \")", JSON.stringify(labs.join(" · ")), "str"],
         ["tongExercise", String(exerciseCount), ""],
         ["document.querySelectorAll(\".lab\").length",
          String(document.querySelectorAll(".lab").length), ""]
      ];

      var addLine = function (text, cls) {
         var span = document.createElement("span");
         span.className = cls;
         span.textContent = text;
         consoleBody.appendChild(span);
         consoleBody.appendChild(document.createTextNode("\n"));
         return span;
      };

      consoleBody.textContent = "";
      if (reduceMotion) {
         lines.forEach(function (l) { addLine(l[0], "in"); addLine(l[1], "out " + l[2]); });
      } else {
         var caret = document.createElement("span");
         caret.className = "caret";
         var lineIndex = 0;
         var typeLine = function () {
            if (lineIndex >= lines.length) {
               consoleBody.appendChild(caret);
               return;
            }
            var l = lines[lineIndex];
            var input = addLine("", "in");
            input.after(caret);
            var charIndex = 0;
            var timer = setInterval(function () {
               input.textContent = l[0].slice(0, ++charIndex);
               if (charIndex >= l[0].length) {
                  clearInterval(timer);
                  setTimeout(function () {
                     caret.remove();
                     addLine(l[1], "out " + l[2]);
                     lineIndex++;
                     setTimeout(typeLine, 350);
                  }, 250);
               }
            }, 45);
         };
         typeLine();
      }
   }

   /* ---------- 5. Nút quay lên đầu trang ---------- */
   var toTop = document.querySelector(".to-top");
   if (toTop) {
      window.addEventListener("scroll", function () {
         toTop.classList.toggle("show", window.scrollY > 600);
      }, { passive: true });
      toTop.addEventListener("click", function () {
         window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
      });
   }
})();
