let numbers = [2, 4, 6, 8, 10];
numbers.forEach(function (num) {
  let square = num * num;

  console.log(square);
});

let fruits = ["apple", "banana", "orange", "pear"];
fruits.forEach(function (fruit) {
  console.log(fruit);
});

let numbers2 = [7, 4, 2, 1];
numbers2.forEach(function (num) {
  console.log(num);
});

let names = ["ლელა", "ზურა", "ნიკა", "დათო"];
names.forEach(function (name, index) {
  console.log(`${index + 1}:${name}`);
});

let numbers3 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
numbers.forEach(function (num) {
  if (num % 2 === 0) {
    console.log(num);
  }
});

let numbers4 = [1, 2, 3, 4, 5];
let squares = numbers.map(function (num) {
  return num * num;
});

let names4 = ["ლელა", "ზურა", "ნიკა", "დათო"];

let lowerNames = names4.map(function (name) {
  return name.toLowerCase();
});

console.log(lowerNames);
let numbers5 = [1, 2, 3, 4, 5];
let numbersPlus = numbers5.map(function (num) {
  return num + 10;
});
console.log(numbersPlus);
let students = [
  { name: "ლელა", score: 95 },
  { name: "ზურა", score: 88 },
  { name: "ნიკა", score: 76 },
  { name: "დათო", score: 82 },
];
let studentNames = students.map(function (student) {
  return student.name;
});
console.log(studentNames);

let numbers7 = [1, 2, 3, 4, 5];
let modifiedNumbers = numbers7.map(function (num) {
  if (num % 2 === 0) {
  } else {
    return num;
  }
});
console.log(modifiedNumbers);

let numbers8 = [1, 2, 3, 4, 5];

let evenNumbers = numbers8.filter(function (num) {
  return num % 2 == 0;
});
console.log(evenNumbers);
let names10 = ["ლელა", "ზურა", "ედუარდი", "ეიდენი"];
let longNames = names10.filter(function (name) {
  return name.length > 5;
});
console.log(longNames);

let numbers11 = [1, 2, -3, -4, 5];
let positiveNumbers = numbers11.filter(function (num) {
  return num > 0;
});
console.log(positiveNumbers);

let products = [
  { product: "apple", price: 80 },
  { product: "banana", price: 102 },
  { product: "computer", price: 200 },
  { product: "keyboard", price: 202 },
];
let expensiveProducts = products.filter(function (item) {
  return item.price > 100;
});

let numbers12 = [20, 70, 100, 7];
let numberAbove50 = numbers12.filter(function (num) {
  return num > 50;
});
console.log(numberAbove50);

let i = 1;
while (i <= 10) {
  console.log(i);
  i++;
}

let numbers15 = [1, 2, 3, 4, 5];
let sum = 0;
//?

let num = 1;
while (num <= 20) {
  console.log(num);
  num += 2;
}
