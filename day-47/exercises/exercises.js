// Day 47 Exercises — each function below has a planted bug.
// Open exercises/index.html, DevTools open (F12). Find each bug using the
// DevTools technique named in the README (console.table, breakpoints,
// the debugger statement, console.assert) BEFORE fixing the code.

// 1. Find it with console.table — should return the top 3 highest scores.
function getTopScores(scores) {
  const sorted = scores.slice().sort((a, b) => a.score - b.score); // bug: ascending, not descending
  console.table(sorted); // <- inspect this to see the order is backwards
  return sorted.slice(0, 3);
}

// 2. Find it with a breakpoint — should discount `percent`% off `price`.
function calculateDiscount(price, percent) {
  const discountAmount = price * percent / 1000; // bug: should be / 100
  return price - discountAmount;
}

// 3. Find it with the debugger statement — crashes on some inputs.
function formatName(first, last) {
  // eslint-disable-next-line no-debugger -- intentional teaching aid for this lesson
  debugger; // step through here with `last` = undefined to see the crash coming
  return `${first} ${last.toUpperCase()}`;
}

// 4. Find it with console.assert — should always return a real boolean.
function validateAge(age) {
  const result = age >= 0 & age <= 120; // bug: bitwise & instead of logical &&
  console.assert(typeof result === 'boolean', 'validateAge did not return a boolean:', result);
  return result;
}

const scores = [
  { name: 'Ada', score: 72 },
  { name: 'Grace', score: 95 },
  { name: 'Alan', score: 88 },
  { name: 'Linus', score: 60 },
  { name: 'Barbara', score: 91 },
];
console.log('getTopScores:', getTopScores(scores));

console.log('calculateDiscount(200, 10):', calculateDiscount(200, 10)); // expect 180

try {
  console.log(formatName('Ada')); // no last name — triggers the crash
} catch (error) {
  console.error('formatName crashed:', error.message);
}

console.log('validateAge(30):', validateAge(30));
