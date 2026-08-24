# Day 9: Scope

**Module:** 1 — JS Fundamentals
**Environment:** Node

## Explanation

**Scope** determines where in your code a variable is visible/accessible.
JavaScript resolves variable names **lexically** — based on where code is
*written* in the file, not where it's called from.

### Global scope

Declared outside any function or block. Visible everywhere in the file
(and, in a browser without modules, across all scripts on the page — one more
reason to minimize globals).

### Function scope

`var` is scoped to the nearest enclosing **function**, not the block it's
written in:
```js
function example() {
  if (true) {
    var x = 'function-scoped';
  }
  console.log(x); // 'function-scoped' — visible outside the if block
}
```

### Block scope

`let` and `const` are scoped to the nearest enclosing **block** (`{ }`) —
`if`, `for`, `while`, or a bare block:
```js
function example() {
  if (true) {
    let y = 'block-scoped';
  }
  console.log(y); // ReferenceError: y is not defined
}
```
This is one of the concrete reasons `let`/`const` are preferred over `var`
(Day 3) — block scope matches what most people intuitively expect.

### Lexical scoping and nested functions

A function can access variables from any scope it's nested inside — this
chain is called the **scope chain**:
```js
function outer() {
  const message = 'from outer';
  function inner() {
    console.log(message); // inner can "see" outer's variables
  }
  inner();
}
```
This nested-access pattern is the foundation for **closures**, covered in
depth on Day 15.

### Accidental globals

Assigning to an undeclared variable (no `var`/`let`/`const`) creates an
accidental **global** — even inside a function. Always declare your variables.

## Worked Example

See [`examples/scope.js`](examples/scope.js). Run it with:

```bash
node day-09/examples/scope.js
```

## Exercises

Work in [`exercises/exercises.js`](exercises/exercises.js).

1. **var leaks out of a block** — demonstrate that a `var` declared inside an
   `if` block is still accessible right after the block.
2. **let stays in the block** — demonstrate that a `let` declared inside an
   `if` block throws a `ReferenceError` when accessed after the block (use
   `try/catch` to catch and log it, so the file still runs).
3. **Nested function access** — write an outer function with a local variable
   and a nested inner function that reads (but doesn't modify) it; call the
   inner function and log the result.
4. **Shadowing** — declare a variable in an outer scope and a same-named `let`
   in an inner block; show the inner one "shadows" (temporarily hides) the
   outer one without changing it.
5. **Stretch: accidental global** — write a function that assigns to a
   variable without declaring it, call the function, then log that variable
   from outside the function to show it leaked to the global scope.

## Common Gotchas

- **`var`'s function scope surprises people who expect block scope** — a
  `var` inside a loop's body is often accidentally shared/reused across
  iterations in ways `let` isn't (this shows up sharply once closures and
  callbacks enter the picture in Module 2).
- **Shadowing** is legal but can be confusing — a same-named inner variable
  doesn't change the outer one, it just hides it for that block. Rename
  variables when shadowing isn't intentional.
- **Accidental globals from missing declarations** are avoided automatically
  in ES module code and in `'use strict'` mode (throws instead of silently
  creating a global) — one more reason modern JS defaults to strict behavior.

## Solutions

See `solutions/` after attempting the exercises yourself.
