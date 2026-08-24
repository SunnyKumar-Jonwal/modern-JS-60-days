# Day 44: Module Pattern & Factory Pattern

**Module:** 5 — OOP, Testing, Tooling
**Environment:** Node

## Explanation

Two lightweight design patterns that lean on tools you already know
(closures, Day 15; object literals, Day 12) instead of `class`/`extends`.

### The Module Pattern

Uses a closure to create **private state**, exposing only a controlled
public interface — the same idea as Day 15's `makeBankAccount`, formalized
as a reusable pattern name:

```js
const counterModule = (function () {
  let count = 0; // private — not reachable from outside this IIFE

  return {
    increment() {
      count += 1;
      return count;
    },
    reset() {
      count = 0;
    },
  };
})(); // <- called immediately: an IIFE (Immediately Invoked Function Expression)

counterModule.increment(); // 1
counterModule.count;       // undefined — truly private, not just "convention"
```
The **IIFE** — `(function () { ... })()` — runs the function immediately and
only once, creating one closure whose private variables live for as long as
the returned object does. Before ES modules (Day 19) existed, this was the
standard way to avoid polluting the global scope with helper variables while
still sharing a controlled public API.

With ES modules now standard, you'll more often see the "module pattern"
achieved simply by what a file chooses to `export` vs. keep un-exported —
same idea, cleaner syntax, no IIFE needed. Still worth recognizing the IIFE
form in older code.

### The Factory Pattern

A regular function that **builds and returns objects**, instead of using
`new` with a class:
```js
function createUser(name, role) {
  return {
    name,
    role,
    describe() {
      return `${this.name} (${this.role})`;
    },
  };
}

const admin = createUser('Ada', 'admin');
admin.describe(); // 'Ada (admin)'
```
No `new`, no `this`-binding surprises (Day 16), no `class`/`extends`
ceremony — just a function returning a plain object. Great for simple cases,
or when you want to vary the returned object's shape based on arguments
without setting up an inheritance hierarchy.

### Module vs. class vs. factory — when to reach for which

- **Module pattern**: you need one shared piece of private state/behavior
  (a cache, a single config object, a counter) — not many independent
  instances.
- **Factory function**: you need many independent objects with shared
  *shape*, without needing `instanceof`/inheritance machinery.
- **`class`** (Days 42–43): you need many instances *and* want inheritance,
  `instanceof` checks, or the class-based idioms a codebase already uses.

None of these is strictly "better" — they're different tools for different
shapes of problem.

## Worked Example

See [`examples/patterns.js`](examples/patterns.js). Run it with:

```bash
node day-44/examples/patterns.js
```

## Exercises

Work in [`exercises/exercises.js`](exercises/exercises.js).

1. **Module pattern basics** — build a `settingsModule` IIFE with a private
   `settings` object, exposing `get(key)` and `set(key, value)` methods;
   confirm the underlying object isn't directly reachable from outside.
2. **Factory basics** — write `createPoint(x, y)` returning an object with
   `x`, `y`, and a `distanceFromOrigin()` method.
3. **Factory with variation** — write `createShape(type, ...)` that returns
   a different-shaped object depending on `type` (e.g. `'circle'` needs
   `radius`, `'rectangle'` needs `width`/`height`), each with an `area()`
   method appropriate to its type.
4. **Comparing to a class** — rewrite exercise 2's `createPoint` as a
   `Point` class instead, and note in a comment one concrete difference in
   how you'd use it (e.g. `new` required, `instanceof` available).
5. **Stretch: a counter module with reset** — extend exercise 1's module (or
   a new one) with a `reset()` method, and confirm state really is shared
   across multiple calls to the module's methods, not reset between them.

## Common Gotchas

- **Confusing the module pattern's privacy with just "not exporting" in
  an ES module** — both hide something from outside code, but the IIFE
  version is a runtime closure trick; ES module privacy is a language
  feature. Good to recognize both, but don't reach for an IIFE in new code
  that already uses ES modules — just don't export the thing.
- **Factory functions returning a *new* object each call** — unlike a
  module (one shared instance), calling a factory function twice gives you
  two completely independent objects, same as `new SomeClass()` twice would.
- **Overusing `class`/`extends` for simple cases** — if you don't need
  many instances or inheritance, a factory function or a plain object
  literal is often simpler and avoids `this`-binding footguns entirely.

## Solutions

See `solutions/` after attempting the exercises yourself.
