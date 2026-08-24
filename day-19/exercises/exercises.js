// Day 19 Exercises
// Fill in each TODO, then run: node day-19/exercises/exercises.js

// 1. Copy and combine arrays
function copyAndCombine() {
  const a = [1, 2];
  const b = [3, 4];
  // TODO: build a copy of `a`, and a combined array of a + b, using spread
}

// 2. Merge objects
function mergeOptions() {
  const defaults = { theme: 'light', fontSize: 12 };
  const userOptions = { fontSize: 16 };
  // TODO: merge so userOptions wins on conflicts, log the result
}

// 3. Rest parameters
function multiplyAll(...numbers) {
  // TODO: multiply all arguments together and return the result
}

// 4. Rest in destructuring
function splitScores(scores) {
  // TODO: destructure the first score and "the rest" into an array,
  // return both somehow (e.g. an object or array of the two)
}

// 5. Stretch: see exercises/modules/ for the ES module part of this exercise.

copyAndCombine();
mergeOptions();
console.log('multiplyAll(2,3,4):', multiplyAll(2, 3, 4));
console.log('splitScores:', splitScores([100, 90, 80, 70]));
