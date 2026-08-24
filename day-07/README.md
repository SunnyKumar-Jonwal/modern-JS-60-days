# Day 7: Loops

**Module:** 1 — JS Fundamentals
**Environment:** Node

## Explanation

Loops repeat code while a condition holds.

### for

Best when you know how many times to repeat (or need an index):
```js
for (let i = 0; i < 5; i++) {
  console.log(i);
}
```
Three parts: **initialization** (`let i = 0`), **condition** (`i < 5`),
**update** (`i++`) — each runs at a specific point in the cycle.

### while / do-while

`while` checks the condition *before* each iteration; `do-while` checks it
*after*, so the body always runs at least once:
```js
let n = 0;
while (n < 3) {
  console.log(n);
  n++;
}

let m = 10;
do {
  console.log('runs once even though condition is false');
} while (m < 5);
```

### for...of — iterate values

The modern way to loop over an **iterable** (arrays, strings, Maps, Sets):
```js
for (const item of ['a', 'b', 'c']) {
  console.log(item);
}
```

### for...in — iterate keys

Loops over an object's **enumerable property keys** (mostly for plain objects,
not arrays — see Gotchas):
```js
const config = { host: 'localhost', port: 3000 };
for (const key in config) {
  console.log(key, config[key]);
}
```

### break and continue

`break` exits the loop entirely. `continue` skips to the next iteration.

## Worked Example

See [`examples/loops.js`](examples/loops.js). Run it with:

```bash
node day-07/examples/loops.js
```

## Exercises

Work in [`exercises/exercises.js`](exercises/exercises.js).

1. **Count with `for`** — log the numbers 1 through 10 using a `for` loop.
2. **Sum with `while`** — sum the numbers 1 through 100 using a `while` loop,
   log the total.
3. **`for...of` over an array** — given an array of names, log a greeting for
   each using `for...of`.
4. **`for...in` over an object** — given an object of fruit-to-price pairs,
   log each `"fruit costs $price"` line using `for...in`.
5. **Stretch: break/continue** — loop from 1 to 20, `continue` past multiples
   of 3, and `break` entirely once you reach a number greater than 15.

## Common Gotchas

- **`for...in` on arrays** iterates over *indices as strings* (and can pick up
  inherited/enumerable properties) — it's not the array-safe choice. Use
  `for...of` (or array methods, Day 13) for arrays; reserve `for...in` for
  plain objects.
- **Off-by-one errors** — `i <= 5` vs `i < 5` changes whether the loop runs 5
  or 6 times. Double check your boundary condition.
- **Infinite loops** — forgetting the update step (`i++`) in a `while` loop,
  or writing a condition that never becomes false, hangs your program. If a
  script seems to freeze, this is the first thing to check.

## Solutions

See `solutions/` after attempting the exercises yourself.
