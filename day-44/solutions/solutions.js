// Day 44 Solutions
// Run with: node day-44/solutions/solutions.js

// 1. Module pattern basics
const settingsModule = (function () {
  const settings = {};
  return {
    get(key) {
      return settings[key];
    },
    set(key, value) {
      settings[key] = value;
    },
  };
})();

// 2. Factory basics
function createPoint(x, y) {
  return {
    x,
    y,
    distanceFromOrigin() {
      return Math.sqrt(this.x ** 2 + this.y ** 2);
    },
  };
}

// 3. Factory with variation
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

// 4. Comparing to a class
class Point {
  constructor(x, y) {
    this.x = x;
    this.y = y;
  }
  distanceFromOrigin() {
    return Math.sqrt(this.x ** 2 + this.y ** 2);
  }
}
// Difference: Point requires `new Point(x, y)` and supports `instanceof
// Point`; createPoint(x, y) needs neither — it's just a plain object with
// no class identity attached.

settingsModule.set('theme', 'dark');
console.log('settingsModule.get("theme"):', settingsModule.get('theme'));

// 5. Stretch: confirm shared state across calls
settingsModule.set('fontSize', 14);
console.log('settings persist across separate calls:', settingsModule.get('theme'), settingsModule.get('fontSize'));

const point1 = createPoint(3, 4);
console.log('point1.distanceFromOrigin():', point1.distanceFromOrigin());

const circle = createShape('circle', { radius: 2 });
console.log('circle.area():', circle.area().toFixed(2));

const classPoint = new Point(3, 4);
console.log('classPoint.distanceFromOrigin():', classPoint.distanceFromOrigin());
console.log('classPoint instanceof Point:', classPoint instanceof Point);
