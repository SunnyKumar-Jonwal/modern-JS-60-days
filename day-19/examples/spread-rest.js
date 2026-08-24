// Spread (expanding) and rest (collecting)
// Run with: node day-19/examples/spread-rest.js

const nums = [1, 2, 3];
const copy = [...nums];
const combined = [...nums, 4, 5];
console.log('copy:', copy, '| combined:', combined);
console.log('spread as args:', Math.max(...nums));

const base = { a: 1, b: 2 };
const merged = { ...base, c: 3 };
const overridden = { ...base, a: 99 };
console.log('merged:', merged, '| overridden:', overridden);

function sum(...numbers) {
  return numbers.reduce((total, n) => total + n, 0);
}
console.log('sum(1,2,3,4):', sum(1, 2, 3, 4));

const [first, ...rest] = [1, 2, 3, 4];
console.log('first:', first, '| rest:', rest);

const { id, ...otherFields } = { id: 1, name: 'Ada', age: 30 };
console.log('id:', id, '| otherFields:', otherFields);

// Shallow copy gotcha
const original = { nested: { count: 1 } };
const shallowCopy = { ...original };
shallowCopy.nested.count = 99;
console.log('original.nested.count also changed:', original.nested.count);
