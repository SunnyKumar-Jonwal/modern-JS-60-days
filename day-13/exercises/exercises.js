// Day 13 Exercises
// Fill in each TODO, then run: node day-13/exercises/exercises.js

// 1. forEach basics
function greetEach() {
  const names = ['Ada', 'Grace', 'Alan'];
  // TODO: use forEach to log a greeting for each name
}

// 2. map basics
function squareEach() {
  const nums = [1, 2, 3, 4];
  // TODO: use map to build an array of squares, log both nums and the squares
}

// 3. map with index
function indexedList() {
  const fruits = ['apple', 'banana', 'cherry'];
  // TODO: use map with (item, index) to build ['0: apple', '1: banana', ...]
}

// 4. map over objects
function extractNames() {
  const products = [{ name: 'Widget', price: 9.99 }, { name: 'Gadget', price: 19.99 }];
  // TODO: use map to build an array of just the name strings
}

// 5. Stretch: forEach's return trap
function forEachReturnTrap() {
  const nums = [1, 2, 3];
  // TODO: assign nums.forEach(...) to a variable, log it, explain in a
  // comment why it isn't the transformed array you might expect
}

greetEach();
squareEach();
console.log('indexedList:', indexedList());
console.log('extractNames:', extractNames());
forEachReturnTrap();
