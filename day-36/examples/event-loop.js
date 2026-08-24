// Call stack, microtask queue, macrotask queue, and the event loop
// Predict the output order before running: node day-36/examples/event-loop.js

console.log('1: sync');

setTimeout(() => console.log('4: macrotask (setTimeout)'), 0);

Promise.resolve().then(() => console.log('3: microtask (promise)'));

console.log('2: sync');

// Multiple chained microtasks still beat a single macrotask
setTimeout(() => console.log('C: macrotask'), 0);
Promise.resolve()
  .then(() => console.log('A: microtask 1'))
  .then(() => console.log('B: microtask 2 (chained)'));

// await and the event loop
async function asyncDemo() {
  console.log('sync part of asyncDemo');
  await null; // pauses here, resumes as a microtask
  console.log('after await (microtask)');
}
console.log('before calling asyncDemo');
asyncDemo();
console.log('after calling asyncDemo (still sync)');
setTimeout(() => console.log('a macrotask, definitely last'), 0);
