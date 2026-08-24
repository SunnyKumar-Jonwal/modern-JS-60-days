// Day 32 Solutions
// Run with: node day-32/solutions/solutions.js

// 1. Create a resolving Promise
function delay(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

// 2. Create a rejecting Promise
function riskyOperation(shouldFail) {
  return new Promise((resolve, reject) => {
    if (shouldFail) {
      reject(new Error('operation failed'));
    } else {
      resolve('success');
    }
  });
}

delay(300).then(() => console.log('waited'));

riskyOperation(false)
  .then((result) => console.log('resolved:', result))
  .catch((error) => console.log('rejected:', error.message))
  .finally(() => console.log('operation complete'));

riskyOperation(true)
  .then((result) => console.log('resolved:', result))
  .catch((error) => console.log('rejected:', error.message))
  .finally(() => console.log('operation complete'));

Promise.resolve('shortcut resolve').then((v) => console.log(v));
Promise.reject(new Error('shortcut reject')).catch((e) => console.log(e.message));

console.log('1');
Promise.resolve().then(() => console.log('3 (async)'));
console.log('2');
