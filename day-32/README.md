# Day 32: Introducing Promises

**Module:** 4 — Asynchronous JavaScript
**Environment:** Node

## Explanation

A **Promise** is an object representing a value that isn't ready yet, but
will be — a wrapper around "the eventual result of an async operation." It
solves callback hell by letting you `.then()` chain flat, instead of nesting.

### The three states

A Promise is always in exactly one of:
- **pending** — not resolved or rejected yet
- **fulfilled** — completed successfully, has a value
- **rejected** — failed, has a reason (usually an `Error`)

Once fulfilled or rejected, a Promise is **settled** — it never changes state
again.

### Creating a Promise

```js
const promise = new Promise((resolve, reject) => {
  setTimeout(() => {
    const success = true;
    if (success) {
      resolve('it worked');
    } else {
      reject(new Error('it failed'));
    }
  }, 500);
});
```
`resolve` and `reject` are functions the **executor** (the function passed to
`new Promise`) calls to settle the promise. You'll write your own Promises
occasionally, but far more often you'll *consume* ones built by libraries or
built-in APIs (like `fetch`, Day 28/38).

### Consuming a Promise

```js
promise
  .then((value) => {
    console.log('fulfilled with:', value);
  })
  .catch((error) => {
    console.log('rejected with:', error.message);
  })
  .finally(() => {
    console.log('runs either way — cleanup goes here');
  });
```
- `.then(onFulfilled)` — runs if/when the promise resolves
- `.catch(onRejected)` — runs if/when it rejects
- `.finally(callback)` — runs regardless of outcome (no argument passed)

### Promises are always async

Even a Promise that resolves *immediately* still schedules its `.then()`
callback to run **after** the current synchronous code finishes — this ties
directly into the event loop (Day 36):
```js
console.log('1');
Promise.resolve('done').then((v) => console.log('3:', v));
console.log('2');
// logs 1, 2, then 3 — never 1, 3, 2
```

## Worked Example

See [`examples/promises.js`](examples/promises.js). Run it with:

```bash
node day-32/examples/promises.js
```

## Exercises

Work in [`exercises/exercises.js`](exercises/exercises.js).

1. **Create a resolving Promise** — write `delay(ms)` returning a Promise
   that resolves (with no value needed) after `ms` milliseconds using
   `setTimeout`; consume it with `.then()` and log `'waited'`.
2. **Create a rejecting Promise** — write `riskyOperation(shouldFail)`
   returning a Promise that rejects with an `Error` if `shouldFail` is
   `true`, otherwise resolves with `'success'`; consume both cases with
   `.then()`/`.catch()`.
3. **finally** — add `.finally()` to exercise 2's chain that logs
   `'operation complete'` regardless of outcome.
4. **Promise.resolve / Promise.reject** — use the shortcuts
   `Promise.resolve(value)` and `Promise.reject(error)` directly (no `new
   Promise` needed) and consume both.
5. **Stretch: ordering** — log `'1'`, then create and consume a
   `Promise.resolve()`, then log `'2'` (synchronously, right after) — predict
   and then verify the actual print order.

## Common Gotchas

- **Forgetting `.catch()`** leaves rejections unhandled — Node prints an
  `UnhandledPromiseRejection` warning (and in some Node versions/settings
  will crash the process). Always have a `.catch()` somewhere in the chain.
- **`.then()`'s callback runs asynchronously, even for an
  already-resolved Promise.** This surprises people coming from the mental
  model "if the value exists, this runs immediately." It doesn't — not
  before the current synchronous code finishes.
- **A promise executor's `resolve`/`reject` can only be called once** — any
  further calls are silently ignored. A Promise's outcome is locked in the
  first time it settles.

## Solutions

See `solutions/` after attempting the exercises yourself.
