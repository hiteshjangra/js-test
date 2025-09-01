
// ==================== 1st OUESTION =====================//

let numbers = [3];
{
  if (numbers > 0) {
    console.log("Positive");
  } else if (numbers < 0) {
    console.log("Negative");
  } else {
    console.log("Zero");
  }
}
// ==============================2ND QUESTION=======================//

let age = 10;
let ageeligible = 18;
if (age >= ageeligible) {
  console.log(age + " eligible to vote");
} else {
  console.log((age = "not eligible to vote"));
}

// ==============================3RD QUESTION=======================//
let day;
switch (new Date().getDay()) {
  case 0:
    day = "sunday";
    break;
  case 1:
    day = "Monday";
    break;
  case 2:
    day = "Tuesday";
    break;
  case 3:
    day = "Wednesday";
    break;
  case 4:
    day = "Thursday";
    break;
  case 5:
    day = "Friday";
    break;
  case 6:
    day = "Saturday";
    break;
}
console.log(day);

// ==============================5th QUESTION========================//

let num2 = 21;
if (num2 > 10 && num2 < 20) {
  console.log("number is between 10 and 20");
} else {
  console.log("number is not between 10 and 20");
}
// ==============================6th QUESTION========================//
let person = "hello";
let male = person.charAt(4);
console.log(male);
// ==============================7th QUESTION========================//
// function is a block statement that performs given task
// 1. function decleration
// 2.function expression
// 3.arrow function

// ==============================8th QUESTION========================//

let word = "children";
let sentence = word.slice(4);
console.log(sentence);
// ==============================9th QUESTION========================//
const name = Symbol("hitesh");

console.log(name);
// ==============================10th QUESTION========================//
let str = "I love cat. Cat is cute.";
let result = str.replace("cat", "dog");
console.log(result);
// ==============================11th QUESTION========================//
// 1. number
// 2. string
// 3.number
// 4. boolean
// ===============================12th QUESTION=======================//

for (let i = 2; i <= 20; i+=2) {
  console.log(i);
}
// ===============================13th QUESTION=======================//

// ===============================14th QUESTION=======================//

let stars = " *";
for (let i = 1; i <= 10; i++) {
  stars += " *";
  console.log(stars);
}
// ===============================15th QUESTION=======================//
for (let i = 1; i <= 26; i++) {
  if (i === 18) {
    continue;
  }
  console.log(i);}