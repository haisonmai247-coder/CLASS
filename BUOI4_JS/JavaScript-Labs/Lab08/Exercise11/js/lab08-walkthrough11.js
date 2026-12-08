// define constructor function for Country objects
function Country(name, iso, capital, population) {
    this.name = name;
    this.iso = iso;
    this.capital = capital;
    this.population = population;
}

// create an array of country objects
var countries = [
    new Country("Bahamas", "BS", "Nassau", 301790),
    new Country("Canada", "CA", "Ottawa", 33679000),
    new Country("Germany", "DE", "Berlin", 81802257),
];

// you can also push each new country object onto the end of the array
countries.push(new Country("Spain", "ES", "Madrid", 46505963));
countries.push(new Country("United Kingdom", "GB", "London", 62348447));

/* your code goes here */
/* Exercise 8.11 - Arrays of objects */

/* Bước 1: for (i = 0; i < countries.length; i++) { document.write(countries[i].name + "<br>"); }
   Bước 2: dùng biến tạm  var c = countries[i];  document.write(c.name);
   Bước 3: dấu ngoặc vuông  document.write(c["name"]);
   Bước 4: tên thuộc tính lấy từ biến  var temp = "name";  document.write(c[temp]);
   Bước 5 (bản cuối, bên dưới): dùng for...in để duyệt mọi thuộc tính của object. */

for (var i = 0; i < countries.length; i++) {
    var c = countries[i];
    document.write("<div class='box'>");
    // ảnh cờ nằm trong thư mục Lab08/flags (lên một cấp so với Exercise11)
    document.write("<img src='../flags/" + c.iso + ".png' class='boxImg'>");
    for (var propertyName in c) {
        document.write("<strong>");
        document.write(propertyName + ": ");
        document.write("</strong>");
        document.write(c[propertyName]);
        document.write("<br>");
    }
    document.write("</div>");
}
