// Day 2 Solutions
// Run with: node day-02/solutions/solutions.js

// 1. Fixed syntax
function fixTheSyntax() {
  const greeting = 'hi';
  console.log(greeting);
}

// 2. Expression vs. statement
function expressionVsStatement() {
  2 + 2; // an expression on its own — legal, but its value is discarded
  const sum = 2 + 2; // a statement that captures the expression's value
  console.log('sum:', sum);
}

// 3. Comment practice
function commentPractice() {
  const total = 10 * 4; // multiplies 10 by 4 and stores the result in total
  /*
  console.log('This should NOT print once commented out:', total);
  console.log('Neither should this one');
  */
  console.log('commentPractice ran, total was computed as', total);
}

// 4. Case sensitivity fix
function caseSensitivityBug() {
  const userName = 'Sam';
  console.log(userName); // matches the declared casing exactly
}

// 5. Stretch: fixed ASI trap
function stretchAsiTrap() {
  // The value must be on the same line as `return` — otherwise ASI inserts
  // a semicolon right after `return` and the function returns undefined.
  return { value: 42 };
}

fixTheSyntax();
expressionVsStatement();
commentPractice();
caseSensitivityBug();
console.log('stretchAsiTrap():', stretchAsiTrap());
