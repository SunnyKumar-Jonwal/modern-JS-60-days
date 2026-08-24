// Declarations, expressions, defaults, return, functions as values
// Run with: node day-08/examples/functions.js

// Function declaration — hoisted, callable before its definition line.
function add(a, b) {
  return a + b;
}
console.log('add(2, 3):', add(2, 3));

// Function expression — stored in a variable, not hoisted the same way.
const subtract = function (a, b) {
  return a - b;
};
console.log('subtract(5, 2):', subtract(5, 2));

// Default parameter
function greet(name = 'friend') {
  return `Hello, ${name}!`;
}
console.log(greet());
console.log(greet('Ada'));

// Missing return -> undefined
function noReturn() {
  // eslint-disable-next-line no-unused-vars -- computed but deliberately never returned, to prove the point
  const result = 1 + 1;
}
console.log('noReturn():', noReturn());

// Functions as first-class values
function callTwice(fn, value) {
  return fn(fn(value));
}
const double = (x) => x * 2; // arrow function preview — full topic Day 17
console.log('callTwice(double, 3):', callTwice(double, 3));

// Hoisting preview — calling a declaration before its definition works.
console.log('sayHi():', sayHi());
function sayHi() {
  return 'hi from a hoisted function declaration';
}
