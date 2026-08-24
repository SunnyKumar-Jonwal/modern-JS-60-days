# Day 35: Error Handling in Async Code

**Module:** 4 — Asynchronous JavaScript
**Environment:** Node

## Explanation

Three different eras, three different error-handling shapes — you need to
recognize all of them in real code.

### 1. Callbacks — error-first (Day 31)

```js
doSomething((error, result) => {
  if (error) {
    console.error(error);
    return;
  }
  console.log(result);
});
```

### 2. Promises — .catch()

```js
doSomethingAsync()
  .then((result) => console.log(result))
  .catch((error) => console.error(error)); // catches errors from ANY earlier .then() too
```
A `.catch()` anywhere in a chain catches a rejection from **any** step
before it — including a plain `throw` inside a `.then()` callback, which
`.catch()` treats the same as a rejected Promise.

### 3. async/await — try/catch

```js
async function run() {
  try {
    const result = await doSomethingAsync();
    console.log(result);
  } catch (error) {
    console.error('caught:', error);
  }
}
```
This is the big win of `async`/`await` for error handling: ordinary
`try/catch`, exactly like synchronous code — no special async-only syntax to
learn. A rejected `await`ed Promise throws, right there on that line, and
`catch` catches it just like it would catch a thrown error from regular code.

### Catching multiple awaits in one try/catch

```js
async function run() {
  try {
    const a = await stepA();
    const b = await stepB(a);
    console.log(b);
  } catch (error) {
    // catches a failure from EITHER stepA or stepB
    console.error('something failed:', error);
  }
}
```

### finally still works the same way

```js
async function run() {
  try {
    return await doSomethingAsync();
  } catch (error) {
    console.error(error);
  } finally {
    console.log('always runs — cleanup here');
  }
}
```

## Worked Example

See [`examples/error-handling.js`](examples/error-handling.js). Run it with:

```bash
node day-35/examples/error-handling.js
```

## Exercises

Work in [`exercises/exercises.js`](exercises/exercises.js).

1. **try/catch around await** — write `async function safeDivide(a, b)` that
   `await`s a provided `divideAsync(a, b)` (rejects on division by zero) and
   returns `'Error: ...'` instead of throwing, using try/catch.
2. **catch() vs try/catch** — write the *same* logic (call a Promise-based
   function, handle its rejection) two ways: once with `.catch()`, once with
   `async`/`try/catch`; confirm both produce the same result.
3. **A thrown error inside a .then() is still catchable** — inside a
   `.then()` callback, deliberately `throw new Error(...)`; confirm a later
   `.catch()` still catches it.
4. **Multiple awaits, one catch** — write an async function with two
   sequential `await`s inside one `try` block; test it with an input that
   fails on the *second* await, and confirm the single `catch` still handles
   it.
5. **Stretch: finally for cleanup** — add a `finally` block that logs
   `'cleanup done'` regardless of whether the operation in exercise 1
   succeeded or failed.

## Common Gotchas

- **An `await`ed rejection that isn't in a `try/catch` crashes the async
  function** — the returned Promise rejects, and if *that* rejection also
  goes unhandled, Node will report an unhandled rejection. Always wrap
  `await` in `try/catch` (or `.catch()` the outer call) when failure is
  possible.
- **A `.catch()` placed too early in a chain won't catch later errors.**
  `.catch()` only catches rejections from steps *before* it in the chain —
  anything chained *after* the `.catch()` needs its own error handling if it
  can also fail.
- **Mixing styles inconsistently within one function** (some errors handled
  with `.catch()`, others assumed-safe `await` with no `try/catch`) is a
  common source of half-handled async code. Pick one consistent approach per
  function.

## Solutions

See `solutions/` after attempting the exercises yourself.
