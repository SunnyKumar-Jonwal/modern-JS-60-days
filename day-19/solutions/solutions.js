// Day 19 Solutions
// Run with: node day-19/solutions/solutions.js

// 1. Copy and combine arrays
function copyAndCombine() {
  const a = [1, 2];
  const b = [3, 4];
  const copyOfA = [...a];
  const combined = [...a, ...b];
  console.log('copyOfA:', copyOfA, '| combined:', combined);
}

// 2. Merge objects
function mergeOptions() {
  const defaults = { theme: 'light', fontSize: 12 };
  const userOptions = { fontSize: 16 };
  const merged = { ...defaults, ...userOptions };
  console.log('merged:', merged);
}

// 3. Rest parameters
function multiplyAll(...numbers) {
  return numbers.reduce((product, n) => product * n, 1);
}

// 4. Rest in destructuring
function splitScores(scores) {
  const [highest, ...remaining] = scores;
  return { highest, remaining };
}

copyAndCombine();
mergeOptions();
console.log('multiplyAll(2,3,4):', multiplyAll(2, 3, 4));
console.log('splitScores:', splitScores([100, 90, 80, 70]));
