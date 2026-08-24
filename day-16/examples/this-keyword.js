// this: method calls, plain calls, losing this, arrow functions, bind
// Run with: node day-16/examples/this-keyword.js

const person = {
  name: 'Ada',
  greet() {
    return `Hi, I'm ${this.name}`;
  },
};
console.log('method call:', person.greet());

function standalone() {
  return this;
}
console.log('plain call this === global:', standalone() === global);

const greetFn = person.greet;
console.log('losing this:', greetFn()); // "Hi, I'm undefined" — this is now global

const boundGreet = person.greet.bind(person);
console.log('fixed with bind:', boundGreet());

const timedPerson = {
  name: 'Grace',
  delayedGreetRegular() {
    setTimeout(function () {
      // `this` here is NOT timedPerson — a regular function's `this` depends
      // on how it's called, and setTimeout doesn't call it as a method.
      console.log('regular function callback, this.name:', this.name);
    }, 0);
  },
  delayedGreetArrow() {
    setTimeout(() => {
      console.log('arrow function callback, this.name:', this.name);
    }, 0);
  },
};
timedPerson.delayedGreetRegular();
timedPerson.delayedGreetArrow();

function whoAmI() {
  return this.name;
}
const alice = { name: 'Alice' };
const bob = { name: 'Bob' };
console.log('call with alice:', whoAmI.call(alice));
console.log('call with bob:', whoAmI.call(bob));
