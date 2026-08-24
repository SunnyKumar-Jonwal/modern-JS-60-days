// Template literals + object/array destructuring
// Run with: node day-18/examples/destructuring-templates.js

const userName = 'Ada';
const age = 30;
console.log(`${userName} is ${age} years old.`);
console.log(`Expression math: ${2 + 2}`);

const multiline = `line one
line two`;
console.log(multiline);

const person = { name: 'Ada', age: 30, city: 'Remote' };
const { name: personName, age: personAge } = person;
console.log('destructured:', personName, personAge);

const { name: fullName } = person;
console.log('renamed:', fullName);

const { country = 'Unknown' } = person;
console.log('default value:', country);

function greet({ name: greetName, age: greetAge }) {
  return `${greetName} is ${greetAge}`;
}
console.log(greet(person));

const [first, second] = ['a', 'b', 'c'];
console.log('array destructure:', first, second);

const [, , third] = ['a', 'b', 'c'];
console.log('skip with empty slots:', third);

let x = 1;
let y = 2;
[x, y] = [y, x];
console.log('swapped:', x, y);

const nested = { address: { city: 'Berlin', zip: '10115' } };
const { address: { city } } = nested;
console.log('nested destructure:', city);
