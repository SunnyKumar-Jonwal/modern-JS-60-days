// Day 14 Exercises
// Fill in each TODO, then run: node day-14/exercises/exercises.js

// 1. filter basics
function filterBelowTen() {
  const nums = [3, 15, 8, 22, 1, 40];
  // TODO: filter out everything below 10
}

// 2. reduce a sum
function sumPrices() {
  const prices = [4.5, 10, 2.25];
  // TODO: reduce to a total, with an initial value of 0
}

// 3. reduce to an object
function countWords() {
  const words = ['x', 'y', 'x', 'x', 'z', 'y'];
  // TODO: reduce into a { word: count } object
}

// 4. filter + map chain
function inStockNames(products) {
  // TODO: filter to inStock items, map to their name
}

// 5. Stretch: filter + map + reduce chain
function inStockTotal(products) {
  // TODO: filter to inStock items, map to price, reduce to a total
}

console.log('filterBelowTen:', filterBelowTen());
console.log('sumPrices:', sumPrices());
console.log('countWords:', countWords());
const products = [
  { name: 'Widget', inStock: true, price: 9.99 },
  { name: 'Gadget', inStock: false, price: 19.99 },
];
console.log('inStockNames:', inStockNames(products));
console.log('inStockTotal:', inStockTotal(products));
