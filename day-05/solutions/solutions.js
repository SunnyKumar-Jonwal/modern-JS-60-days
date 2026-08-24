// Day 5 Solutions
// Run with: node day-05/solutions/solutions.js

// 1. Arithmetic basics
function arithmeticBasics() {
  const a = 12;
  const b = 5;
  console.log('sum:', a + b);
  console.log('difference:', a - b);
  console.log('product:', a * b);
  console.log('quotient:', a / b);
  console.log('remainder:', a % b);
  console.log('a ** 3:', a ** 3);
}

// 2. == vs ===
function looseVsStrict() {
  console.log("'5' == 5:", '5' == 5);   // true — '==' coerces '5' to a number first
  console.log("'5' === 5:", '5' === 5); // false — '===' compares type too, string !== number
}

// 3. Truthy/falsy check
function truthyFalsyCheck() {
  const values = [0, '', null, undefined, NaN, 'hello', 1];
  // Array methods like forEach come in Day 13 — for now, check each by index.
  console.log(JSON.stringify(values[0]), '->', !!values[0]);
  console.log(JSON.stringify(values[1]), '->', !!values[1]);
  console.log(JSON.stringify(values[2]), '->', !!values[2]);
  console.log(JSON.stringify(values[3]), '->', !!values[3]);
  console.log(JSON.stringify(values[4]), '->', !!values[4]);
  console.log(JSON.stringify(values[5]), '->', !!values[5]);
  console.log(JSON.stringify(values[6]), '->', !!values[6]);
}

// 4. Nullish coalescing vs OR
function nullishVsOr() {
  const votes = 0;
  console.log('votes || 10:', votes || 10); // 10 — || treats 0 as falsy, falls through
  console.log('votes ?? 10:', votes ?? 10); // 0  — ?? only falls through on null/undefined
}

// 5. Stretch: ternary even/odd
function evenOrOdd(n) {
  return n % 2 === 0 ? 'even' : 'odd';
}

arithmeticBasics();
looseVsStrict();
truthyFalsyCheck();
nullishVsOr();
console.log('evenOrOdd(4):', evenOrOdd(4));
console.log('evenOrOdd(7):', evenOrOdd(7));
