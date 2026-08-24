# Day 17: Arrow Functions

**Module:** 2 — Arrays, Objects, Closures, ES6+
**Environment:** Node

## Explanation

Arrow functions (ES6) are a more compact function syntax, used heavily as
callbacks — you've already seen dozens of them in Days 13–16. Time to cover
them properly.

### Syntax variations

```js
// Full form — same as a regular function expression, different syntax
const add = (a, b) => {
  return a + b;
};

// Implicit return — no braces, no `return` keyword, one expression
const add2 = (a, b) => a + b;

// Single parameter — parens are optional
const square = (n) => n * n;
const square2 = n => n * n;

// No parameters — parens required
const sayHi = () => 'hi';

// Returning an object literal — needs parens, or `{` reads as a block
const makePoint = (x, y) => ({ x, y });
```

### Arrow functions vs. regular functions

1. **No own `this`** (Day 16) — arrows inherit `this` from their enclosing
   scope, permanently. This is why they're the default choice for callbacks
   that need to reference an outer object's `this`.
2. **Can't be used as constructors** — `new MyArrow()` throws. (Constructors
   come with classes, Module 5.)
3. **No `arguments` object of their own** — regular functions have an
   automatic `arguments` array-like object holding whatever was passed in;
   arrow functions don't get one. Instead, `arguments` inside an arrow
   function resolves lexically, like any other variable — it refers to the
   nearest *regular* function's `arguments`, if there is one enclosing it.
   Prefer rest parameters (Day 19) over relying on `arguments` at all.
4. **Can't be a generator** — not relevant yet, just worth knowing arrows
   have limits, they're not a strict superset of regular functions.

### When to use which

- **Callbacks** (`map`, `filter`, event handlers, promises) → arrow, almost
  always — concise, and predictable `this`.
- **Object methods** → regular function syntax (`greet() {}` shorthand,
  Day 12), *not* an arrow — you want `this` to be the object.
- **Top-level named functions** you want hoisted/self-documenting → function
  declarations are often clearer.

## Worked Example

See [`examples/arrow-functions.js`](examples/arrow-functions.js). Run it with:

```bash
node day-17/examples/arrow-functions.js
```

## Exercises

Work in [`exercises/exercises.js`](exercises/exercises.js).

1. **Convert to arrow** — take three regular function expressions (add,
   isEven, greet) and rewrite each as an arrow function, using implicit
   return where it makes sense.
2. **Object literal return** — write an arrow function `makeUser(name, age)`
   that returns an object `{ name, age }` using the parens trick.
3. **map with arrows** — given an array of numbers, use `map` with an arrow
   function to cube each one.
4. **this in an arrow vs regular method** — given an object with one arrow
   method and one regular method, both trying to use `this.value`, call both
   and observe the difference (tie back to Day 16).
5. **Stretch: arrows and `arguments`** — write a regular function that takes
   a few parameters and, inside it, defines an arrow function that reads
   `arguments.length`; call the outer function and log what the arrow sees
   (it's the *outer* function's arguments, not its own).

## Common Gotchas

- **Using an arrow function for an object method** is a very common mistake
  once people learn arrows — it silently breaks `this` inside that method
  (see Day 16, Gotcha 3). Use the method shorthand (`greet() {}`) instead.
- **Implicit-return object literals need parens**: `() => { name: 'Ada' }` is
  parsed as a function *body* containing a labeled statement, not an object —
  it doesn't do what you want. Always wrap with parens: `() => ({ name: 'Ada' })`.
- **Arrow functions can't be hoisted the way declarations can**, since
  they're always assigned to a variable — same hoisting rules as any
  `const`/`let` function expression (Day 10).

## Solutions

See `solutions/` after attempting the exercises yourself.
