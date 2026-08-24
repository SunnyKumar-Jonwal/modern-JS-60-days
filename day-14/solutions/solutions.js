// Day 14 Solutions
// Run with: node day-14/solutions/solutions.js

// 1. filter basics
function filterBelowTen() {
  const nums = [3, 15, 8, 22, 1, 40];
  return nums.filter((n) => n < 10);
}

// 2. reduce a sum
function sumPrices() {
  const prices = [4.5, 10, 2.25];
  return prices.reduce((total, price) => total + price, 0);
}

// 3. reduce to an object
function countWords() {
  const words = ['x', 'y', 'x', 'x', 'z', 'y'];
  return words.reduce((counts, word) => {
    counts[word] = (counts[word] || 0) + 1;
    return counts;
  }, {});
}

// 4. filter + map chain
function inStockNames(products) {
  return products.filter((p) => p.inStock).map((p) => p.name);
}

// 5. Stretch: filter + map + reduce chain
function inStockTotal(products) {
  return products
    .filter((p) => p.inStock)
    .map((p) => p.price)
    .reduce((sum, price) => sum + price, 0);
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
