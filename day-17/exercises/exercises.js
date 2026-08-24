// Day 17 Exercises
// Fill in each TODO, then run: node day-17/exercises/exercises.js

// 1. Convert to arrow
const addRegular = function (a, b) {
  return a + b;
};
const isEvenRegular = function (n) {
  return n % 2 === 0;
};
const greetRegular = function (name) {
  return `Hello, ${name}!`;
};
// TODO: rewrite each of the three above as arrow functions:
// const addArrow = ...
// const isEvenArrow = ...
// const greetArrow = ...

// 2. Object literal return
function makeUser(name, age) {
  // TODO: rewrite this as an arrow function returning { name, age } directly
}

// 3. map with arrows
function cubeAll(nums) {
  // TODO: use map with an arrow function to cube each number
}

// 4. this in an arrow vs regular method
function compareThis() {
  const counter = {
    value: 42,
    regularMethod() {
      // TODO: return this.value
    },
    arrowMethod: () => {
      // TODO: return this.value (observe this is NOT counter)
    },
  };
  // TODO: call and log both methods
}

// 5. Stretch: arrows and arguments
function outerRegular() {
  // TODO: define an arrow function inside that reads arguments.length,
  // call it, and log the result
}

console.log('cubeAll([1,2,3]):', cubeAll([1, 2, 3]));
console.log('makeUser:', makeUser('Ada', 30));
compareThis();
outerRegular(1, 2, 3, 4);
