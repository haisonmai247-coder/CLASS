/* Exercise 8.6 - Using built-in JavaScript objects */

/* --- String: đối tượng String và chuỗi literal --- */
var stringOne = new String("Test");     // đối tượng (object)
var stringTwo = "Test";                 // chuỗi literal (string)
var stringThree = "Test";
var stringFour = new String("Test");

document.write(stringOne);
document.write("<br>typeof stringOne=" + typeof stringOne);
document.write("<br>typeof stringThree=" + typeof stringThree);

// == chỉ so sánh giá trị, === so sánh cả giá trị và kiểu
if (stringOne == stringTwo)
   document.write("<br>stringOne has = value to stringTwo");
if (stringOne == stringFour)      // hai object khác nhau -> false, không in
   document.write("<br>stringOne has = value to stringFour");
if (stringOne === stringTwo)      // object khác kiểu string -> false, không in
   document.write("<br>stringOne has = value and = type to stringTwo");
if (stringTwo === stringThree)
   document.write("<br>stringTwo has = value and = type to stringThree");
if (stringTwo === stringFour)     // không in
   document.write("<br>stringTwo has = value and = type to stringFour");

/* --- Date --- */
var dateOne = new Date();
document.write("<p>" + dateOne + "</p>");

/* --- Math --- */
document.write(Math.PI + "<br/>");
document.write(Math.sqrt(4) + "<br/>");
document.write(Math.random() + "<br/>");
