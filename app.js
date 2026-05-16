//Task: 1 
// Take 5 numbers in an array and calculate total sum.

var array = [1, 2, 3, 4, 5];
var sum = 0;


for (var i = 0; i < array.length; i++) {
    sum += array[i]; 
}


document.write("Sum of total numbers: " + sum + "<br>");


//Task : 2
//Find average of array

var array = [1, 2, 3, 4, 5];
var sum = 0;


for (var i = 0; i < array.length; i++) {
    sum += array[i]; 
}
var average =(sum/array.length);
document.write("Average of the element: " + average + "<br>");


//Task : 3
// Shopping Discount Calculator

//Conditions:

//Above 5000 → 20% discount
//Above 2000 → 10%
//Otherwise no discount

var amount = prompt("Enter total amount:");
var discount = 0;


if (amount > 5000) {
    discount = 0.20; 
} else if (amount > 2000) {
    discount = 0.10; 
}


var saved = amount * discount;
var finalAmount = amount - saved;


document.write("Original: " + amount + "<br>");
document.write("Discount: " + (discount * 100) + "%<br>");
