// Day 9 Exercises
// Fill in each TODO, then run: node day-09/exercises/exercises.js

// 1. var leaks out of a block
function varLeaksOut() {
  // TODO: declare `var leaked` inside an if(true) block, then log it right after
}

// 2. let stays in the block
function letStaysIn() {
  // TODO: declare `let contained` inside an if(true) block; after the block,
  // try/catch an attempt to log it and print the caught error's message
}

// 3. Nested function access
function outer() {
  const secret = 'outer secret';
  function inner() {
    // TODO: log `secret` from here
  }
  inner();
}

// 4. Shadowing
function shadowingDemo() {
  // TODO: declare a const in the function scope, then shadow it with a
  // same-named const inside a bare { } block; log both to show the outer
  // value is unchanged
}

// 5. Stretch: accidental global
function createsAccidentalGlobal() {
  // TODO: assign to a variable WITHOUT var/let/const
}

varLeaksOut();
letStaysIn();
outer();
shadowingDemo();
createsAccidentalGlobal();
// TODO: log the leaked variable here, outside the function
