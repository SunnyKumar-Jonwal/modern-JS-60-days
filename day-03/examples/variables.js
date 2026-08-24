// var vs let vs const
// Run with: node day-03/examples/variables.js

var oldStyle = 'works, but avoid it';
let mutable = 'can be reassigned';
const fixed = 'cannot be reassigned';

console.log(oldStyle, mutable, fixed);

mutable = 'reassigned!';
console.log('after reassignment:', mutable);

try {
  // eslint-disable-next-line no-const-assign -- deliberately triggering the runtime error we're demonstrating
  fixed = 'trying to change a const';
} catch (error) {
  console.log('Caught error reassigning const:', error.message);
}

// const locks the BINDING, not the value's contents.
const person = { name: 'Ada' };
person.name = 'Grace'; // allowed — mutating, not reassigning
console.log('mutated object, same binding:', person);

// var redeclaration — silently allowed, unlike let/const.
var count = 1;
// eslint-disable-next-line no-redeclare -- deliberately re-declaring to show var allows it
var count = 2; // no error, even though this looks like a mistake
console.log('var redeclared without error, count is now:', count);
