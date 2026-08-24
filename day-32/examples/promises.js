// Creating and consuming Promises
// Run with: node day-32/examples/promises.js

const promise = new Promise((resolve, reject) => {
  setTimeout(() => {
    const success = true;
    if (success) {
      resolve('it worked');
    } else {
      reject(new Error('it failed'));
    }
  }, 300);
});

promise
  .then((value) => {
    console.log('fulfilled with:', value);
  })
  .catch((error) => {
    console.log('rejected with:', error.message);
  })
  .finally(() => {
    console.log('runs either way — cleanup goes here');
  });

function riskyOperation(shouldFail) {
  return new Promise((resolve, reject) => {
    if (shouldFail) {
      reject(new Error('operation failed'));
    } else {
      resolve('operation succeeded');
    }
  });
}

riskyOperation(false).then((result) => console.log(result));
riskyOperation(true).catch((error) => console.log('caught:', error.message));

Promise.resolve('already resolved').then((v) => console.log(v));
Promise.reject(new Error('already rejected')).catch((e) => console.log('caught:', e.message));

// Promises always resolve their .then() asynchronously — even instantly.
console.log('1');
Promise.resolve('done').then((v) => console.log('3:', v));
console.log('2');
