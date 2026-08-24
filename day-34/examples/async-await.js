// async/await — sugar over Promises
// Run with: node day-34/examples/async-await.js

async function greet() {
  return 'hello';
}
greet().then((value) => console.log('greet() resolves to:', value));

async function run() {
  const value = await Promise.resolve('done');
  console.log('awaited value:', value);
}
run();

function step1() {
  return new Promise((resolve) => setTimeout(() => resolve(1), 100));
}
function step2(prev) {
  return new Promise((resolve) => setTimeout(() => resolve(prev + 1), 100));
}
function step3(prev) {
  return new Promise((resolve) => setTimeout(() => resolve(prev + 1), 100));
}

async function runSteps() {
  const result1 = await step1();
  const result2 = await step2(result1);
  const result3 = await step3(result2);
  console.log('runSteps done:', result3);
}
runSteps();

function fetchValue(value, ms) {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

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

async function timingDemo() {
  await sequentialTiming(); // ~600ms
  await concurrentTiming(); // ~300ms
}
timingDemo();

function fetchUserName(id) {
  return new Promise((resolve) => setTimeout(() => resolve(`User${id}`), 100));
}

async function loadAllUsers() {
  for (const id of [1, 2, 3]) {
    const name = await fetchUserName(id);
    console.log('loaded (sequential loop):', name);
  }
}
loadAllUsers();
