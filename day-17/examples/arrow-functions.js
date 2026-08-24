// Arrow function syntax variations and behavior differences
// Run with: node day-17/examples/arrow-functions.js

const add = (a, b) => {
  return a + b;
};
const add2 = (a, b) => a + b;
console.log('add(2,3):', add(2, 3), '| add2(2,3):', add2(2, 3));

const square = (n) => n * n;
console.log('square(5):', square(5));

const sayHi = () => 'hi';
console.log(sayHi());

const makePoint = (x, y) => ({ x, y });
console.log('makePoint(1,2):', makePoint(1, 2));

const numbers = [1, 2, 3];
console.log('cubed:', numbers.map((n) => n ** 3));

const counter = {
  value: 10,
  regularMethod() {
    return this.value;
  },
  arrowMethod: () => {
    return this.value; // `this` here is NOT `counter` — inherited from module scope
  },
};
console.log('regularMethod():', counter.regularMethod());
console.log('arrowMethod():', counter.arrowMethod());

function outerRegular() {
  const arrowInside = () => arguments.length; // inherits outerRegular's arguments
  const regularInside = function () {
    return arguments.length; // has its own, separate arguments — called with none
  };
  console.log('arrow sees outer arguments.length:', arrowInside());
  console.log('nested regular fn has its own (empty) arguments.length:', regularInside());
}
outerRegular(1, 2, 3);
