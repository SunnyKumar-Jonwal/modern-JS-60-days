# Day 16: The `this` Keyword

**Module:** 2 — Arrays, Objects, Closures, ES6+
**Environment:** Node

## Explanation

`this` refers to "the object the current function is running as a method
of" — but **what that means depends entirely on *how* the function was
called**, not where it was defined. This trips up almost everyone at first.

### Rule 1: method call — `this` is the object before the dot

```js
const person = {
  name: 'Ada',
  greet() {
    return `Hi, I'm ${this.name}`;
  },
};
person.greet(); // "Hi, I'm Ada" — this === person
```

### Rule 2: plain function call — the global object, or undefined in strict mode

```js
function standalone() {
  return this;
}
standalone(); // the global object, in a plain Node/browser script
```
Node's `.js` files (CommonJS) and plain `<script>` tags in a browser are
**not strict by default**, so a function called with no receiver gets `this`
set to the global object (`global` in Node, `window` in a browser) — almost
never what you actually want. Adding `'use strict';` at the top of a file (or
writing an ES module, or writing inside a class body — both are always
strict) makes `this` `undefined` instead in this case, which is why you'll
often see `this` come back as `undefined` in modern codebases and tutorials.

### Rule 3: losing `this` — a very common bug

If you pull a method off its object and call it separately, it loses its
connection to that object:
```js
const greetFn = person.greet;
greetFn(); // "Hi, I'm undefined" — `this` is the global object, not `person`
```
This bites people constantly with callbacks and event handlers, where a
method gets passed as a bare function reference.

### Rule 4: arrow functions don't have their own `this`

Arrow functions (Day 17) don't set `this` based on how they're called — they
inherit `this` from the **enclosing lexical scope**, permanently, at the time
they're defined. This makes them extremely useful for callbacks that need to
keep the outer `this`:
```js
const person = {
  name: 'Ada',
  delayedGreet() {
    setTimeout(() => {
      console.log(this.name); // arrow function keeps `person` as `this`
    }, 0);
  },
};
```
If `delayedGreet` had used a regular `function` for the callback, `this`
inside it would NOT be `person` (Rule 2/3 apply instead).

### Fixing lost `this`: bind, call, apply (preview)

- `fn.bind(obj)` returns a new function permanently locked to `this = obj`.
- `fn.call(obj, ...args)` / `fn.apply(obj, argsArray)` call `fn` immediately
  with `this` set to `obj`.

These matter more once classes (Module 5) are in the picture — for now, know
they exist as the manual fix for "lost `this`."

## Worked Example

See [`examples/this-keyword.js`](examples/this-keyword.js). Run it with:

```bash
node day-16/examples/this-keyword.js
```

## Exercises

Work in [`exercises/exercises.js`](exercises/exercises.js).

1. **Method call** — write an object with a method that uses `this` to
   return a greeting; call it as a method and log the result.
2. **Losing `this`** — pull that method off the object into a standalone
   variable, call it, and show `this.name` fails or gives the wrong thing
   (wrap in `try/catch` if needed).
3. **Fix with bind** — use `.bind(obj)` to fix the extracted method from
   exercise 2 so it works correctly again.
4. **Arrow vs. regular in a callback** — write an object method that uses
   `setTimeout` twice: once with a regular `function` callback (loses
   `this`) and once with an arrow function callback (keeps `this`); log both
   outcomes.
5. **Stretch: call/apply** — write a plain function that uses `this.name`,
   and invoke it with `.call()` against two different objects to show `this`
   changing per-call.

## Common Gotchas

- **`this` is determined at call time, not definition time** (except for
  arrow functions). The exact same function can have a different `this` on
  every call, depending on how it's invoked.
- **Passing a method as a callback loses its `this`.** `element.addEventListener('click', obj.method)` (Module 3) is the single most common place this bug shows up in real code — the fix is `.bind(obj)` or an arrow-function wrapper.
- **Arrow functions are the wrong tool for object methods** that need their
  own `this` — since they inherit `this` lexically, an arrow function used
  directly as `{ greet: () => this.name }` won't have `this` bound to the
  object at all.

## Solutions

See `solutions/` after attempting the exercises yourself.
