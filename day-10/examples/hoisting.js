// var vs let/const hoisting, function declarations vs expressions
// Run with: node day-10/examples/hoisting.js

console.log('var before assignment:', a); // undefined, not an error
var a = 5;
console.log('var after assignment:', a);

try {
  console.log(b);
} catch (error) {
  console.log('Caught TDZ error:', error.message);
}
let b = 5;
console.log('b after its declaration:', b);

console.log('hoistedFunction():', hoistedFunction());
function hoistedFunction() {
  return 'function declarations are fully hoisted';
}

try {
  notHoistedYet();
} catch (error) {
  console.log('Caught error calling function expression early:', error.message);
}
const notHoistedYet = function () {
  return 'function expressions follow their variable hoisting rules';
};
console.log(notHoistedYet());
