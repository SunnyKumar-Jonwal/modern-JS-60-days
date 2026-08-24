# Day 31: Callbacks & Callback Hell

**Module:** 4 — Asynchronous JavaScript
**Environment:** Node

## Explanation

You've used callbacks since Day 13 (`map`, `forEach`) — a function passed
into another function, to be called later. Those are all **synchronous**:
the callback runs immediately, in order, before the outer call returns.

**Asynchronous** callbacks are different: the outer function returns right
away, and the callback runs *later* — after some operation finishes (a
timer, a file read, a network request). This module is about that "later."

### A first async callback: setTimeout

You've already used this (Day 15, 16):
```js
console.log('1. start');
setTimeout(() => {
  console.log('3. this runs later');
}, 1000);
console.log('2. immediately after setTimeout');
```
Output is `1, 2, 3` — not `1, 3, 2` — because `setTimeout` doesn't block;
it schedules the callback and returns immediately, letting the rest of the
script continue. *Why* this works is the event loop, Day 36 — for now, just
observe the ordering.

### Why callbacks for async work at all

JavaScript is single-threaded (Day 1). It can't "wait" for a slow operation
without freezing everything else. Instead, async operations are handed off
(to the browser, Node, or the OS), and you supply a callback to run once the
result is ready — the main thread stays free in the meantime.

### Node's error-first callback convention

Node's built-in async APIs traditionally use a specific callback shape:
`callback(error, result)` — error first, always checked first:
```js
fs.readFile('data.txt', 'utf8', (error, data) => {
  if (error) {
    console.error('Failed:', error);
    return;
  }
  console.log(data);
});
```
This convention predates Promises and is still common in older code and some
libraries.

### Callback hell

Chaining several async steps, each depending on the last, with nested
callbacks, quickly turns into a pyramid:
```js
step1((result1) => {
  step2(result1, (result2) => {
    step3(result2, (result3) => {
      step4(result3, (result4) => {
        console.log('done:', result4);
        // error handling would need to be repeated at every level too
      });
    });
  });
});
```
This is **callback hell**: hard to read, hard to add error handling to
consistently, hard to modify. It's the exact problem **Promises** (Day 32)
and **async/await** (Day 34) were introduced to solve — this day exists so
you feel the pain firsthand before seeing the fix.

## Worked Example

See [`examples/callbacks.js`](examples/callbacks.js). Run it with:

```bash
node day-31/examples/callbacks.js
```

## Exercises

Work in [`exercises/exercises.js`](exercises/exercises.js).

1. **Basic async callback** — use `setTimeout` to log `'delayed message'`
   after 500ms, and log `'immediate message'` right after scheduling it;
   observe the order both messages actually print in.
2. **A function that takes a callback** — write `fetchUserName(id,
   callback)` that uses `setTimeout` to simulate a delay, then calls
   `callback(null, 'User' + id)`.
3. **Error-first convention** — write `divide(a, b, callback)` that calls
   `callback(new Error('cannot divide by zero'))` if `b` is 0, otherwise
   `callback(null, a / b)`; call it once successfully and once with an error,
   handling both with the same callback shape.
4. **Build a small pyramid** — chain three `setTimeout`-based steps where
   each one only starts after the previous one's callback fires, logging
   progress at each step.
5. **Stretch: name the problem** — after building exercise 4, write a
   comment identifying at least two concrete ways this code would get worse
   if you needed to add error handling to each step.

## Common Gotchas

- **`setTimeout(fn, 0)` does NOT run immediately.** Even a 0ms delay still
  waits for the current synchronous code to finish first (event loop
  mechanics, Day 36) — it's "as soon as possible after now," not "right now."
- **Forgetting to check the error in error-first callbacks** — skipping
  straight to using `result` without checking `error` first is a common
  source of confusing crashes ("cannot read property of undefined") when
  something upstream actually failed.
- **Nesting depth isn't the only problem with callback hell** — error
  handling, variable scoping across levels, and looping over async steps all
  get significantly harder too. It's not just an indentation/style complaint.

## Solutions

See `solutions/` after attempting the exercises yourself.
