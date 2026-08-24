// forEach vs map
// Run with: node day-13/examples/higher-order-functions.js

const numbers = [1, 2, 3];

numbers.forEach((num) => {
  console.log('forEach side effect:', num * 2);
});

const doubled = numbers.map((num) => num * 2);
console.log('map result:', doubled);
console.log('original untouched:', numbers);

['a', 'b', 'c'].forEach((letter, index) => {
  console.log(`${index}: ${letter}`);
});

const products = [
  { name: 'Widget', price: 9.99 },
  { name: 'Gadget', price: 19.99 },
];
const names = products.map((product) => product.name);
console.log('product names:', names);

// forEach's return trap
const result = numbers.forEach((num) => num * 2);
console.log('forEach "result" (always undefined):', result);
