// Day 3 Exercises
// Fill in each TODO, then run: node day-03/exercises/exercises.js

// 1. Declare and log a const (favorite language) and a let (count, starts at 0).
function declareAndLog() {
  // TODO
}

// 2. Reassign the let count to a new number and log it.
function reassignLet() {
  // TODO
}

// 3. Catch the const reassignment error.
function catchConstError() {
  const locked = 'nope';
  try {
    // TODO: attempt to reassign `locked` here and log the caught error's message
  } catch (error) {
    // TODO
  }
}

// 4. Mutate an object stored in a const, then log it.
function mutateVsReassign() {
  // TODO: const player = { score: 0 }; mutate player.score, then log player
}

// 5. Stretch: redeclare the same name twice with var, no error.
function stretchVarRedeclare() {
  // TODO: declare `var x` twice with different values, log the final value,
  // and add a comment explaining why this is a footgun compared to let/const.
}

declareAndLog();
reassignLet();
catchConstError();
mutateVsReassign();
stretchVarRedeclare();
