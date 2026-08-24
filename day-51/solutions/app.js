// Day 51 Solutions
// Run with: node day-51/solutions/app.js hello world

const path = require('path');
const { shout } = require('./stringHelpers');

console.log('shout("hi"):', shout('hi'));

function logPaths() {
  console.log('__dirname:', __dirname);
  console.log('__filename:', __filename);
  console.log('joined path:', path.join(__dirname, 'data.txt'));
}
logPaths();

function logArgs() {
  console.log('process.argv:', process.argv);
  console.log('extra args:', process.argv.slice(2));
}
logArgs();

function moduleCachingDemo() {
  const helpersA = require('./stringHelpers');
  const helpersB = require('./stringHelpers');
  helpersA.tag = 'added via helpersA';
  console.log('helpersB sees it too:', helpersB.tag);
}
moduleCachingDemo();

console.log('process.env.NODE_ENV:', process.env.NODE_ENV);
