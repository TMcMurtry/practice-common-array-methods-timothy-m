let drinks = ["Matcha", "Cocoa", "Mocha"];
let pastry = ["Croissant", "Danish", "Muffin"];

let drinkOrders = ("There are " + drinks.length + " drink orders.");
let pastryOrders = ("There are " + pastry.length + " pastry orders.");

let order1 = (drinks[0] + " and a " + pastry[1]);
let order2 = (drinks[2] + " and a " + pastry[0]);
let order3 = (drinks[1] + " and a " + pastry[2]);

let drinkNumber = 2;
let pastryNumber = 1;

let dynamicOrder = (drinks[drinkNumber] + " and a " + pastry[pastryNumber]);

drinks[3] = "Orange Juice";

for (let i = 0; i < drinks.length; i++) {
    console.log(`Drink option ${i + 1} is:` + drinks[i]);
}




