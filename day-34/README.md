# Day 34: async/await

**Module:** 4 — Asynchronous JavaScript
**Environment:** Node

## Explanation

`async`/`await` (ES2017) is **syntax sugar over Promises** — same
underlying mechanism as Days 32–33, written to look synchronous, which
makes it dramatically easier to read.

### async functions

Adding `async` before a function makes it **always return a Promise** —
even if you `return` a plain value, it gets automatically wrapped:
```js
async function greet() {
  return 'hello'; // actually returns Promise.resolve('hello')
}
greet().then((value) => console.log(value)); // 'hello'
```

### await — pause until a Promise settles

Inside an `async` function, `await` pauses execution at that line until the
Promise resolves, then gives you its value directly — no `.then()` needed:
```js
async function run() {
  const value = await Promise.resolve('done');
  console.log(value); // 'done' — no .then() needed
}
```
**`await` only works inside an `async` function** (with one exception: some
modern JS module contexts support top-level `await` — not needed for this
course).

### Rewriting the Day 33 chain

```js
async function runSteps() {
  const result1 = await step1();
  const result2 = await step2(result1);
  const result3 = await step3(result2);
  console.log('done:', result3);
}
```
Compare this to Day 33's `.then()` chain — same behavior, reads top-to-bottom
like ordinary synchronous code. This is why `async`/`await` has become the
default style for new code; Promises and `.then()` are still essential to
understand underneath, but you'll write `await` far more often in practice.

### await still runs one thing at a time

Each `await` genuinely pauses that function until its Promise settles before
moving to the next line — sequential by default. If you want several things
running **concurrently** (like `Promise.all`, Day 33), start them first,
*then* await:
```js
// Sequential — slower, each waits for the previous to finish
const a = await fetchA();
const b = await fetchB();

// Concurrent — both start immediately, awaited together
const [a2, b2] = await Promise.all([fetchA(), fetchB()]);
```

## Worked Example

See [`examples/async-await.js`](examples/async-await.js). Run it with:

```bash
node day-34/examples/async-await.js
```

## Exercises

Work in [`exercises/exercises.js`](exercises/exercises.js).

1. **A basic async function** — write `async function getGreeting()` that
   `await`s a `delay(200)` helper (provided) then returns `'hello'`; call it
   and log the awaited result.
2. **Rewrite a chain as await** — given `step1`/`step2`/`step3` (provided,
   same as Day 33), write an `async function runSteps()` using sequential
   `await` instead of `.then()` chaining.
3. **Sequential vs. concurrent timing** — write two versions of fetching
   two 300ms-delayed values: one awaiting them one at a time, one using
   `Promise.all`; log how long each version takes (`Date.now()` before/after)
   to see the real difference.
4. **await inside a loop** — given an array of 3 ids, use a `for...of` loop
   with `await` inside to fetch each one sequentially (a provided
   `fetchUserName(id)` helper), logging each as it arrives.
5. **Stretch: top-to-bottom readability** — take the Day 33 solution's
   `Promise.all`/`allSettled` exercise and rewrite it using `async`/`await`
   plus `Promise.all` together (`await Promise.all([...])`).

## Common Gotchas

- **Forgetting `await`** — calling an async function without `await` gives
  you back the **Promise itself**, not its resolved value. `const x =
  fetchData();` makes `x` a pending Promise; `console.log(x)` logs
  `Promise { <pending> }`, not your data. This is probably the single most
  common `async`/`await` mistake.
- **`await` in a loop is sequential, not concurrent**, even though it looks
  simple — each iteration fully waits for the previous one's `await` before
  starting. If the operations are independent, `Promise.all` (Day 33) is
  usually faster.
- **`await` outside an `async` function is a `SyntaxError`** (outside the
  top-level-await module exception) — a function using `await` anywhere in
  its body must itself be declared `async`.

## Solutions

See `solutions/` after attempting the exercises yourself.
