// Day 33 Exercises
// Fill in each TODO, then run: node day-33/exercises/exercises.js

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

// 1. Flatten the pyramid — chain step1 -> step2 -> step3 with one .catch()
// TODO

// 2. Return a value vs a Promise
function returnValueVsPromise() {
  // TODO: Promise.resolve().then(() => 10).then(...) then return a delayed
  // Promise from that .then(), then log the final delayed value
}

function delayedValue(value, ms) {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}
function delayedRejection(ms) {
  return new Promise((resolve, reject) => setTimeout(() => reject(new Error('failed')), ms));
}

// 3. Promise.all
function allThree() {
  // TODO: Promise.all three delayedValue(...) calls with different ms, log results
}

// 4. Promise.allSettled
function allSettledThree() {
  // TODO: Promise.allSettled with one delayedRejection mixed in, log each status
}

// 5. Stretch: Promise.race
function raceTwo() {
  // TODO: Promise.race two delayedValue(...) calls with different ms, log the winner
}

returnValueVsPromise();
allThree();
allSettledThree();
raceTwo();
