/* Exercise 8.9 - Functions as objects */

var isCanadian = true;

/* Bước 1: taxRate() là hàm độc lập
   Bước 3: chuyển taxRate() vào bên trong calculateTax() (hàm lồng nhau)
   Bước 4: gán hàm có tên cho biến:      var tax = function taxRate() {...}
   Bước 5: gán hàm vô danh cho biến:     var tax = function () {...}
   Bước 6 (bản cuối, bên dưới): truyền hẳn một hàm vô danh làm tham số. */

function calculateTax(amount, tax) {
   // tax là một hàm được truyền vào -> gọi tax() để lấy thuế suất
   return amount * tax();
}

function calculateTotal(price, quantity) {
   var amount = price * quantity;
   return amount + calculateTax(amount, function () {
      if (isCanadian) {
         return 0.05;
      } else {
         return 0.0;
      }
   });
}
