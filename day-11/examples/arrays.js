// Mutating vs non-mutating array methods
// Run with: node day-11/examples/arrays.js

const fruits = ['apple', 'banana', 'cherry'];
console.log('original:', fruits, 'length:', fruits.length);

fruits.push('date');
console.log('after push:', fruits);
fruits.pop();
console.log('after pop:', fruits);

fruits.unshift('apricot');
console.log('after unshift:', fruits);
fruits.shift();
console.log('after shift:', fruits);

const numbers = [1, 2, 3, 4, 5];
const middle = numbers.slice(1, 4); // non-mutating — [2, 3, 4]
console.log('slice (original untouched):', middle, numbers);

const removed = numbers.splice(1, 3); // mutating — removes [2, 3, 4]
console.log('splice removed:', removed, 'numbers now:', numbers);

const messy = [10, 1, 21, 2];
// messy.slice() makes a copy so sort()'s mutation doesn't affect `messy` itself
console.log('default sort (string order!):', messy.slice().sort());
console.log('numeric sort:', messy.slice().sort((a, b) => a - b));

const users = [
  { name: 'Ada', age: 30 },
  { name: 'Grace', age: 40 },
];
let found;
for (const user of users) {
  if (user.name === 'Grace') {
    found = user;
  }
}
console.log('found user:', found);

console.log('includes "banana":', fruits.includes('banana'));
console.log('indexOf "cherry":', fruits.indexOf('cherry'));
