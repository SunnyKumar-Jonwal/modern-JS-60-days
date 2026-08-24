// Day 10 Exercises
// Fill in each TODO, then run: node day-10/exercises/exercises.js

// 1. var hoisting
function varHoisting() {
  // TODO: log a var before declaring/assigning it, assign it, log again
}

// 2. TDZ with let
function tdzWithLet() {
  // TODO: try/catch logging a let before its declaration line, log the error
}

// 3. Function declaration hoisting
// TODO: call sayHello() here, before its definition below

function sayHello() {
  return 'hoisted!';
}

// 4. Function expression is NOT hoisted the same way
function expressionNotHoisted() {
  // TODO: try/catch calling a const function expression before its
  // definition (inside this function), log the caught error's message
}

// 5. Stretch: explain in a comment why `var x; console.log(x); x = 5;`
// logs undefined instead of throwing.
// TODO: your explanation here

varHoisting();
tdzWithLet();
expressionNotHoisted();
