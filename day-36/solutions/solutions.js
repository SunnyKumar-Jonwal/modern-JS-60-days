// Day 36 Solutions
// Run with: node day-36/solutions/solutions.js

// 1. Basic ordering
// Prediction: sync1, sync2, timeout
function basicOrdering() {
  console.log('sync1');
  setTimeout(() => console.log('timeout'), 0);
  console.log('sync2');
}

// 2. Microtask vs macrotask
// Prediction: microtask, macrotask (Promise callback beats the timer)
function microtaskVsMacrotask() {
  setTimeout(() => console.log('macrotask'), 0);
  Promise.resolve().then(() => console.log('microtask'));
}

// 3. Multiple microtasks before one macrotask
// Prediction: microtask 1, microtask 2, macrotask (both microtasks drain first)
function multipleMicrotasks() {
  setTimeout(() => console.log('macrotask'), 0);
  Promise.resolve()
    .then(() => console.log('microtask 1'))
    .then(() => console.log('microtask 2'));
}

// 4. await and the microtask queue
// Prediction: sync part runs immediately; 'after await' runs as a microtask,
// after all synchronous code finishes but before any macrotask
async function awaitOrdering() {
  console.log('awaitOrdering: sync part');
  await null;
  console.log('awaitOrdering: after await');
}

basicOrdering();
microtaskVsMacrotask();
multipleMicrotasks();
console.log('before awaitOrdering()');
awaitOrdering();
console.log('after awaitOrdering() call (still sync)');
