// Day 47 Solutions — the same four functions, bugs fixed.
// Open ../exercises/index.html (this file isn't wired to an HTML page —
// copy it over exercises.js, or run node day-47/solutions/exercises.js).

// 1. Fixed: sort descending, so slice(0, 3) is actually the top 3.
function getTopScores(scores) {
  const sorted = scores.slice().sort((a, b) => b.score - a.score);
  return sorted.slice(0, 3);
}

// 2. Fixed: divide by 100, not 1000.
function calculateDiscount(price, percent) {
  const discountAmount = (price * percent) / 100;
  return price - discountAmount;
}

// 3. Fixed: guard against a missing `last` name.
function formatName(first, last) {
  if (!last) {
    return first;
  }
  return `${first} ${last.toUpperCase()}`;
}

// 4. Fixed: logical && instead of bitwise &, returns a real boolean.
function validateAge(age) {
  const result = age >= 0 && age <= 120;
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
console.log('calculateDiscount(200, 10):', calculateDiscount(200, 10));
console.log('formatName("Ada"):', formatName('Ada'));
console.log('formatName("Ada", "Lovelace"):', formatName('Ada', 'Lovelace'));
console.log('validateAge(30):', validateAge(30));

module.exports = { getTopScores, calculateDiscount, formatName, validateAge };
