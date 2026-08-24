// Day 51 Exercises
// Run with: node day-51/exercises/app.js hello world

const path = require('path');
const { shout } = require('./stringHelpers');

// 1. Export and require
console.log('shout("hi"):', shout('hi'));

// 2. __dirname/__filename
function logPaths() {
  // TODO: log __dirname, __filename, and path.join(__dirname, 'data.txt')
}
logPaths();

// 3. process.argv
function logArgs() {
  // TODO: log process.argv, then just the extra args (index 2 onward)
}
logArgs();

// 4. Module caching
function moduleCachingDemo() {
  // TODO: require('./stringHelpers') twice into two variables, mutate a
  // property via the first, confirm the second sees it too
}
moduleCachingDemo();

// 5. Stretch: process.env
console.log('process.env.NODE_ENV:', process.env.NODE_ENV);
