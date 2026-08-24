// Module pattern (IIFE + closure) and factory functions
// Run with: node day-44/examples/patterns.js

const counterModule = (function () {
  let count = 0;

  return {
    increment() {
      count += 1;
      return count;
    },
    reset() {
      count = 0;
    },
  };
})();

console.log('increment():', counterModule.increment());
console.log('increment():', counterModule.increment());
console.log('counterModule.count (truly private):', counterModule.count);
counterModule.reset();
console.log('after reset, increment():', counterModule.increment());

function createUser(name, role) {
  return {
    name,
    role,
    describe() {
      return `${this.name} (${this.role})`;
    },
  };
}

const admin = createUser('Ada', 'admin');
const guest = createUser('Grace', 'guest');
console.log(admin.describe());
console.log(guest.describe());

function createShape(type, dimensions) {
  if (type === 'circle') {
    return {
      type,
      radius: dimensions.radius,
      area() {
        return Math.PI * this.radius ** 2;
      },
    };
  }
  if (type === 'rectangle') {
    return {
      type,
      width: dimensions.width,
      height: dimensions.height,
      area() {
        return this.width * this.height;
      },
    };
  }
  throw new Error(`Unknown shape type: ${type}`);
}

const circle = createShape('circle', { radius: 3 });
const rect = createShape('rectangle', { width: 4, height: 5 });
console.log('circle area:', circle.area().toFixed(2));
console.log('rectangle area:', rect.area());

// Same idea as a class, for comparison
class Point {
  constructor(x, y) {
    this.x = x;
    this.y = y;
  }
  distanceFromOrigin() {
    return Math.sqrt(this.x ** 2 + this.y ** 2);
  }
}
const point = new Point(3, 4);
console.log('Point distanceFromOrigin:', point.distanceFromOrigin());
console.log('point instanceof Point:', point instanceof Point);
