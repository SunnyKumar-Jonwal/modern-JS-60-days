// Day 31 Solutions
// Run with: node day-31/solutions/solutions.js

// 1. Basic async callback
function basicAsyncCallback() {
  setTimeout(() => {
    console.log('delayed message');
  }, 500);
  console.log('immediate message');
}

// 2. A function that takes a callback
function fetchUserName(id, callback) {
  setTimeout(() => {
    callback(null, `User${id}`);
  }, 200);
}

// 3. Error-first convention
function divide(a, b, callback) {
  if (b === 0) {
    callback(new Error('cannot divide by zero'));
    return;
  }
  callback(null, a / b);
}

// 4. Build a small pyramid
function step1(callback) {
  setTimeout(() => {
    console.log('step 1 done');
    callback(1);
  }, 100);
}
function step2(prev, callback) {
  setTimeout(() => {
    console.log('step 2 done, using result from step 1:', prev);
    callback(prev + 1);
  }, 100);
}
function step3(prev, callback) {
  setTimeout(() => {
    console.log('step 3 done, using result from step 2:', prev);
    callback(prev + 1);
  }, 100);
}
// 5. Stretch: with error handling added, every level would need its own
// if (error) { ... return; } check (repeated logic at every depth), AND
// an error from a deeply nested step has to be manually passed back up
// through every enclosing callback to reach one place that actually
// handles it — there's no single try/catch that covers the whole chain.

basicAsyncCallback();

fetchUserName(7, (error, name) => {
  if (error) {
    console.error(error);
    return;
  }
  console.log('fetched:', name);
});

divide(10, 2, (error, result) => {
  if (error) {
    console.error(error.message);
    return;
  }
  console.log('result:', result);
});

step1((result1) => {
  step2(result1, (result2) => {
    step3(result2, (result3) => {
      console.log('pyramid finished:', result3);
    });
  });
});
