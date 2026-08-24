// filter, reduce, and chaining them with map
// Run with: node day-14/examples/filter-reduce.js

const numbers = [1, 2, 3, 4, 5, 6];
const evens = numbers.filter((n) => n % 2 === 0);
console.log('evens:', evens);

const total = [1, 2, 3, 4].reduce((accumulator, current) => accumulator + current, 0);
console.log('sum via reduce:', total);

const wordCounts = ['a', 'b', 'a', 'c', 'b', 'a'].reduce((counts, word) => {
  counts[word] = (counts[word] || 0) + 1;
  return counts;
}, {});
console.log('word counts:', wordCounts);

const products = [
  { name: 'Widget', inStock: true, price: 9.99 },
  { name: 'Gadget', inStock: false, price: 19.99 },
  { name: 'Gizmo', inStock: true, price: 14.5 },
];

const inStockNames = products
  .filter((p) => p.inStock)
  .map((p) => p.name);
console.log('in-stock names:', inStockNames);

const inStockTotal = products
  .filter((p) => p.inStock)
  .map((p) => p.price)
  .reduce((sum, price) => sum + price, 0);
console.log('in-stock total price:', inStockTotal);
