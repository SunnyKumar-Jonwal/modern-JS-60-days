// for, while, do-while, for...of, for...in
// Run with: node day-07/examples/loops.js

for (let i = 0; i < 5; i++) {
  console.log('for loop:', i);
}

let n = 0;
while (n < 3) {
  console.log('while loop:', n);
  n++;
}

let m = 10;
do {
  console.log('do-while runs once even though condition is false');
} while (m < 5);

for (const item of ['a', 'b', 'c']) {
  console.log('for...of item:', item);
}

const config = { host: 'localhost', port: 3000 };
for (const key in config) {
  console.log('for...in ->', key, ':', config[key]);
}

// for...in on an array iterates indices as strings — not array-safe
const arr = ['x', 'y', 'z'];
for (const index in arr) {
  console.log('for...in on array, index is a string:', typeof index, index);
}

// break and continue
for (let i = 1; i <= 20; i++) {
  if (i % 3 === 0) continue; // skip multiples of 3
  if (i > 15) break; // stop entirely once we pass 15
  console.log('break/continue demo:', i);
}
