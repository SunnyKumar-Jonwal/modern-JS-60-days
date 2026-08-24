// Day 42 Solutions
// Run with: node day-42/solutions/solutions.js

// 1. Basic class
class Book {
  constructor(title, author) {
    this.title = title;
    this.author = author;
  }
  describe() {
    return `${this.title} by ${this.author}`;
  }
}

// 2. Getter/setter
class Temperature {
  constructor(celsius) {
    this.celsius = celsius;
  }
  get fahrenheit() {
    return this.celsius * (9 / 5) + 32;
  }
  set fahrenheit(value) {
    this.celsius = (value - 32) * (5 / 9);
  }
}

// 3. Static method
class IdGenerator {
  static #counter = 0;
  static generate() {
    IdGenerator.#counter += 1;
    return IdGenerator.#counter;
  }
}

// 4. Private fields
class BankAccount {
  #balance = 0;
  deposit(amount) {
    this.#balance += amount;
    return this.#balance;
  }
  withdraw(amount) {
    this.#balance -= amount;
    return this.#balance;
  }
  getBalance() {
    return this.#balance;
  }
}

// 5. Stretch: forgetting `new`
function forgetNewDemo() {
  try {
    Book('Dune', 'Frank Herbert');
  } catch (error) {
    console.log('Caught:', error.message);
  }
}

const book = new Book('Dune', 'Frank Herbert');
console.log(book.describe());

const temp = new Temperature(20);
console.log('fahrenheit:', temp.fahrenheit);
temp.fahrenheit = 32;
console.log('celsius after setting fahrenheit=32:', temp.celsius);

console.log('IdGenerator.generate():', IdGenerator.generate());
console.log('IdGenerator.generate():', IdGenerator.generate());

const account = new BankAccount();
account.deposit(100);
account.withdraw(30);
console.log('account balance:', account.getBalance());
console.log('Object.keys(account) (private field invisible):', Object.keys(account));

forgetNewDemo();
