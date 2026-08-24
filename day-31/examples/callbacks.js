// Async callbacks, error-first convention, and callback hell
// Run with: node day-31/examples/callbacks.js

console.log('1. start');
setTimeout(() => {
  console.log('3. this runs later');
}, 1000);
console.log('2. immediately after setTimeout');

function fetchUserName(id, callback) {
  setTimeout(() => {
    callback(null, `User${id}`);
  }, 300);
}

fetchUserName(42, (error, name) => {
  if (error) {
    console.error('Failed:', error);
    return;
  }
  console.log('fetched name:', name);
});

function divide(a, b, callback) {
  if (b === 0) {
    callback(new Error('cannot divide by zero'));
    return;
  }
  callback(null, a / b);
}

divide(10, 2, (error, result) => {
  if (error) {
    console.error('divide error:', error.message);
    return;
  }
  console.log('10 / 2 =', result);
});

divide(10, 0, (error, result) => {
  if (error) {
    console.error('divide error:', error.message);
    return;
  }
  console.log('10 / 0 =', result);
});

// A small "pyramid of doom" — three dependent async steps, nested.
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

step1((result1) => {
  step2(result1, (result2) => {
    step3(result2, (result3) => {
      console.log('pyramid finished, final result:', result3);
    });
  });
});
