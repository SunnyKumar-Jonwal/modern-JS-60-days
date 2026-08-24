// Day 18 Solutions
// Run with: node day-18/solutions/solutions.js

// 1. Template literal
function buildSentence(name, score) {
  return `${name} scored ${score} points.`;
}

// 2. Object destructuring with rename and default
function destructureSettings() {
  const settings = { theme: 'dark' };
  const { theme: colorTheme, fontSize = 14 } = settings;
  console.log('colorTheme:', colorTheme, '| fontSize:', fontSize);
}

// 3. Array destructuring
function destructureCoords() {
  const point = [40.7128, -74.006];
  const [lat, lng] = point;
  console.log('lat:', lat, '| lng:', lng);

  const triple = ['a', 'b', 'c'];
  const [firstItem, , thirdItem] = triple;
  console.log('firstItem:', firstItem, '| thirdItem:', thirdItem);
}

// 4. Function parameter destructuring
function describeBook({ title, author }) {
  return `${title} by ${author}`;
}

// 5. Stretch: swap without a temp variable
function swapDemo() {
  let a = 'first';
  let b = 'second';
  [a, b] = [b, a];
  console.log('a:', a, '| b:', b);
}

console.log(buildSentence('Ada', 95));
destructureSettings();
destructureCoords();
console.log(describeBook({ title: 'Dune', author: 'Frank Herbert' }));
swapDemo();
