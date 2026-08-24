# Day 3: Variables — var, let, const

**Module:** 1 — JS Fundamentals
**Environment:** Node

## Explanation

A variable is a named container for a value. JavaScript has three ways to
declare one: `var`, `let`, and `const`. `var` is the original (1995) way;
`let` and `const` arrived in ES6 (2015) specifically to fix problems with `var`.

```js
var oldStyle = 'works, but avoid it';
let mutable = 'can be reassigned';
const fixed = 'cannot be reassigned';
```

### const vs. let

- Use **`const` by default.** It signals "this binding won't be reassigned,"
  which makes code easier to reason about.
- Use **`let`** only when you know the variable needs to be reassigned later
  (a loop counter, a running total, etc.).
- **`const` doesn't mean "immutable value"** — it means the *binding* can't be
  reassigned. An object or array declared with `const` can still have its
  contents changed:
  ```js
  const person = { name: 'Ada' };
  person.name = 'Grace'; // fine — mutating the object, not reassigning person
  person = {};           // TypeError — reassigning the binding itself
  ```

### Why avoid var?

`var` has three behaviors that cause bugs, all fixed by `let`/`const`:
1. **No block scope** — a `var` inside an `if` block or a `for` loop "leaks"
   out to the whole function (deep dive: Day 9 — Scope).
2. **Redeclaration is allowed** — you can accidentally declare the same `var`
   name twice in the same scope with no error.
3. **Hoisting behaves confusingly** — `var` variables are usable (as
   `undefined`) before their declaration line runs (deep dive: Day 10 —
   Hoisting).

This course uses `var` only when a lesson is specifically contrasting it with
`let`/`const` — everywhere else, it's `const` or `let`.

## Worked Example

See [`examples/variables.js`](examples/variables.js). Run it with:

```bash
node day-03/examples/variables.js
```

## Exercises

Work in [`exercises/exercises.js`](exercises/exercises.js).

1. **Declare and log** — declare a `const` for your favorite programming
   language and a `let` for a count that starts at 0, then log both.
2. **Reassign the `let`** — reassign the count variable from exercise 1 to a
   new number and log it again.
3. **Catch the const error** — attempt to reassign a `const`, wrap it in a
   `try/catch` (shown in the example file), and log the caught error's message.
4. **Mutate vs. reassign** — declare a `const` holding an object with a
   `score` field; mutate `score` (allowed), then log the object to prove the
   binding never changed.
5. **Stretch: redeclare with `var`** — declare the same name twice with `var`
   in the same scope and show it doesn't throw, then explain in a comment why
   this is considered a footgun.

## Common Gotchas

- **`const` ≠ frozen value.** Beginners often expect `const obj = {}` to make
  `obj` fully immutable. It only locks the *variable binding*. Use
  `Object.freeze(obj)` if you actually need an immutable object (not covered in
  depth until later, but good to know it exists).
- **Reassigning a `const`** throws a `TypeError` at runtime, not a syntax error —
  your program still starts running before it crashes on that line.
- **Redeclaring `let`/`const` in the same scope** is a `SyntaxError` — this is a
  feature, not a bug: it catches copy-paste mistakes that `var` would silently
  allow.

## Solutions

See `solutions/` after attempting the exercises yourself.
