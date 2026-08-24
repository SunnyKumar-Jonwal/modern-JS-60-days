// Day 13 Solutions
// Run with: node day-13/solutions/solutions.js

// 1. forEach basics
function greetEach() {
  const names = ['Ada', 'Grace', 'Alan'];
  names.forEach((name) => {
    console.log(`Hello, ${name}!`);
  });
}

// 2. map basics
function squareEach() {
  const nums = [1, 2, 3, 4];
  const squares = nums.map((num) => num * num);
  console.log('nums:', nums, '| squares:', squares);
}

// 3. map with index
function indexedList() {
  const fruits = ['apple', 'banana', 'cherry'];
  return fruits.map((item, index) => `${index}: ${item}`);
}

// 4. map over objects
function extractNames() {
  const products = [{ name: 'Widget', price: 9.99 }, { name: 'Gadget', price: 19.99 }];
  return products.map((product) => product.name);
}

// 5. Stretch: forEach's return trap
function forEachReturnTrap() {
  const nums = [1, 2, 3];
  const result = nums.forEach((num) => num * 2);
  console.log('forEach "result":', result);
  // forEach always returns undefined, regardless of what the callback
  // returns — it's built for side effects only, not for collecting values.
}

greetEach();
squareEach();
console.log('indexedList:', indexedList());
console.log('extractNames:', extractNames());
forEachReturnTrap();
