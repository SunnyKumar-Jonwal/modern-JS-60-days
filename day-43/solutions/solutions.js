// Day 43 Solutions
// Run with: node day-43/solutions/solutions.js

// 1. Basic extends
class Shape {
  describe() {
    return 'a shape';
  }
}

class Circle extends Shape {
  // 2. super() in the constructor
  constructor(radius) {
    super();
    this.radius = radius;
  }
  // 3. Override + super.describe()
  describe() {
    return `${super.describe()} — a circle with radius ${this.radius}`;
  }
}

// 5. Stretch: a second level
class Sphere extends Circle {
  volume() {
    return (4 / 3) * Math.PI * this.radius ** 3;
  }
}

const circle = new Circle(4);
console.log(circle.describe());

// 4. instanceof chain
console.log('circle instanceof Circle:', circle instanceof Circle);
console.log('circle instanceof Shape:', circle instanceof Shape);

const sphere = new Sphere(3);
console.log(sphere.describe());
console.log('sphere volume:', sphere.volume().toFixed(2));
console.log('sphere instanceof Sphere:', sphere instanceof Sphere);
console.log('sphere instanceof Circle:', sphere instanceof Circle);
console.log('sphere instanceof Shape:', sphere instanceof Shape);
