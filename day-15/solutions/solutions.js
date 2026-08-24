// Day 15 Solutions
// Run with: node day-15/solutions/solutions.js

// 1. Counter factory
function makeCounter() {
  let count = 0;
  return function () {
    count += 1;
    return count;
  };
}

// 2. Multiplier factory
function makeMultiplier(factor) {
  return function (n) {
    return n * factor;
  };
}

// 3. Private state — bank account
function makeBankAccount(initialBalance) {
  let balance = initialBalance;
  return {
    deposit(amount) {
      balance += amount;
      return balance;
    },
    withdraw(amount) {
      balance -= amount;
      return balance;
    },
    getBalance() {
      return balance;
    },
  };
}

// 4. The var loop bug and fix
function varLoopBug() {
  for (var i = 0; i < 3; i++) {
    setTimeout(() => console.log('varLoopBug i:', i), 0);
  }
}
function letLoopFix() {
  for (let i = 0; i < 3; i++) {
    setTimeout(() => console.log('letLoopFix i:', i), 0);
  }
}

// 5. Stretch: once()
function once(fn) {
  let called = false;
  let result;
  // Rest/spread (...args) would let this forward any number of arguments —
  // that's covered on Day 19. For now, this version assumes fn takes none.
  return function () {
    if (!called) {
      result = fn();
      called = true;
    }
    return result;
  };
}

const counter = makeCounter();
console.log('counter():', counter());
console.log('counter():', counter());

const anotherCounter = makeCounter();
console.log('anotherCounter() independent:', anotherCounter());

const double = makeMultiplier(2);
console.log('double(4):', double(4));

const account = makeBankAccount(100);
account.deposit(50);
account.withdraw(20);
console.log('account balance:', account.getBalance());

varLoopBug();
letLoopFix();

let callCount = 0;
const runOnce = once(() => {
  callCount += 1;
  return `ran ${callCount} time(s)`;
});
console.log(runOnce());
console.log(runOnce());
