// Closures: counters, factories, private state, the var loop bug
// Run with: node day-15/examples/closures.js

function makeCounter() {
  let count = 0;
  return function () {
    count += 1;
    return count;
  };
}

const counter = makeCounter();
console.log('counter():', counter());
console.log('counter():', counter());
console.log('counter():', counter());

const anotherCounter = makeCounter();
console.log('anotherCounter() is independent:', anotherCounter());

function makeMultiplier(factor) {
  return function (n) {
    return n * factor;
  };
}
const double = makeMultiplier(2);
const triple = makeMultiplier(3);
console.log('double(5):', double(5));
console.log('triple(5):', triple(5));

function makeBankAccount(initialBalance) {
  let balance = initialBalance; // private — not accessible from outside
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
const account = makeBankAccount(100);
account.deposit(50);
account.withdraw(30);
console.log('account balance:', account.getBalance());
console.log('account.balance directly (undefined, not accessible):', account.balance);

// The var loop bug and its fix
console.log('--- var loop bug ---');
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log('var i:', i), 0);
}

console.log('--- fixed with let ---');
for (let j = 0; j < 3; j++) {
  setTimeout(() => console.log('let j:', j), 0);
}
