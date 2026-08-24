// Day 36 Exercises
// For each function: write your PREDICTED output order as a comment first,
// THEN fill in the TODO so it actually produces that output, run, and check.
// node day-36/exercises/exercises.js

// 1. Basic ordering
// My prediction: TODO (e.g. "sync1, sync2, timeout")
function basicOrdering() {
  console.log('sync1');
  // TODO: setTimeout logging 'timeout' with a 0ms delay
  console.log('sync2');
}

// 2. Microtask vs macrotask
// My prediction: TODO
function microtaskVsMacrotask() {
  // TODO: schedule a setTimeout(fn, 0) logging 'macrotask'
  // TODO: schedule a Promise.resolve().then(fn) logging 'microtask'
  // (order them however you like — the point is observing which runs first)
}

// 3. Multiple microtasks before one macrotask
// My prediction: TODO
function multipleMicrotasks() {
  // TODO: setTimeout(fn, 0) logging 'macrotask'
  // TODO: Promise.resolve().then(fn1).then(fn2) logging two microtask messages
}

// 4. await and the microtask queue
// My prediction: TODO
async function awaitOrdering() {
  console.log('awaitOrdering: sync part');
  // TODO: await null, then log 'awaitOrdering: after await'
}

// 5. Stretch: build your own confusing mix of 5 statements below,
// predict the order in a comment, then verify.

basicOrdering();
microtaskVsMacrotask();
multipleMicrotasks();
console.log('before awaitOrdering()');
awaitOrdering();
console.log('after awaitOrdering() call (still sync)');
