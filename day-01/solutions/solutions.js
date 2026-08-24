// Day 1 Solutions
// Run with: node day-01/solutions/solutions.js

// 1. Greet yourself
function greetYourself() {
  const name = 'Ada';
  console.log(`Hello, ${name}! Welcome to JavaScript.`);
}

// 2. Log a warning
function logWarning() {
  console.warn('This feature is still in development.');
}

// 3. Table of languages/tools
function logLanguageTable() {
  const experience = [
    { name: 'HTML/CSS', yearsExperience: 3 },
    { name: 'Python', yearsExperience: 2 },
    { name: 'JavaScript', yearsExperience: 0.1 },
  ];
  console.table(experience);
}

// 4. Grouped logs
function logGroupedReasons() {
  console.group("Why I'm learning JavaScript");
  console.log('1. It runs in every browser, no install needed.');
  console.log('2. Node lets me use it for backend work too.');
  console.log('3. It is the most in-demand language for web jobs.');
  console.groupEnd();
}

// 5. Stretch: timed block
// (Loops haven't been covered yet — Day 7 — so this just times a few statements.)
function timedBlock() {
  console.time('greeting-block');
  const parts = ['Hello', 'from', 'the', 'timed', 'block'];
  const message = parts.join(' ');
  console.log(message);
  console.timeEnd('greeting-block');
}

greetYourself();
logWarning();
logLanguageTable();
logGroupedReasons();
timedBlock();
