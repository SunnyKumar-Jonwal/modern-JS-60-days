// Day 9 Solutions
// Run with: node day-09/solutions/solutions.js

// 1. var leaks out of a block
function varLeaksOut() {
  { // a bare block — var ignores block boundaries entirely
    var leaked = 'I leaked out of the block';
  }
  console.log(leaked);
}

// 2. let stays in the block
function letStaysIn() {
  {
    let contained = 'I stay inside the block';
    console.log('inside block:', contained);
  }
  try {
    console.log(contained); // eslint-disable-line no-undef
  } catch (error) {
    console.log('Caught:', error.message);
  }
}

// 3. Nested function access
function outer() {
  const secret = 'outer secret';
  function inner() {
    console.log('inner sees:', secret);
  }
  inner();
}

// 4. Shadowing
function shadowingDemo() {
  const value = 'outer value';
  {
    const value = 'inner value'; // shadows the outer const inside this block
    console.log('inside block:', value);
  }
  console.log('outside block, unchanged:', value);
}

// 5. Stretch: accidental global
function createsAccidentalGlobal() {
  leakedGlobal = 'created without var/let/const'; // eslint-disable-line no-undef
}

varLeaksOut();
letStaysIn();
outer();
shadowingDemo();
createsAccidentalGlobal();
console.log('leakedGlobal from outside:', leakedGlobal); // eslint-disable-line no-undef
