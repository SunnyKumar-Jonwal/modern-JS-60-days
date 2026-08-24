// Error handling across callbacks, Promises, and async/await
// Run with: node day-35/examples/error-handling.js

// 1. Callbacks — error-first
function doSomething(callback) {
  setTimeout(() => callback(null, 'callback result'), 50);
}
doSomething((error, result) => {
  if (error) {
    console.error(error);
    return;
  }
  console.log('callback style:', result);
});

// 2. Promises — .catch()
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

divideAsync(10, 2)
  .then((result) => console.log('promise style success:', result))
  .catch((error) => console.error('promise style error:', error.message));

divideAsync(10, 0)
  .then((result) => console.log('promise style success:', result))
  .catch((error) => console.error('promise style error:', error.message));

// 3. async/await — try/catch
async function run() {
  try {
    const result = await divideAsync(20, 4);
    console.log('async/await success:', result);
  } catch (error) {
    console.error('async/await error:', error.message);
  }
}
run();

async function runFailing() {
  try {
    const result = await divideAsync(20, 0);
    console.log('async/await success:', result);
  } catch (error) {
    console.error('async/await error:', error.message);
  }
}
runFailing();

// A thrown error inside .then() is still catchable downstream
Promise.resolve(5)
  .then((value) => {
    if (value > 0) {
      throw new Error('thrown from inside .then()');
    }
    return value;
  })
  .catch((error) => console.log('caught a thrown error:', error.message));

// Multiple awaits, one catch, plus finally
async function multiStep(a, b) {
  try {
    const step1Result = await divideAsync(a, 2);
    const step2Result = await divideAsync(step1Result, b);
    console.log('multiStep succeeded:', step2Result);
  } catch (error) {
    console.error('multiStep failed at some step:', error.message);
  } finally {
    console.log('multiStep cleanup done');
  }
}
multiStep(20, 5); // both steps succeed
multiStep(20, 0); // second step fails
