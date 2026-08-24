// A small multi-file CommonJS project + Node globals
// Run with: node day-51/examples/app.js

const path = require('path');
const { add, multiply } = require('./math');

console.log('add(2, 3):', add(2, 3));
console.log('multiply(4, 5):', multiply(4, 5));

console.log('__dirname:', __dirname);
console.log('__filename:', __filename);
console.log('joined path:', path.join(__dirname, 'data.txt'));

console.log('process.argv:', process.argv);
const extraArgs = process.argv.slice(2);
console.log('extra args passed by the user:', extraArgs);

// Module caching: requiring the same file twice returns the SAME object
const mathModuleA = require('./math');
const mathModuleB = require('./math');
mathModuleA.newProperty = 'added via mathModuleA';
console.log('mathModuleB sees it too (same cached object):', mathModuleB.newProperty);

console.log('process.env.NODE_ENV:', process.env.NODE_ENV);
