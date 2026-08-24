// Day 4 Solutions
// Run with: node day-04/solutions/solutions.js

// 1. Type roll call
function typeRollCall() {
  const str = 'hi';
  const num = 10;
  const bool = false;
  let notAssigned;
  const empty = null;
  const uniqueId = Symbol('id');
  const big = 1n;

  console.log(typeof str, typeof num, typeof bool, typeof notAssigned, typeof empty, typeof uniqueId, typeof big);
}

// 2. The null bug
function theNullBug() {
  console.log('typeof null:', typeof null);
  // typeof null returns 'object' because of a bug baked into the very first
  // version of JS in 1995; fixing it now would break existing websites, so
  // it stays. To check for null specifically, compare with === null instead.
}

// 3. Array vs. object check
function arrayVsObjectCheck() {
  const anArray = [1, 2, 3];
  const anObject = { a: 1 };
  console.log('typeof anArray:', typeof anArray);   // 'object'
  console.log('typeof anObject:', typeof anObject); // 'object'
  console.log('Array.isArray(anArray):', Array.isArray(anArray)); // true
  console.log('Array.isArray(anObject):', Array.isArray(anObject)); // false
}

// 4. undefined vs. null
function returnsUndefined() {
  // no return statement — implicitly returns undefined
}

function returnsNull() {
  return null; // explicit "empty, on purpose"
}

// 5. Stretch: coercion preview
function coercionPreview() {
  console.log("'5' + 3 =", '5' + 3); // '53' — + prefers string concatenation when either side is a string
  console.log("'5' - 3 =", '5' - 3); // 2   — '-' only makes sense numerically, so '5' is coerced to a number
}

typeRollCall();
theNullBug();
arrayVsObjectCheck();
console.log('returnsUndefined():', returnsUndefined());
console.log('returnsNull():', returnsNull());
coercionPreview();
