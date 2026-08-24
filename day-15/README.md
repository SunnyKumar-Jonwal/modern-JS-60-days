# Day 15: Closures

**Module:** 2 — Arrays, Objects, Closures, ES6+
**Environment:** Node

## Explanation

A **closure** is what happens when an inner function "remembers" the
variables from the scope it was created in, even after that outer scope has
finished running. This follows directly from lexical scoping (Day 9) — the
inner function keeps access to its outer variables via the scope chain,
permanently.

```js
function makeCounter() {
  let count = 0; // this variable lives inside makeCounter's scope
  return function () {
    count += 1; // the returned function still has access to it
    return count;
  };
}

const counter = makeCounter();
counter(); // 1
counter(); // 2
counter(); // 3 — count is remembered between calls
```

`makeCounter` finishes running and returns, but the inner function it
returned keeps a live reference to `count`. Each call to `counter()` is
using the *same* `count` — that's the closure at work. A second call to
`makeCounter()` would create an entirely separate, independent `count`.

### Why closures matter

Closures are the mechanism behind:
- **Private state** — data that only specific functions can touch (a preview
  of what classes give you more formally, Module 5).
- **Function factories** — functions that build and return other, customized
  functions (like `makeCounter` above, or `makeMultiplier(factor)`).
- **Callbacks that need context** — event handlers, `setTimeout` callbacks,
  and async code (Module 4) all lean on closures to remember what they were
  set up to do.

### A classic closure bug: loops with var

```js
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0); // logs 3, 3, 3 — not 0, 1, 2!
}
```
Because `var` is function-scoped (Day 9), all three closures share the *same*
`i`, which has finished looping to `3` by the time the callbacks run.
Switching to `let` fixes it — `let` creates a **fresh binding per iteration**,
so each closure captures its own `i`. This is one of the most cited practical
reasons to prefer `let` over `var`.

## Worked Example

See [`examples/closures.js`](examples/closures.js). Run it with:

```bash
node day-15/examples/closures.js
```

## Exercises

Work in [`exercises/exercises.js`](exercises/exercises.js).

1. **Counter factory** — implement `makeCounter()` as shown above; create two
   independent counters and show they don't affect each other.
2. **Multiplier factory** — write `makeMultiplier(factor)` that returns a
   function multiplying its argument by `factor`; make a `double` and a
   `triple` from it.
3. **Private state** — write `makeBankAccount(initialBalance)` returning an
   object with `deposit(amount)`, `withdraw(amount)`, and `getBalance()`
   methods, where the balance itself isn't directly accessible from outside.
4. **The var loop bug** — reproduce the `var` loop bug from the explanation
   with `setTimeout`, then fix it by switching to `let`.
5. **Stretch: once()** — write a higher-order function `once(fn)` that
   returns a version of `fn` which can only actually run one time — later
   calls return the result from the first call without re-running `fn`.

## Common Gotchas

- **Closures capture variables, not values.** If the outer variable changes
  after the closure is created but before it's called, the closure sees the
  *updated* value (this is exactly the `var` loop bug — every closure shares
  one `i`).
- **Every call to an outer function creates a brand-new closure environment.**
  `makeCounter()` called twice gives two independent counters with their own
  `count` — they are not shared.
- **Closures can accidentally keep memory alive** longer than expected, since
  the captured variables can't be garbage-collected while a closure over them
  still exists somewhere reachable. Rarely a problem at this scale, but worth
  knowing as programs grow.

## Solutions

See `solutions/` after attempting the exercises yourself.
