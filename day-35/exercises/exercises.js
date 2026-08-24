// Day 35 Exercises
// Fill in each TODO, then run: node day-35/exercises/exercises.js

function divideAsync(a, b) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (b === 0) {
        reject(new Error('cannot divide by zero'));
      } else {
        resolve(a / b);
      }
    }, 50);
  });
}

// 1. try/catch around await
async function safeDivide(a, b) {
  // TODO: await divideAsync(a, b) in a try/catch; on error, return
  // `Error: ${error.message}` instead of throwing
}

// 2. .catch() vs try/catch — same logic, two styles
function divideWithCatch(a, b) {
  // TODO: call divideAsync, .then() log success, .catch() log the error
}
async function divideWithTryCatch(a, b) {
  // TODO: same thing, using await + try/catch instead
}

// 3. A thrown error inside .then() is still catchable
function throwInsideThen() {
  // TODO: Promise.resolve(...).then(() => { throw new Error(...) })
  // .catch() it afterward
}

// 4. Multiple awaits, one catch
async function multiStep(a, b) {
  // TODO: two sequential awaits of divideAsync inside one try, one catch
}

// 5. Stretch: finally for cleanup
// TODO: add a finally block to safeDivide (or a copy of it) that logs
// 'cleanup done' regardless of outcome

safeDivide(10, 2).then((result) => console.log(result));
safeDivide(10, 0).then((result) => console.log(result));
divideWithCatch(10, 2);
divideWithTryCatch(10, 0);
throwInsideThen();
multiStep(20, 5);
multiStep(20, 0);
