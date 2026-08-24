# JavaScript Interview Question Bank

30 common JavaScript interview questions, with explained answers, covering
the whole course (Days 1–60). Organized roughly in the order the topics
appear in the curriculum — a good order to review them in too.

---

### 1. What's the difference between `var`, `let`, and `const`?

`var` is function-scoped, can be redeclared, and is hoisted with an initial
value of `undefined`. `let` and `const` are block-scoped, cannot be
redeclared in the same scope, and are hoisted into a Temporal Dead Zone
(unusable until their declaration line runs). `const` additionally cannot
be reassigned after its initial assignment — though if it holds an object
or array, the *contents* can still be mutated; only the binding itself is
locked. Default to `const`; use `let` only when reassignment is needed;
avoid `var` in new code. *(Day 3)*

### 2. What is hoisting?

During a JS engine's compile phase (before any code executes), variable and
function declarations are registered in their scope ahead of time.
Function declarations are hoisted fully (name and body), so they can be
called before their line in the file. `var` declarations are hoisted but
initialized to `undefined` until their assignment line actually runs.
`let`/`const` are hoisted but left uninitialized (see the Temporal Dead
Zone, next question). *(Day 10)*

### 3. What is the Temporal Dead Zone?

The gap between the start of a scope and the line where a `let`/`const`
variable is actually declared. Accessing the variable during that gap
throws `ReferenceError: Cannot access '<name>' before initialization`,
rather than silently giving `undefined` the way `var` would. It's a
deliberate safety improvement — it turns a common `var` bug into an
immediate, loud error. *(Day 10)*

### 4. What's the difference between `==` and `===`?

`===` ("strict equality") compares value and type with no conversion.
`==` ("loose equality") converts the operands to a common type first,
which produces surprising results (`'' == false` is `true`, `null ==
undefined` is `true` but `null == 0` is `false`). Default to `===`/`!==`
unless you specifically want the coercion behavior. *(Day 5)*

### 5. What are truthy and falsy values?

Every value is truthy unless it's one of the eight falsy values: `false`,
`0`, `-0`, `0n`, `''`, `null`, `undefined`, and `NaN`. This matters because
`if`, `&&`, `||`, and ternaries all coerce their condition to a boolean
using these rules — so `'0'` (a non-empty string) and `[]`/`{}` (empty
array/object) are all truthy, which surprises people. *(Day 5)*

### 6. What is a closure? Give an example.

A closure is a function that retains access to variables from the scope it
was defined in, even after that outer scope has finished executing.

```js
function makeCounter() {
  let count = 0;
  return function () {
    count += 1;
    return count;
  };
}
const counter = makeCounter();
counter(); // 1
counter(); // 2
```

Each call to `makeCounter()` creates a new, independent closure over its
own `count`. Closures are the mechanism behind private state, function
factories, and most callback-based code. *(Day 15)*

### 7. How is `this` determined in JavaScript?

By **how a function is called**, not where it's defined (arrow functions
are the exception — see next question). Called as `obj.method()`, `this`
is `obj`. Called as a bare function, `this` is the global object in
non-strict code or `undefined` in strict code/classes. Called with
`.call()`/`.apply()`/`.bind()`, `this` is whatever was explicitly passed.
A method passed as a bare callback (`setTimeout(obj.method)`) loses its
`this` — a very common real-world bug, usually fixed with `.bind()` or an
arrow-function wrapper. *(Day 16)*

### 8. What's the difference between an arrow function and a regular function?

Arrow functions don't have their own `this`, `arguments`, or ability to be
used as a constructor — they inherit `this` lexically from the enclosing
scope, permanently, at the time they're defined. This makes them ideal for
callbacks that need to reference an outer `this` (e.g. inside a class
method), but wrong for object methods that need their *own* `this`, and
impossible to use with `new`. *(Day 17)*

### 9. What is the event loop?

The mechanism that lets single-threaded JavaScript handle asynchronous
operations. Synchronous code runs on the call stack. Async operations
(timers, network, I/O) are handled by the environment (browser/Node) and,
once ready, their callbacks are placed in a queue. The event loop's rule:
once the call stack is empty, drain the **microtask queue** (Promise
callbacks, `await` continuations) completely, then run **one** task from
the **macrotask queue** (`setTimeout`, I/O callbacks), then repeat. This is
why a `Promise.resolve().then()` always runs before a `setTimeout(fn, 0)`,
regardless of the timer's delay. *(Day 36)*

### 10. What's the difference between a Promise and async/await?

`async`/`await` is syntax sugar over Promises — same underlying mechanism,
different syntax. A Promise is consumed with `.then()`/`.catch()`; an
`async` function lets you `await` a Promise and get its resolved value
directly, writing async code that reads top-to-bottom like synchronous
code. An `async` function always returns a Promise itself, even if you
`return` a plain value. *(Days 32, 34)*

### 11. How does error handling differ across callbacks, Promises, and async/await?

Callbacks use the **error-first** convention: `callback(error, result)`,
checked manually at each step. Promises use `.catch()`, which catches a
rejection (or a thrown error inside a `.then()`) from any earlier step in
the chain. `async`/`await` uses ordinary `try/catch`, exactly like
synchronous code — the biggest ergonomic win of `async`/`await` over raw
Promises. *(Days 31, 32, 35)*

### 12. What is prototypal inheritance?

JavaScript objects link to other objects via an internal prototype
reference, forming a **prototype chain**. Accessing a property that isn't
found directly on an object makes the engine look up that chain until it's
found (or the chain ends at `null`). `Object.create(proto)` and
constructor functions with `.prototype` are the manual mechanisms;
`class`/`extends` (below) is built entirely on top of this. *(Day 41)*

### 13. How does `class` relate to prototypes?

`class` is syntax sugar over the prototype mechanism. Methods defined in a
class body end up on the class's `.prototype`, shared by every instance,
exactly as if you'd written `SomeClass.prototype.method = ...` by hand.
`extends` sets up the prototype chain between a subclass and its parent;
`super()` calls the parent's constructor; `super.method()` calls the
parent's version of an overridden method. Unlike plain constructor
functions, classes throw if called without `new`, and are always
implicitly strict. *(Days 41–43)*

### 14. What's the difference between `null` and `undefined`?

`undefined` is JavaScript's own default — an uninitialized variable, a
missing object property, or a function with no `return` all give
`undefined`. `null` is a value a programmer assigns deliberately to mean
"empty, on purpose." `null == undefined` is `true` (loose equality treats
them as equivalent); `null === undefined` is `false` (different types).
*(Day 4)*

### 15. Explain `map`, `filter`, and `reduce`.

All three are array methods taking a callback, none of which mutate the
original array. `map` transforms every element into a new array of the
same length. `filter` keeps only elements where the callback returns
truthy, producing a (possibly shorter) new array. `reduce` walks the array
accumulating a single result (a number, object, or any shape), using a
callback that receives the running accumulator and the current element —
always pass an explicit initial value to avoid edge-case bugs on
empty arrays. *(Days 13–14)*

### 16. What's the difference between `.forEach()` and `.map()`?

`.forEach()` runs a callback once per element purely for side effects and
always returns `undefined` — trying to capture "the result" of a
`.forEach()` is a common beginner mistake. `.map()` builds and returns a
new array of transformed values. If you're building a new array, use
`.map()`; if you're just doing something with each element, use
`.forEach()`. *(Day 13)*

### 17. What is event delegation, and why use it?

Instead of attaching a listener to every individual child element,
attach **one** listener to a common parent and use `event.target` (which
bubbles up through ancestors, Day 24) to figure out which specific child
was interacted with. This automatically covers elements added to the DOM
*after* the listener was attached — essential for dynamic lists, since a
listener can't be attached to an element that doesn't exist yet. *(Day 24)*

### 18. What's the difference between `localStorage` and `sessionStorage`?

Same key-value API for both. `localStorage` persists until explicitly
cleared, even across browser restarts, and is shared across all tabs of
the same origin. `sessionStorage` is cleared when the tab/window closes,
and isn't shared between tabs. Both only store strings — use
`JSON.stringify`/`JSON.parse` to round-trip objects and arrays. *(Day 27)*

### 19. How does `fetch()` handle errors, and what's the common gotcha?

`fetch()`'s returned Promise only **rejects** on a true network failure
(offline, DNS failure) — it does **not** reject on HTTP error status codes
like 404 or 500. You have to check `response.ok` (or `response.status`)
yourself and `throw` if it's not what you expect, or a failed request will
silently be treated as a "success" with an error body. *(Days 28, 38)*

### 20. What's the difference between synchronous and asynchronous code?

Synchronous code runs immediately, in order, blocking further execution
until it finishes. Asynchronous code (timers, network requests, file I/O)
is handed off to the environment, letting the rest of the script continue
immediately — its result arrives later, via a callback, Promise, or
`await`. JavaScript is single-threaded, so this asynchronous model (backed
by the event loop) is how it avoids freezing entirely while waiting on
slow operations. *(Days 31, 36)*

### 21. What are template literals and destructuring?

Template literals (`` `${expr}` ``) are backtick strings supporting
interpolation and real multi-line text, replacing manual `+`
concatenation. Destructuring pulls values out of objects (`const { name }
= obj`) or arrays (`const [first] = arr`) into standalone variables in one
step, including renaming, default values, and nesting — extremely common
in function parameters (`function f({ id, name }) {}`). *(Day 18)*

### 22. What's the difference between spread and rest?

Same `...` syntax, opposite jobs based on context. **Spread** expands a
collection: `[...arr]` (copy/combine arrays), `{ ...obj }` (copy/merge
objects — both shallow copies), or as individual function arguments.
**Rest** collects: `function f(...args)` gathers extra arguments into a
real array; `const [first, ...rest] = arr` gathers "everything else" during
destructuring. *(Day 19)*

### 23. What is JSON, and why can't it store functions?

JSON (JavaScript Object Notation) is a text-based data format — a strict
subset of JS object/array literal syntax used to exchange data between
systems (APIs, `localStorage`, config files). It supports only strings,
numbers, booleans, `null`, objects, and arrays — no functions, `undefined`,
or `Symbol`s, because JSON is meant purely for **data**, not behavior;
those are silently dropped by `JSON.stringify`. `JSON.parse` throws on
invalid JSON, so external JSON (an API response, a file) should always be
parsed inside a `try/catch`. *(Day 37)*

### 24. What is middleware in Express?

A function with the signature `(req, res, next)` that runs *before* a
route handler, able to inspect/modify the request or response, or stop the
request early. It must call `next()` to pass control along — forgetting
`next()` leaves the request hanging forever with no response. Common uses:
logging, `express.json()` (parses the request body into `req.body`),
authentication checks, and error handling (a 4-argument
`(err, req, res, next)` middleware, registered last). *(Day 55)*

### 25. What is REST, and what do the main HTTP methods mean?

REST (REpresentational State Transfer) is a set of conventions for
designing APIs around **resources** (nouns, like `/books`) rather than
actions, using the HTTP method to express the operation: `GET` reads,
`POST` creates, `PUT` replaces, `PATCH` partially updates, `DELETE`
removes. Following these conventions (plus consistent status codes and
response shapes) makes an API predictable to use without reading its
implementation. *(Day 56)*

### 26. What's the difference between `PUT` and `PATCH`?

`PUT` is meant to replace the **entire** resource with what the client
sends — any field not included is conceptually gone. `PATCH` updates only
the fields actually sent, leaving everything else on the existing resource
unchanged. In practice, many simple APIs use `PUT` loosely for partial
updates too, but the distinction is worth knowing precisely. *(Day 56)*

### 27. What is a higher-order function?

A function that takes another function as an argument, returns a function,
or both. `map`/`filter`/`reduce`/`forEach` are all higher-order functions
(they take a callback); a function like `makeMultiplier(factor)` that
*returns* a customized function is also higher-order. They're a core
building block for composing behavior in JavaScript. *(Days 13, 15)*

### 28. What's the difference between the module pattern, the factory pattern, and a class?

The **module pattern** (an IIFE closing over private state) gives you one
shared instance with a controlled public API — good for a single cache,
config object, or singleton-like piece of state. A **factory function**
returns a new plain object each call, with shared shape but no
`instanceof`/inheritance machinery, and no `this`-binding surprises. A
**class** is the right tool when you need many instances *and*
inheritance/`instanceof` checks, or a codebase's existing class-based
idioms. None is universally "better" — pick based on how many instances
you need and whether inheritance is actually useful. *(Day 44)*

### 29. What's the difference between CommonJS and ES modules?

CommonJS (`require`/`module.exports`) is Node's original module system —
synchronous, and `require` can be called conditionally anywhere in a file.
ES modules (`import`/`export`, Day 19) are the modern JS standard —
resolved statically before any code runs, and supported both in browsers
(`<script type="module">`) and Node (`.mjs` files, or `"type": "module"`
in `package.json`). They look similar but are genuinely different systems
under the hood; Node supports both. *(Days 19, 51)*

### 30. What is `NaN`, and how do you check for it?

`NaN` ("Not a Number") is the result of an invalid numeric operation, like
`0 / 0` or `undefined + 1`. Its most confusing property: `NaN === NaN` is
`false` — it's the only value in JavaScript that isn't equal to itself, so
`=== NaN` can never detect it. Use `Number.isNaN(value)` instead (not the
older global `isNaN()`, which coerces its argument first and gives false
positives for things like `isNaN('hello')`). *(Day 4)*
