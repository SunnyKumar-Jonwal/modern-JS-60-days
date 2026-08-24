// Day 8 Exercises
// Fill in each TODO, then run: node day-08/exercises/exercises.js

// 1. Declaration vs expression
function multiply(a, b) {
  // TODO: return a * b
}

const divide = function (a, b) {
  // TODO: return a / b
};

// 2. Default parameter
function power(base, exponent) {
  // TODO: default exponent to 2, return base ** exponent
}

// 3. Early return
function absoluteValue(n) {
  // TODO: if n is negative, return -n immediately; otherwise return n
}

// 4. Function as a value
function applyOperation(fn, a, b) {
  // TODO: call fn with a and b, return the result
}

// 5. Stretch: hoisting check — call sayHello() here, before its definition below.
// TODO

function sayHello() {
  return 'called before my definition, thanks to hoisting';
}

console.log('multiply(3, 4):', multiply(3, 4));
console.log('divide(10, 2):', divide(10, 2));
console.log('power(3):', power(3));
console.log('power(2, 5):', power(2, 5));
console.log('absoluteValue(-7):', absoluteValue(-7));
const add = (a, b) => a + b; // preview, full topic Day 17
console.log('applyOperation(add, 2, 3):', applyOperation(add, 2, 3));
