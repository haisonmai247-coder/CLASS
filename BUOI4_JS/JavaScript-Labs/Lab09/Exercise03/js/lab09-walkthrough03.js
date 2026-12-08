/* code goes here */
/* Exercise 9.3 - Modifying the DOM */

// bước 1: tạo <p> chứa một text node rồi gắn vào cuối #first
var first = document.getElementById("first");
var text = document.createTextNode("this is programmatically created");
var p = document.createElement("p");
p.appendChild(text);
first.appendChild(p);

// bước 3: xóa thẻ <li id="deleteThisOne"> khỏi danh sách #iconList
var icons = document.getElementById("iconList");
icons.removeChild(document.getElementById("deleteThisOne"));
