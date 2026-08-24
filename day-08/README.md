# Day 8: Functions

**Module:** 1 — JS Fundamentals
**Environment:** Node

## Explanation

A function is a reusable block of code. JavaScript has several ways to define
one.

### Function declaration

```js
function add(a, b) {
  return a + b;
}
```
Declarations are **hoisted** (usable before their line in the file — full
explanation Day 10), so the order you define them in a file matters less.

### Function expression

```js
const add = function (a, b) {
  return a + b;
};
```
Stored in a variable. **Not** hoisted the same way — the variable must be
assigned before you call it.

### Parameters, arguments, defaults

The names in the function definition (`a`, `b`) are **parameters**; the actual
values passed in when calling (`add(2, 3)`) are **arguments**. Parameters can
have **default values**, used when no argument (or `undefined`) is passed:
```js
function greet(name = 'friend') {
  return `Hello, ${name}!`;
}
greet();        // 'Hello, friend!'
greet('Ada');   // 'Hello, Ada!'
```

### return

A function without an explicit `return` returns `undefined`. `return` also
immediately exits the function — code after it in the same block never runs.

### Functions are values

This matters a lot later (closures, callbacks, Module 4): functions in JS are
**first-class values** — you can store them in variables, pass them as
arguments to other functions, and return them from functions, just like any
other value.

## Worked Example

See [`examples/functions.js`](examples/functions.js). Run it with:

```bash
node day-08/examples/functions.js
```

## Exercises

Work in [`exercises/exercises.js`](exercises/exercises.js).

1. **Declaration vs. expression** — write `multiply(a, b)` as a function
   declaration, and `divide(a, b)` as a function expression; call both.
2. **Default parameter** — write `power(base, exponent = 2)` that defaults to
   squaring when no exponent is given.
3. **Early return** — write `absoluteValue(n)` that returns early for the
   non-negative case instead of using an `if/else`.
4. **Function as a value** — store a function in a variable, then pass that
   variable as an argument to another function which calls it.
5. **Stretch: hoisting check** — call a function declaration *before* its
   definition in the file and show it still works; explain why in a comment
   (full topic is Day 10).

## Common Gotchas

- **Missing `return`** is one of the most common beginner bugs — the function
  runs fine but always "returns" `undefined`, and the caller silently gets
  nothing useful.
- **Function expressions aren't hoisted the way declarations are.** Calling a
  function expression before its assignment line throws
  `Cannot access 'x' before initialization` (if `let`/`const`) or gives
  `undefined is not a function` (if `var`).
- **Extra or missing arguments don't throw.** JS doesn't enforce arity — call
  `add(1)` and `b` is just `undefined` inside the function, silently producing
  `NaN` rather than an error.

## Solutions

See `solutions/` after attempting the exercises yourself.
