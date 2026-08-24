// Day 43 Exercises
// Fill in each TODO, then run: node day-43/exercises/exercises.js

// 1. Basic extends
class Shape {
  describe() {
    return 'a shape';
  }
}
class Circle extends Shape {
  // 2. super() in the constructor
  // TODO: add a constructor(radius) here that calls super() then sets
  // this.radius (without one, `new Circle(4)` still works via the default
  // constructor, but this.radius will be undefined)

  // 3. Override + super.describe()
  describe() {
    // TODO: call super.describe(), append radius info
    return super.describe();
  }
}

// 5. Stretch: a second level
class Sphere extends Circle {
  // TODO: add a volume() method using this.radius
}

const circle = new Circle(4);
console.log(circle.describe());

// 4. instanceof chain
console.log('circle instanceof Circle:', circle instanceof Circle);
console.log('circle instanceof Shape:', circle instanceof Shape);

const sphere = new Sphere(3);
console.log('sphere instanceof Sphere:', sphere instanceof Sphere);
console.log('sphere instanceof Circle:', sphere instanceof Circle);
console.log('sphere instanceof Shape:', sphere instanceof Shape);
