# Day 36: The Event Loop Explained

**Module:** 4 — Asynchronous JavaScript
**Environment:** Node

## Explanation

This day answers the question that's been quietly sitting under everything
since Day 1: **JavaScript is single-threaded — so how does it run
`setTimeout`, Promises, and network requests without freezing?**

### The pieces

- **Call stack** — where synchronous code actually executes, one frame at a
  time, top of the stack first. This is the "normal" JS you've been writing
  since Day 1 — function calls push a frame, returning pops it.
- **Web APIs / Node APIs** — `setTimeout`, network requests, file I/O, etc.
  aren't handled by the JS engine itself — they're handed off to the
  surrounding environment (the browser, or Node/libuv), which does the
  actual waiting *outside* the single JS thread.
- **Callback queue (a.k.a. macrotask queue)** — where callbacks from things
  like `setTimeout` and I/O go once they're ready, waiting to be run.
- **Microtask queue** — a separate, **higher-priority** queue for Promise
  callbacks (`.then`/`.catch`/`.finally`, `await` continuations).
- **The event loop** — a simple, constantly-running rule: *"If the call
  stack is empty, take the next task and run it."* It always fully drains
  the **microtask queue** before taking anything from the callback queue.

### Putting it together

```js
console.log('1: sync');

setTimeout(() => console.log('4: macrotask (setTimeout)'), 0);

Promise.resolve().then(() => console.log('3: microtask (promise)'));

console.log('2: sync');
```
Output: `1, 2, 3, 4` — always, regardless of the `setTimeout` delay being 0.
Why: `1` and `2` are synchronous, so they run immediately on the call stack.
`setTimeout`'s callback and the Promise's `.then()` callback both have to
wait for the call stack to empty — but once it does, the event loop drains
**all** pending microtasks (the Promise callback, `3`) before it processes
even one macrotask (the timer callback, `4`).

### Why this matters practically

- **`setTimeout(fn, 0)` never runs before the rest of your synchronous code**
  — however small the delay, it's still a macrotask, queued behind whatever
  is currently running.
- **Promise callbacks (and `await` continuations) jump the queue** ahead of
  timers and I/O callbacks — this is why chains of `.then()` or `await`
  can starve out pending `setTimeout`s if you're not careful about it (rare
  in practice, but explains otherwise-confusing ordering bugs).
- **This is *the* mechanism** behind every async pattern from Days 31–35 —
  callbacks, Promises, and `async`/`await` are all just different syntax
  wrapped around this same underlying loop.

## Worked Example

See [`examples/event-loop.js`](examples/event-loop.js). Run it with:

```bash
node day-36/examples/event-loop.js
```
Before running, try to predict the exact output order yourself — then check.

## Exercises

Work in [`exercises/exercises.js`](exercises/exercises.js). For each one,
**write your predicted output order as a comment first**, then run the file
and check.

1. **Basic ordering** — predict, then verify, the order of: a synchronous
   log, a `setTimeout(fn, 0)`, and a synchronous log after it.
2. **Microtask vs. macrotask** — predict, then verify, the order of a
   `setTimeout(fn, 0)` and a `Promise.resolve().then(fn)`, both scheduled
   back to back.
3. **Multiple microtasks before one macrotask** — predict, then verify: two
   chained `.then()` calls vs. one `setTimeout` — do both `.then()`s run
   before the timer, or does it interleave?
4. **await and the microtask queue** — predict, then verify: an `async`
   function with an `await` inside, called alongside a `setTimeout` and a
   synchronous log, all in the same script.
5. **Stretch: build a confusing one** — write your own 5-statement mix of
   sync code, `setTimeout`, and Promises; predict the order in a comment,
   then verify.

## Common Gotchas

- **"Async" doesn't mean "runs on another thread."** JS itself is still
  single-threaded; the *environment* (browser/Node) does the actual waiting,
  and hands a callback back to the single JS thread when it's done.
- **Microtasks fully drain before the next macrotask** — not one-for-one
  interleaved. If a microtask schedules another microtask, that one also
  runs before any pending macrotask gets a turn.
- **A long-running synchronous block blocks *everything*** — timers,
  Promise callbacks, rendering (in a browser), all of it — because the call
  stack has to be empty before the event loop can process anything queued.
  This is why expensive synchronous work is a real performance problem in
  JS, even with async APIs available.

## Solutions

See `solutions/` after attempting the exercises yourself.
