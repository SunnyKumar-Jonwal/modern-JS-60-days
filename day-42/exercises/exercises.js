// Day 42 Exercises
// Fill in each TODO, then run: node day-42/exercises/exercises.js

// 1. Basic class
class Book {
  constructor(title, author) {
    // TODO: set this.title, this.author
  }
  describe() {
    // TODO: return a formatted string using title and author
  }
}

// 2. Getter/setter
class Temperature {
  constructor(celsius) {
    // TODO: store celsius
  }
  // TODO: get fahrenheit() { ... }
  // TODO: set fahrenheit(value) { ... }
}

// 3. Static method
class IdGenerator {
  // TODO: private static counter field, static generate() method
}

// 4. Private fields
class BankAccount {
  // TODO: #balance private field, deposit(), withdraw(), getBalance()
}

// 5. Stretch: forgetting `new`
function forgetNewDemo() {
  // TODO: try/catch calling Book(...) without `new`, log the caught error
}

const book = new Book('Dune', 'Frank Herbert');
console.log(book.describe());

const temp = new Temperature(20);
console.log('fahrenheit:', temp.fahrenheit);

console.log('IdGenerator.generate():', IdGenerator.generate);

const account = new BankAccount();
console.log('account:', account);

forgetNewDemo();
