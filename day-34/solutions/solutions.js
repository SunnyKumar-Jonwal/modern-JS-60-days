// Day 34 Solutions
// Run with: node day-34/solutions/solutions.js

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// 1. A basic async function
async function getGreeting() {
  await delay(200);
  return 'hello';
}

function step1() {
  return new Promise((resolve) => setTimeout(() => resolve(1), 100));
}
function step2(prev) {
  return new Promise((resolve) => setTimeout(() => resolve(prev + 1), 100));
}
function step3(prev) {
  return new Promise((resolve) => setTimeout(() => resolve(prev + 1), 100));
}

// 2. Rewrite a chain as await
async function runSteps() {
  const result1 = await step1();
  const result2 = await step2(result1);
  const result3 = await step3(result2);
  console.log('runSteps done:', result3);
}

function fetchValue(value, ms) {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

// 3. Sequential vs concurrent timing
async function sequentialTiming() {
  const start = Date.now();
  const a = await fetchValue('a', 300);
  const b = await fetchValue('b', 300);
  console.log('sequential took ~', Date.now() - start, 'ms', a, b);
}
async function concurrentTiming() {
  const start = Date.now();
  const [a, b] = await Promise.all([fetchValue('a', 300), fetchValue('b', 300)]);
  console.log('concurrent took ~', Date.now() - start, 'ms', a, b);
}

function fetchUserName(id) {
  return new Promise((resolve) => setTimeout(() => resolve(`User${id}`), 100));
}

// 4. await inside a loop
async function loadAllUsers() {
  for (const id of [1, 2, 3]) {
    const name = await fetchUserName(id);
    console.log('loaded (sequential loop):', name);
  }
}

getGreeting().then((greeting) => console.log(greeting));
runSteps();
sequentialTiming().then(() => concurrentTiming());
loadAllUsers();
