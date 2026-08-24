# Day 33: Chaining Promises & Combinators

**Module:** 4 — Asynchronous JavaScript
**Environment:** Node

## Explanation

### Chaining — the fix for callback hell

Each `.then()` returns a **new Promise**, based on what its callback
returns. That's what makes chaining work: instead of nesting deeper and
deeper (Day 31), each step lines up flat, one after another:

```js
step1()
  .then((result1) => step2(result1))
  .then((result2) => step3(result2))
  .then((result3) => {
    console.log('done:', result3);
  })
  .catch((error) => {
    console.error('any step failed:', error); // ONE handler for the whole chain
  });
```
Compare this directly to the Day 31 pyramid — same three steps, flat instead
of nested, and **one** `.catch()` covers errors from *any* step in the chain,
not one per level.

### What `.then()` returns matters

- Return a plain value → the next `.then()` receives it directly.
- Return a Promise → the chain **waits** for it, then unwraps its value for
  the next `.then()`. This is exactly how `step2(result1)` above hands off
  to the next link.
- Throw an error (or return a rejected Promise) → control skips ahead to the
  nearest `.catch()`, skipping any `.then()`s in between.

### Combinators — running multiple Promises together

- **`Promise.all([p1, p2, p3])`** — waits for **all** to resolve, returns an
  array of results in the same order. **Rejects immediately** if any one of
  them rejects ("fail fast").
- **`Promise.allSettled([p1, p2, p3])`** — waits for **all** to *settle*
  (resolve or reject), never short-circuits; returns an array of
  `{ status, value }` or `{ status, reason }` objects for each.
- **`Promise.race([p1, p2, p3])`** — settles as soon as the **first** one
  settles (whichever finishes first, success or failure).

```js
Promise.all([fetchUser(1), fetchUser(2), fetchUser(3)])
  .then(([user1, user2, user3]) => {
    console.log('all three loaded:', user1, user2, user3);
  })
  .catch((error) => {
    console.log('at least one failed:', error);
  });
```
`Promise.all` is what you reach for when you have several independent async
operations and need *all* of them before continuing — much faster than
awaiting them one at a time in sequence, since they run concurrently.

## Worked Example

See [`examples/chaining.js`](examples/chaining.js). Run it with:

```bash
node day-33/examples/chaining.js
```

## Exercises

Work in [`exercises/exercises.js`](exercises/exercises.js).

1. **Flatten the Day 31 pyramid** — rewrite `step1`/`step2`/`step3` (given,
   Promise-based versions are provided) as a flat `.then()` chain with one
   `.catch()` at the end.
2. **Return a value vs. a Promise** — write a chain where one `.then()`
   returns a plain number and the next returns a Promise that resolves after
   a delay; confirm the following `.then()` correctly receives the delayed
   value either way.
3. **Promise.all** — given three functions returning Promises that resolve
   after different delays, use `Promise.all` to wait for all three and log
   the combined results.
4. **Promise.allSettled** — same three, but make one of them reject; use
   `Promise.allSettled` and log each result's `status`.
5. **Stretch: Promise.race** — use `Promise.race` on two delayed Promises
   with different delays, and confirm only the faster one's value is logged.

## Common Gotchas

- **Forgetting to `return` inside a `.then()`** — if a `.then()` callback
  starts another async operation but doesn't `return` it, the chain doesn't
  wait for it; the next `.then()` runs immediately with the *previous*
  value, not the new one. This is the single most common chaining bug.
- **`Promise.all` fails fast** — one rejection immediately rejects the whole
  thing, even if the other Promises would have succeeded. Use
  `Promise.allSettled` when you need every result regardless of individual
  failures.
- **Mixing `.then()` chains with nested callbacks** defeats the point —
  don't put a Day-31-style pyramid *inside* a `.then()`. If you need another
  async step, `return` it and chain another `.then()`.

## Solutions

See `solutions/` after attempting the exercises yourself.
