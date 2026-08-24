// Day 8 Solutions
// Run with: node day-08/solutions/solutions.js

// 1. Declaration vs expression
function multiply(a, b) {
  return a * b;
}

const divide = function (a, b) {
  return a / b;
};

// 2. Default parameter
function power(base, exponent = 2) {
  return base ** exponent;
}

// 3. Early return
function absoluteValue(n) {
  if (n < 0) {
    return -n;
  }
  return n;
}

// 4. Function as a value
function applyOperation(fn, a, b) {
  return fn(a, b);
}

// 5. Stretch: hoisting check
console.log('sayHello():', sayHello()); // works even though called first
function sayHello() {
  return 'called before my definition, thanks to hoisting';
}
// Function declarations are fully hoisted — both their name AND their body
// are registered before any code in the file runs, so this call succeeds.

console.log('multiply(3, 4):', multiply(3, 4));
console.log('divide(10, 2):', divide(10, 2));
console.log('power(3):', power(3));
console.log('power(2, 5):', power(2, 5));
console.log('absoluteValue(-7):', absoluteValue(-7));
const add = (a, b) => a + b; // preview, full topic Day 17
console.log('applyOperation(add, 2, 3):', applyOperation(add, 2, 3));
