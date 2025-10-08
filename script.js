//convert a number to string
let num = 5;
let str = String(num);

console.log(str);
console.log(typeof str);

//carryout string interpolation
const name = "Blessing";
const age = 20;
const message = `My name is ${name} and I am ${age} years old.`;
console.log(message);

//declare a constant and try to reassign it
// const pi = 3.14;
// pi = 22/7;

//check the different type of variables using typeof (string,number and boolean)
// let x = Blessing
console.log(typeof "Blessing");
console.log(typeof 42);
console.log(typeof true);

//create a boolean variable and use it in a simple if statement
let myschool = true;
if (myschool) {console.log("crutech");}
else {console.log("no school found");}


//concatenate two strings using both + and template literals
const firstName = "Blessing"
const lastName = "Sunday"
// const fullName = firstName + " " + lastName;
// console.log(fullName);

//template literal
const fullName = `${firstName} ${lastName}`;
console.log(fullName);

//write a program that converts a boolean into a string
let boolValue = true;
let stringValue = String(boolValue);
console.log("Converted to string:", stringValue);
console.log(typeof stringValue);

//perform arithmetic operation with two number variables
//addition
let num1 = 20;
let num2 = 4;
let sum = num1 + num2;
console.log(sum);

//subtraction
let price1 = 20;
let price2 = 4;
let price = price1 - price2;
console.log(price);

//division
let girls = 40;
let boys = 10;
let people = girls / boys;
console.log(people);

//multiplication
let men = 5;
let  women = 2;
let individuals = men * women;
console.log(individuals);

//modulus
let grapes = 12;
let apples = 5;
let fruit = 12 % 5;
console.log(fruit);

//swap the values of two variables using a temporary variables
let x = 4;
let y = 9;

let temp = x;
x = y;
y = temp;

console.log(x);
console.log(y);

//using javascript write a program to calculate pi
// let iteration = 1000000;
// let pi = 0;
// for (let i = 0; i < iteration; i++) {
//     let term = ((i % 2 === 0) ? 1 : -1) /(2 * i + 1);
//     pi += term;
// }
// pi *= 4;
// console.log("+ pi");

function greet(name) {
    console.log("Hello", name)
}

greet("Blessing")
greet("Dawn")