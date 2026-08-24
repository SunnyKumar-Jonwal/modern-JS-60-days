# Day 10: Hoisting

**Module:** 1 — JS Fundamentals
**Environment:** Node

## Explanation

Recall from Day 1: a JS engine processes code in two phases — it first scans
("compiles") the code, then executes it. During that first pass, the engine
registers all variable and function declarations in their scope *before*
running any code line by line. This is **hoisting** — declarations behave as
if they were "moved to the top" of their scope, even though the source code
hasn't actually changed.

### Function declarations: fully hoisted

Both the name *and* the function body are available before the declaration's
line runs — that's why you could call `sayHi()` before its definition on
Day 8.

### var: hoisted, but only the declaration

`var x` is hoisted, but its *assignment* is not — the variable exists from the
top of its scope, initialized to `undefined`, until the assignment line
actually runs:
```js
console.log(a); // undefined — not a ReferenceError
var a = 5;
console.log(a); // 5
```

### let/const: hoisted, but unusable — the Temporal Dead Zone

`let` and `const` are technically hoisted too (the engine knows they exist),
but they're **not initialized** until their declaration line runs. Accessing
them before that point throws — this gap is called the **Temporal Dead Zone
(TDZ)**:
```js
console.log(b); // ReferenceError: Cannot access 'b' before initialization
let b = 5;
```
This is a deliberate safety improvement over `var` — it turns a silent
`undefined` bug into a loud, immediate error.

### Function expressions: hoisted like their variable

A function stored in a `var`/`let`/`const` follows *that* variable's hoisting
rules, not a function declaration's — the variable is hoisted, but the
function value isn't assigned to it until that line runs.

## Worked Example

See [`examples/hoisting.js`](examples/hoisting.js). Run it with:

```bash
node day-10/examples/hoisting.js
```

## Exercises

Work in [`exercises/exercises.js`](exercises/exercises.js).

1. **var hoisting** — log a `var` variable before its declaration line, then
   assign it, then log it again; observe `undefined` then the real value.
2. **TDZ with let** — attempt to log a `let` variable before its declaration,
   wrapped in `try/catch`; log the caught error's message.
3. **Function declaration hoisting** — call a function declaration before its
   definition in the file and show it works.
4. **Function expression is NOT hoisted the same way** — attempt to call a
   `const`-assigned function expression before its definition, wrapped in
   `try/catch`; log the caught error's message.
5. **Stretch: explain the two-phase model** — in a comment, explain (in your
   own words) why `var x; console.log(x); x = 5;` logs `undefined` instead of
   throwing, tying it back to the two-phase parse/execute model from Day 1.

## Common Gotchas

- **`var` hoisting hides bugs**: reading a `var` before its assignment doesn't
  crash — it silently gives `undefined`, which can propagate confusingly far
  before you notice something's wrong.
- **The TDZ is a feature, not a limitation.** It exists specifically to turn
  the `var` silent-`undefined` problem into a hard, immediate error for
  `let`/`const`.
- **"Hoisted" doesn't mean "moved."** The source code doesn't actually change
  position — only the *registration* of the name happens early. It's a mental
  model for how the engine's two-phase processing behaves, not a literal code
  transformation.

## Solutions

See `solutions/` after attempting the exercises yourself.
