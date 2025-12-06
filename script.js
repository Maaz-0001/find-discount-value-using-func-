var pri = +prompt("Enter price")
var dis = +prompt("Enter discount")

function getDiscountAmount(price,discount) {
  var saved = price * discount/100
  var discountedPrice = price - saved
  console.log("Price is: " + price + " Rs")
  console.log("Discount is: " + discount + "% which makes " + saved + " Rs")
  console.log("Discounted price is: " + discountedPrice + " Rs")
}

var value = getDiscountAmount(pri,dis);
