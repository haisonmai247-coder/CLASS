/* code goes here */
/* Exercise 9.8 - Form validation */

/* responsible for setting up event listeners on page */
function init() {
   document.getElementById("sampleForm").addEventListener("submit", checkForEmptyFields);
}

/* initialize handlers once page is ready */
window.addEventListener("load", init);

/* ensures form fields are not empty */
function checkForEmptyFields(e) {
   // ẩn khung báo lỗi của lần kiểm tra trước
   var errorArea = document.getElementById("errors");
   errorArea.className = "hidden";

   var cssSelector = "input[type=text],input[type=password]";
   var fields = document.querySelectorAll(cssSelector);

   // loop thru the input elements looking for empty values
   var fieldList = [];
   for (var i = 0; i < fields.length; i++) {
      if (fields[i].value == null || fields[i].value == "") {
         // since a field is empty prevent the form submission
         e.preventDefault();
         fieldList.push(fields[i]);
      }
   }

   // now set up the error message
   // (bước 1 dùng alert(msg); bước 3 chuyển sang hiển thị trong <div id="errors">)
   var msg = "The following fields can't be empty: ";
   if (fieldList.length > 0) {
      for (i = 0; i < fieldList.length; i++) {
         msg += fieldList[i].id + ",";
      }
      errorArea.innerHTML = "<p>" + msg + "</p>";
      errorArea.className = "visible";
   }
}
