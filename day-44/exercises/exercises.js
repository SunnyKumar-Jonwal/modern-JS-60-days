// Day 44 Exercises
// Fill in each TODO, then run: node day-44/exercises/exercises.js

// 1. Module pattern basics
const settingsModule = (function () {
  // TODO: private `settings` object, return { get(key), set(key, value) }
  return {};
})();

// 2. Factory basics
function createPoint(x, y) {
  // TODO: return { x, y, distanceFromOrigin() }
}

// 3. Factory with variation
function createShape(type, dimensions) {
  // TODO: return a circle-shaped or rectangle-shaped object depending on
  // `type`, each with an appropriate area() method
}

// 4. Comparing to a class
class Point {
  // TODO: same as createPoint, but as a class
}
// Comment: TODO — note one concrete difference from the factory version

// 5. Stretch: reset() on the module
// TODO: add a reset() to settingsModule (or build a second module) and
// confirm state is shared across calls, not reset between them

settingsModule.set && settingsModule.set('theme', 'dark');
console.log('settingsModule.get("theme"):', settingsModule.get && settingsModule.get('theme'));

console.log('createPoint(3, 4):', createPoint(3, 4));

console.log('createShape circle:', createShape('circle', { radius: 2 }));

const point = new Point(3, 4);
console.log('point:', point);
