/* Exercise 9.2 - DOM family relations
   Bước 2-5 gõ trực tiếp trong Console:
     document.getElementById("first")
     document.getElementById("first").firstChild              -> #text (khoảng trắng)
     document.getElementById("first").firstChild.nextSibling  -> <h1>
     document.getElementById("first").parentNode              -> div.container */

// bước 6: duyệt các node con của #stories
var stories = document.getElementById("stories");
for (var i = 0; i < stories.childNodes.length; i++) {
   console.log("child " + i + " =" + stories.childNodes[i] +
               " nodeType=" + stories.childNodes[i].nodeType);

   // bước 7: chỉ đổi màu nền các node phần tử (nodeType = 1),
   // bỏ qua node văn bản (nodeType = 3) vì node văn bản không có style
   if (stories.childNodes[i].nodeType == 1) {
      stories.childNodes[i].style.backgroundColor = "#d9edf7";
   }
}
