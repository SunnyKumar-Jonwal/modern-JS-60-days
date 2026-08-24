# Day 41: Prototypes & Prototypal Inheritance

**Module:** 5 — OOP, Testing, Tooling
**Environment:** Node

## Explanation

JavaScript's object system is different from classical OOP languages
(Java, C++): instead of classes being a blueprint stamped into instances, JS
objects link to **other objects** and borrow their properties/methods
through a chain. ES6 `class` (Day 42) is built entirely on top of this — so
this day is the real mechanism underneath, before the friendlier syntax.

### Every object has a prototype

```js
const animal = {
  eat() {
    return `${this.name} is eating`;
  },
};

const dog = Object.create(animal); // dog's prototype is `animal`
dog.name = 'Rex';
dog.eat(); // 'Rex is eating' — dog doesn't have eat(), but its prototype does
```
When you access a property/method that isn't found directly on an object,
JS automatically looks up the **prototype chain** — the object's prototype,
then *that* object's prototype, and so on, until it's found (or the chain
ends at `null`).

### Functions, `new`, and `.prototype`

Before `class` existed (and still under the hood), functions doubled as
constructors:
```js
function Animal(name) {
  this.name = name;
}
Animal.prototype.eat = function () {
  return `${this.name} is eating`;
};

const cat = new Animal('Whiskers');
cat.eat(); // 'Whiskers is eating'
```
`new Animal('Whiskers')` does three things: creates a new object, sets its
prototype to `Animal.prototype`, and runs `Animal` with `this` bound to that
new object. Every function has a `.prototype` property (an object) —
instances created with `new` link to it.

### Checking the chain

```js
cat.hasOwnProperty('name');   // true — set directly on the instance
cat.hasOwnProperty('eat');    // false — it's on the prototype, not the instance
'eat' in cat;                 // true — `in` checks the whole chain (Day 12)
Object.getPrototypeOf(cat) === Animal.prototype; // true
cat instanceof Animal;        // true
```

### Why this matters even though you'll write `class`

`class` (Day 42) is syntax sugar over exactly this mechanism — a class's
methods live on `.prototype`, just like the manual version above, and
`instanceof`/prototype chain rules are identical. Understanding this layer
means `class` behavior is never a mystery, and explains prototype-related
errors/quirks you'll eventually hit in real code.

## Worked Example

See [`examples/prototypes.js`](examples/prototypes.js). Run it with:

```bash
node day-41/examples/prototypes.js
```

## Exercises

Work in [`exercises/exercises.js`](exercises/exercises.js).

1. **Object.create basics** — create a `vehicle` object with a `honk()`
   method, then create a `car` linked to it via `Object.create`; call
   `car.honk()` even though `car` doesn't define it directly.
2. **Constructor function + .prototype** — write a `Person(name, age)`
   constructor function with an `introduce()` method on
   `Person.prototype`; create two instances and call `introduce()` on both.
3. **hasOwnProperty vs. in** — for one of your `Person` instances, show that
   `hasOwnProperty('name')` is `true` but `hasOwnProperty('introduce')` is
   `false`, while `'introduce' in instance` is `true`.
4. **instanceof and the chain** — confirm `instance instanceof Person` is
   `true`, and log `Object.getPrototypeOf(instance) === Person.prototype`.
5. **Stretch: shared vs. own state** — add a property directly to
   `Person.prototype` (e.g. `species = 'human'`), then show that *all*
   instances see it, but setting `instance.species = 'other'` on just one
   instance only affects that one (doesn't touch the prototype or other
   instances).

## Common Gotchas

- **Methods on the prototype are shared; own properties are per-instance.**
  Forgetting this distinction is the source of a lot of confusion — mutating
  a prototype method's *object/array default* would affect every instance,
  which is almost never what you want (a classic bug when learners
  mistakenly assign shared mutable state to a prototype instead of an
  instance).
- **`hasOwnProperty` vs. `in`** — exactly the Day 12 gotcha, but now with a
  real reason objects have inherited properties: methods living on the
  prototype.
- **Forgetting `new`** when calling a constructor function (`Animal('Rex')`
  instead of `new Animal('Rex')`) doesn't create a new object at all — `this`
  ends up bound incorrectly (the global object in non-strict mode, Day 16),
  silently producing bugs instead of an error. `class` (Day 42) fixes this by
  throwing if you forget `new`.

## Solutions

See `solutions/` after attempting the exercises yourself.
