// Demonstrates the JSON file store persisting across runs.
// Run with: node day-57/examples/demo.js
// Run it more than once — the count grows each time, proving persistence.

const { readAll, addItem } = require('./store');

console.log('Before adding, current items:', readAll());

const newItem = addItem({ id: Date.now(), note: 'a run happened' });
console.log('Added:', newItem);

console.log('After adding, current items:', readAll());
console.log('Total items ever added:', readAll().length);
