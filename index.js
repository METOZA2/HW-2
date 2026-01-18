// 1
let celsius = 25;
let fahrenheit = (celsius * 9) / 5 + 32;
console.log("Температура у Фаренгейтах:", fahrenheit);
// 2
let daysInMonth = 30;
let hoursInMonth = daysInMonth * 24;
let minutesInMonth = hoursInMonth * 60;
console.log("Годин у місяці:", hoursInMonth);
console.log("Хвилин у місяці:", minutesInMonth);
// 3
let health = 100;
let energy = 80;
health -= 20;
energy -= 15;
console.log("Здоров'я гравця:", health);
console.log("Енергія гравця:", energy);
// 4
let totalPrice = 1000;
let discount = 0.1;
let discountedPrice = totalPrice * (1 - discount);
console.log("Ціна зі знижкою:", discountedPrice);
// 5
const floatNumber = 12.78;
let roundedDown = Math.floor(floatNumber);
console.log("Округлене число:", roundedDown);
// 6
const floatString = "45.67";
let parsedFloat = parseFloat(floatString);
console.log("Десяткове число:", parsedFloat);
// 7
const intString = "123";
let parsedInt = parseInt(intString);
console.log("Ціле число:", parsedInt);
// 8
let number = 81;
let sqrtNumber = Math.sqrt(number);
console.log("Квадратний корінь:", sqrtNumber);
// 9
const integer = 42;
const stringNumber = "256";
let convertedInt = parseInt(stringNumber);
console.log("Перетворений у число:", convertedInt);
let convertedString = integer.toString();
console.log("Перетворений у рядок:", convertedString);
