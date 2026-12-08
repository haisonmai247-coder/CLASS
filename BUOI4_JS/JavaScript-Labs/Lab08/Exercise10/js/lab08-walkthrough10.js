/* Exercise 8.10 - Creating JavaScript objects */

/* Bước 1: tạo object bằng new Object() rồi gán từng thuộc tính
var order = new Object();
order.product = "Self Portrait in a Straw Hat";
order.price = 15.0;
order.quantity = 2;
order.total = function() { return this.price * this.quantity; };
*/

/* Bước 3: nếu viết order.total (không có ngoặc) thì JavaScript in ra
   nội dung của hàm chứ không gọi hàm. */

/* Bước 4-5: object rỗng {} và cú pháp dấu ngoặc vuông
var order = {};
order["product"] = "Self Portrait in a Straw Hat";
order["price"] = 15.0;
order["quantity"] = 2;
order["total"] = function() { return this.price * this.quantity; };
*/

/* Bước 6: object literal notation
var order = {
   product: "Self Portrait in a Straw Hat",
   price: 15.0,
   quantity: 2,
   total: function() { return this.price * this.quantity; }
};
*/

/* Bước 7-11: hàm khởi tạo (constructor) để tạo nhiều object cùng kiểu */
function order(product, price, quantity) {
   this.product = product;
   this.price = price;
   this.quantity = quantity;
   this.total = function() { return this.price * this.quantity; },
   this.output = function() {
      document.write("<p>Product=" + this.product);
      document.write("<br>Price=" + this.price);
      document.write("<br>Quantity=" + this.quantity);
      document.write("<br>Total=" + this.total());
   }
}

var example1 = new order("Self Portrait in a Straw Hat", 15, 2);
var example2 = new order("Untitled #23", 10, 4);
example1.output();
example2.output();
