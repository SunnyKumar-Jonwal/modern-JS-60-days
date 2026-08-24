// extends, super(), overriding, and instanceof across an inheritance chain
// Run with: node day-43/examples/inheritance.js

class Animal {
  constructor(name) {
    this.name = name;
  }
  speak() {
    return `${this.name} makes a sound`;
  }
}

class Dog extends Animal {
  constructor(name, breed) {
    super(name);
    this.breed = breed;
  }
  speak() {
    const base = super.speak();
    return `${base}, specifically a bark`;
  }
}

const dog = new Dog('Rex', 'Labrador');
console.log(dog.speak());
console.log('dog instanceof Dog:', dog instanceof Dog);
console.log('dog instanceof Animal:', dog instanceof Animal);

class Shape {
  describe() {
    return 'a shape';
  }
}
class Circle extends Shape {
  constructor(radius) {
    super();
    this.radius = radius;
  }
  describe() {
    return `${super.describe()} — a circle with radius ${this.radius}`;
  }
}
class Sphere extends Circle {
  volume() {
    return (4 / 3) * Math.PI * this.radius ** 3;
  }
}

const sphere = new Sphere(3);
console.log(sphere.describe());
console.log('sphere volume:', sphere.volume().toFixed(2));
console.log('sphere instanceof Sphere:', sphere instanceof Sphere);
console.log('sphere instanceof Circle:', sphere instanceof Circle);
console.log('sphere instanceof Shape:', sphere instanceof Shape);
