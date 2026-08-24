// Day 10 Solutions
// Run with: node day-10/solutions/solutions.js

// 1. var hoisting
function varHoisting() {
  console.log('before:', myVar); // undefined
  var myVar = 'assigned now';
  console.log('after:', myVar);
}

// 2. TDZ with let
function tdzWithLet() {
  try {
    console.log(myLet);
  } catch (error) {
    console.log('Caught:', error.message);
  }
  let myLet = 'exists now';
  console.log('myLet after its declaration:', myLet);
}

// 3. Function declaration hoisting
console.log('sayHello():', sayHello());
function sayHello() {
  return 'hoisted!';
}

// 4. Function expression is NOT hoisted the same way
function expressionNotHoisted() {
  try {
    earlyCall();
  } catch (error) {
    console.log('Caught:', error.message);
  }
  const earlyCall = function () {
    return 'too late to call me early';
  };
  console.log(earlyCall());
}

// 5. Stretch explanation:
// `var x;` is hoisted to the top of its scope during the engine's compile
// phase, and initialized to `undefined` right away. `console.log(x)` then
// reads that `undefined` value — no error, because the variable already
// exists in memory. Only the assignment `x = 5` happens later, during the
// execution phase, when that line actually runs. This two-phase model is
// the same one from Day 1: parse/register first, execute second.

varHoisting();
tdzWithLet();
expressionNotHoisted();
