// Day 33 Solutions
// Run with: node day-33/solutions/solutions.js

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

// 1. Flatten the pyramid
step1()
  .then((result1) => step2(result1))
  .then((result2) => step3(result2))
  .then((result3) => console.log('chain finished:', result3))
  .catch((error) => console.error('a step failed:', error));

// 2. Return a value vs a Promise
function returnValueVsPromise() {
  Promise.resolve()
    .then(() => 10)
    .then((value) => {
      console.log('got plain value:', value);
      return new Promise((resolve) => setTimeout(() => resolve(value * 3), 100));
    })
    .then((finalValue) => console.log('got delayed value:', finalValue));
}

function delayedValue(value, ms) {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}
function delayedRejection(ms) {
  return new Promise((resolve, reject) => setTimeout(() => reject(new Error('failed')), ms));
}

// 3. Promise.all
function allThree() {
  Promise.all([delayedValue('a', 100), delayedValue('b', 200), delayedValue('c', 150)]).then(
    (results) => console.log('Promise.all results:', results),
  );
}

// 4. Promise.allSettled
function allSettledThree() {
  Promise.allSettled([delayedValue('x', 100), delayedRejection(150), delayedValue('z', 120)]).then(
    (results) => results.forEach((result) => console.log('allSettled:', result.status)),
  );
}

// 5. Stretch: Promise.race
function raceTwo() {
  Promise.race([delayedValue('slow', 300), delayedValue('fast', 100)]).then((winner) =>
    console.log('Promise.race winner:', winner));
}

returnValueVsPromise();
allThree();
allSettledThree();
raceTwo();
