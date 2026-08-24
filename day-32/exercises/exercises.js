// Day 32 Exercises
// Fill in each TODO, then run: node day-32/exercises/exercises.js
// (Calls below are guarded with `&& result.then` so an unfinished TODO
// returning undefined doesn't crash the rest of the file — once you make
// each function actually return a Promise, the guard passes through fine.)

// 1. Create a resolving Promise
function delay(ms) {
  // TODO: return a new Promise that resolves after `ms` milliseconds
}

// 2. Create a rejecting Promise
function riskyOperation(shouldFail) {
  // TODO: return a Promise that rejects with an Error if shouldFail,
  // otherwise resolves with 'success'
}

const delayResult = delay(300);
if (delayResult && delayResult.then) {
  delayResult.then(() => console.log('waited'));
}

const success = riskyOperation(false);
if (success && success.then) {
  success
    .then((result) => console.log('resolved:', result))
    .catch((error) => console.log('rejected:', error.message))
    .finally(() => console.log('operation complete'));
}

const failure = riskyOperation(true);
if (failure && failure.then) {
  failure
    .then((result) => console.log('resolved:', result))
    .catch((error) => console.log('rejected:', error.message))
    .finally(() => console.log('operation complete'));
}

Promise.resolve('shortcut resolve').then((v) => console.log(v));
Promise.reject(new Error('shortcut reject')).catch((e) => console.log(e.message));

console.log('1');
Promise.resolve().then(() => console.log('3 (async)'));
console.log('2');
