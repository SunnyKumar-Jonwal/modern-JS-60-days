// Arithmetic, comparison, logical, ternary
// Run with: node day-05/examples/operators.js

console.log('7 + 3 =', 7 + 3);
console.log('7 % 3 =', 7 % 3);
console.log('2 ** 8 =', 2 ** 8);

console.log("'5' == 5:", '5' == 5);   // true — coerced
console.log("'5' === 5:", '5' === 5); // false — different types

console.log('!!0:', !!0);       // false
console.log("!!'':", !!'');     // false
console.log('!!NaN:', !!NaN);   // false
console.log("!!'0':", !!'0');   // true — non-empty string is truthy
console.log('!![]:', !![]);     // true — empty array is truthy
console.log('!!{}:', !!{});     // true — empty object is truthy

const votes = 0;
console.log('votes || 10:', votes || 10); // 10 — 0 is falsy
console.log('votes ?? 10:', votes ?? 10); // 0  — 0 is not null/undefined

const age = 20;
const label = age >= 18 ? 'adult' : 'minor';
console.log('label:', label);
