// console has more tools than just .log — useful from day one for debugging.
// Run with: node day-01/examples/console-methods.js

console.log('This is a normal log message.');
console.warn('This is a warning — shows up highlighted in most terminals.');
console.error('This is an error message — also highlighted, usually in red.');

console.table([
  { engine: 'V8', usedBy: 'Chrome, Edge, Node.js' },
  { engine: 'SpiderMonkey', usedBy: 'Firefox' },
  { engine: 'JavaScriptCore', usedBy: 'Safari' },
]);

console.group('JS engine phases');
console.log('1. Parse/compile the source code');
console.log('2. Execute the compiled code');
console.groupEnd();
