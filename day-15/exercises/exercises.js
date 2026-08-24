// Day 15 Exercises
// Fill in each TODO, then run: node day-15/exercises/exercises.js

// 1. Counter factory
function makeCounter() {
  // TODO: return a function that increments and returns a private count
}

// 2. Multiplier factory
function makeMultiplier(factor) {
  // TODO: return a function that multiplies its argument by factor
}

// 3. Private state — bank account
function makeBankAccount(initialBalance) {
  // TODO: return { deposit, withdraw, getBalance } with a private balance
}

// 4. The var loop bug
function varLoopBug() {
  // TODO: reproduce the var + setTimeout bug (logs the same final value 3x)
}
function letLoopFix() {
  // TODO: fix it by using let instead
}

// 5. Stretch: once()
function once(fn) {
  // TODO: return a version of fn that only actually calls fn the first time;
  // later calls return the first call's result without re-running fn
}

const counter = makeCounter();
console.log('counter?.():', counter && counter());

const double = makeMultiplier(2);
console.log('double?.(4):', double && double(4));

const account = makeBankAccount(100);
console.log('account:', account);

varLoopBug();
letLoopFix();

let callCount = 0;
const runOnce = once(() => {
  callCount += 1;
  return `ran ${callCount} time(s)`;
});
console.log(runOnce && runOnce());
console.log(runOnce && runOnce());
