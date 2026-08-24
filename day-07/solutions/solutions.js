// Day 7 Solutions
// Run with: node day-07/solutions/solutions.js

// 1. Count with for
function countWithFor() {
  for (let i = 1; i <= 10; i++) {
    console.log(i);
  }
}

// 2. Sum with while
function sumWithWhile() {
  let total = 0;
  let i = 1;
  while (i <= 100) {
    total += i;
    i++;
  }
  console.log('sum 1-100:', total);
}

// 3. for...of over an array
function greetEachName() {
  const names = ['Ada', 'Grace', 'Alan'];
  for (const name of names) {
    console.log(`Hello, ${name}!`);
  }
}

// 4. for...in over an object
function logFruitPrices() {
  const prices = { apple: 1, banana: 0.5, cherry: 3 };
  for (const fruit in prices) {
    console.log(`${fruit} costs $${prices[fruit]}`);
  }
}

// 5. Stretch: break/continue
function breakAndContinueDemo() {
  for (let i = 1; i <= 20; i++) {
    if (i % 3 === 0) continue;
    if (i > 15) break;
    console.log(i);
  }
}

countWithFor();
sumWithWhile();
greetEachName();
logFruitPrices();
breakAndContinueDemo();
