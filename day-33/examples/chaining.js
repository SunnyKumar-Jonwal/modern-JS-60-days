// Chaining Promises, and the combinators: all, allSettled, race
// Run with: node day-33/examples/chaining.js

function step1() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('step 1 done');
      resolve(1);
    }, 100);
  });
}
function step2(prev) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('step 2 done, using result from step 1:', prev);
      resolve(prev + 1);
    }, 100);
  });
}
function step3(prev) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('step 3 done, using result from step 2:', prev);
      resolve(prev + 1);
    }, 100);
  });
}

step1()
  .then((result1) => step2(result1))
  .then((result2) => step3(result2))
  .then((result3) => {
    console.log('chain finished, final result:', result3);
  })
  .catch((error) => {
    console.error('a step failed:', error);
  });

// Returning a plain value vs. a Promise both work in a .then() chain
Promise.resolve()
  .then(() => 42) // plain value
  .then((value) => {
    console.log('got plain value:', value);
    return new Promise((resolve) => setTimeout(() => resolve(value * 2), 100));
  })
  .then((doubled) => {
    console.log('got value after an intermediate Promise:', doubled);
  });

function delayedValue(value, ms) {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

Promise.all([delayedValue('a', 100), delayedValue('b', 200), delayedValue('c', 150)]).then(
  (results) => {
    console.log('Promise.all results:', results);
  },
);

function delayedRejection(ms) {
  return new Promise((_, reject) => setTimeout(() => reject(new Error('failed')), ms));
}

Promise.allSettled([delayedValue('x', 100), delayedRejection(150), delayedValue('z', 120)]).then(
  (results) => {
    results.forEach((result) => console.log('allSettled:', result.status));
  },
);

Promise.race([delayedValue('slow', 300), delayedValue('fast', 100)]).then((winner) => {
  console.log('Promise.race winner:', winner);
});
