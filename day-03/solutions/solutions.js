// Day 3 Solutions
// Run with: node day-03/solutions/solutions.js

// 1. Declare and log
function declareAndLog() {
  const favoriteLanguage = 'JavaScript';
  let count = 0;
  console.log(favoriteLanguage, count);
}

// 2. Reassign the let
function reassignLet() {
  let count = 0;
  count = 5;
  console.log('count is now:', count);
}

// 3. Catch the const error
function catchConstError() {
  const locked = 'nope';
  try {
    // eslint-disable-next-line no-const-assign -- deliberately triggering the runtime error we're demonstrating
    locked = 'trying anyway';
  } catch (error) {
    console.log('Caught:', error.message, '| locked is still:', locked);
  }
}

// 4. Mutate vs. reassign
function mutateVsReassign() {
  const player = { score: 0 };
  player.score = 10; // mutation — allowed
  console.log('player after mutation:', player);
}

// 5. Stretch: var redeclare
function stretchVarRedeclare() {
  var x = 1;
  // eslint-disable-next-line no-redeclare -- deliberately re-declaring to show var allows it
  var x = 2; // no SyntaxError — var allows silent redeclaration in the same scope
  console.log('x is now:', x);
  // This is a footgun because a typo'd re-declaration of an existing var
  // silently overwrites it instead of alerting you with an error, unlike
  // let/const which throw "Identifier has already been declared."
}

declareAndLog();
reassignLet();
catchConstError();
mutateVsReassign();
stretchVarRedeclare();
