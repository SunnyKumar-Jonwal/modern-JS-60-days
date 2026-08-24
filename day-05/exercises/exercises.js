// Day 5 Exercises
// Fill in each TODO, then run: node day-05/exercises/exercises.js

// 1. Arithmetic basics
function arithmeticBasics() {
  const a = 12;
  const b = 5;
  // TODO: log sum, difference, product, quotient, remainder, and a to the 3rd power
}

// 2. == vs ===
function looseVsStrict() {
  // TODO: log '5' == 5 and '5' === 5, explain the difference in a comment
}

// 3. Truthy/falsy check
function truthyFalsyCheck() {
  const values = [0, '', null, undefined, NaN, 'hello', 1];
  // TODO: log !!value for each item in `values`
}

// 4. Nullish coalescing vs OR
function nullishVsOr() {
  const votes = 0;
  // TODO: log votes || 10 and votes ?? 10, explain why they differ
}

// 5. Stretch: ternary even/odd
function evenOrOdd(n) {
  // TODO: return 'even' or 'odd' using a single ternary expression
}

arithmeticBasics();
looseVsStrict();
truthyFalsyCheck();
nullishVsOr();
console.log('evenOrOdd(4):', evenOrOdd(4));
console.log('evenOrOdd(7):', evenOrOdd(7));
