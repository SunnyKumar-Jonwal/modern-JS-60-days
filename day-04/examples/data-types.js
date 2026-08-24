// The 7 primitive types + object
// Run with: node day-04/examples/data-types.js

const str = 'hello';
const num = 42;
const bool = true;
let notAssigned;
const empty = null;
const uniqueId = Symbol('id');
const big = 123n;
const obj = { key: 'value' };
const arr = [1, 2, 3];

console.log(typeof str);        // 'string'
console.log(typeof num);        // 'number'
console.log(typeof bool);       // 'boolean'
console.log(typeof notAssigned); // 'undefined'
console.log(typeof empty);      // 'object' — the famous null bug
console.log(typeof uniqueId);   // 'symbol'
console.log(typeof big);        // 'bigint'
console.log(typeof obj);        // 'object'
console.log(typeof arr);        // 'object' — arrays are objects too

console.log('Array.isArray(arr):', Array.isArray(arr)); // true
console.log('Array.isArray(obj):', Array.isArray(obj)); // false

// Coercion preview (Day 5 goes deeper)
console.log("'5' + 3 =", '5' + 3); // '53' — string concatenation
console.log("'5' - 3 =", '5' - 3); // 2   — numeric subtraction
