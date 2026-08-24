// Global, function, and block scope; lexical scoping; accidental globals
// Run with: node day-09/examples/scope.js

function varLeaksOut() {
  { // a bare block — var ignores block boundaries entirely
    var x = 'function-scoped';
  }
  console.log('var after the block:', x); // still visible
}
varLeaksOut();

function letStaysIn() {
  {
    let y = 'block-scoped';
    console.log('let inside the block:', y);
  }
  try {
    console.log(y); // eslint-disable-line no-undef
  } catch (error) {
    console.log('Caught (let did not leak):', error.message);
  }
}
letStaysIn();

function outer() {
  const message = 'from outer';
  function inner() {
    console.log('inner can see:', message); // lexical scoping
  }
  inner();
}
outer();

// Shadowing
function shadowingDemo() {
  const label = 'outer label';
  {
    const label = 'inner label'; // shadows the outer one inside this block
    console.log('inside block:', label);
  }
  console.log('outside block, unchanged:', label);
}
shadowingDemo();

// Accidental global (only works in non-strict mode, which is Node's default
// for CommonJS files without 'use strict')
function createsAccidentalGlobal() {
  leaked = 'oops, no declaration keyword'; // eslint-disable-line no-undef
}
createsAccidentalGlobal();
console.log('accidental global visible outside the function:', leaked); // eslint-disable-line no-undef
