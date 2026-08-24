// Day 35 Solutions
// Run with: node day-35/solutions/solutions.js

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

// 1. try/catch around await, plus 5. finally for cleanup
async function safeDivide(a, b) {
  try {
    return await divideAsync(a, b);
  } catch (error) {
    return `Error: ${error.message}`;
  } finally {
    console.log('cleanup done');
  }
}

// 2. .catch() vs try/catch
function divideWithCatch(a, b) {
  divideAsync(a, b)
    .then((result) => console.log('divideWithCatch success:', result))
    .catch((error) => console.log('divideWithCatch error:', error.message));
}
async function divideWithTryCatch(a, b) {
  try {
    const result = await divideAsync(a, b);
    console.log('divideWithTryCatch success:', result);
  } catch (error) {
    console.log('divideWithTryCatch error:', error.message);
  }
}

// 3. A thrown error inside .then() is still catchable
function throwInsideThen() {
  Promise.resolve(5)
    .then(() => {
      throw new Error('thrown from inside .then()');
    })
    .catch((error) => console.log('caught:', error.message));
}

// 4. Multiple awaits, one catch
async function multiStep(a, b) {
  try {
    const step1Result = await divideAsync(a, 2);
    const step2Result = await divideAsync(step1Result, b);
    console.log('multiStep succeeded:', step2Result);
  } catch (error) {
    console.log('multiStep failed:', error.message);
  }
}

safeDivide(10, 2).then((result) => console.log(result));
safeDivide(10, 0).then((result) => console.log(result));
divideWithCatch(10, 2);
divideWithTryCatch(10, 0);
throwInsideThen();
multiStep(20, 5);
multiStep(20, 0);
