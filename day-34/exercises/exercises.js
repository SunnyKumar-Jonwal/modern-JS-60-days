// Day 34 Exercises
// Fill in each TODO, then run: node day-34/exercises/exercises.js

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// 1. A basic async function
async function getGreeting() {
  // TODO: await delay(200), then return 'hello'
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
  // TODO: sequential await step1() -> step2() -> step3(), log the final result
}

function fetchValue(value, ms) {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

// 3. Sequential vs concurrent timing
async function sequentialTiming() {
  // TODO: await two fetchValue(..., 300) calls one at a time, log elapsed ms
}
async function concurrentTiming() {
  // TODO: await Promise.all of the same two calls, log elapsed ms
}

function fetchUserName(id) {
  return new Promise((resolve) => setTimeout(() => resolve(`User${id}`), 100));
}

// 4. await inside a loop
async function loadAllUsers() {
  // TODO: for...of over [1, 2, 3], await fetchUserName(id) each time, log it
}

// 5. Stretch: see Day 33 solutions for the allSettled version to rewrite
// with async/await + Promise.all here if you want the extra practice.

getGreeting().then((greeting) => console.log(greeting));
runSteps();
sequentialTiming().then(() => concurrentTiming());
loadAllUsers();
