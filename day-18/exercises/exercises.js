// Day 18 Exercises
// Fill in each TODO, then run: node day-18/exercises/exercises.js

// 1. Template literal
function buildSentence(name, score) {
  // TODO: return a sentence using a template literal, not + concatenation
}

// 2. Object destructuring with rename and default
function destructureSettings() {
  const settings = { theme: 'dark' };
  // TODO: destructure theme (renamed to colorTheme) and fontSize (default 14)
  // in one statement, then log both
}

// 3. Array destructuring
function destructureCoords() {
  const point = [40.7128, -74.006];
  // TODO: destructure into lat, lng

  const triple = ['a', 'b', 'c'];
  // TODO: destructure first and third, skipping second
}

// 4. Function parameter destructuring
function describeBook({ title, author }) {
  // TODO: return a string combining title and author
}

// 5. Stretch: swap without a temp variable
function swapDemo() {
  let a = 'first';
  let b = 'second';
  // TODO: swap a and b using array destructuring, then log both
}

console.log(buildSentence('Ada', 95));
destructureSettings();
destructureCoords();
console.log(describeBook({ title: 'Dune', author: 'Frank Herbert' }));
swapDemo();
