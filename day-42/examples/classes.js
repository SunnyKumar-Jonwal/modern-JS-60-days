// class syntax, getters/setters, static members, private fields
// Run with: node day-42/examples/classes.js

class Animal {
  constructor(name) {
    this.name = name;
  }

  eat() {
    return `${this.name} is eating`;
  }
}

const cat = new Animal('Whiskers');
console.log(cat.eat());

try {
  Animal('Rex'); // forgetting `new`
} catch (error) {
  console.log('Caught error calling class without new:', error.message);
}

class Circle {
  constructor(radius) {
    this.radius = radius;
  }
  get area() {
    return Math.PI * this.radius ** 2;
  }
  set diameter(value) {
    this.radius = value / 2;
  }
}
const circle = new Circle(5);
console.log('circle.area:', circle.area.toFixed(2));
circle.diameter = 10;
console.log('after setting diameter=10, radius is:', circle.radius);

class MathUtils {
  static square(n) {
    return n * n;
  }
}
console.log('MathUtils.square(4):', MathUtils.square(4));

class Counter {
  #count = 0;
  increment() {
    this.#count += 1;
    return this.#count;
  }
}
const counter = new Counter();
console.log('increment():', counter.increment());
console.log('increment():', counter.increment());
// counter.#count is not accessible here — attempting it outside the class
// body is a SyntaxError, not a runtime error, so it can't even be caught
// with try/catch. Object.keys() confirms it's not a normal enumerable property:
console.log('Object.keys(counter) (private field is invisible):', Object.keys(counter));
