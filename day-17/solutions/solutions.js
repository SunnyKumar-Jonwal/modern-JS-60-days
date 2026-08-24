// Day 17 Solutions
// Run with: node day-17/solutions/solutions.js

// 1. Convert to arrow
const addArrow = (a, b) => a + b;
const isEvenArrow = (n) => n % 2 === 0;
const greetArrow = (name) => `Hello, ${name}!`;
console.log('addArrow(2,3):', addArrow(2, 3));
console.log('isEvenArrow(4):', isEvenArrow(4));
console.log('greetArrow("Ada"):', greetArrow('Ada'));

// 2. Object literal return
const makeUser = (name, age) => ({ name, age });

// 3. map with arrows
function cubeAll(nums) {
  return nums.map((n) => n ** 3);
}

// 4. this in an arrow vs regular method
function compareThis() {
  const counter = {
    value: 42,
    regularMethod() {
      return this.value;
    },
    arrowMethod: () => {
      return this.value; // not `counter` — arrows don't get their own `this`
    },
  };
  console.log('regularMethod():', counter.regularMethod());
  console.log('arrowMethod():', counter.arrowMethod());
}

// 5. Stretch: arrows and arguments
function outerRegular() {
  const arrowInside = () => arguments.length;
  console.log('arrow sees outer arguments.length:', arrowInside());
}

console.log('cubeAll([1,2,3]):', cubeAll([1, 2, 3]));
console.log('makeUser:', makeUser('Ada', 30));
compareThis();
outerRegular(1, 2, 3, 4);
