# Day 43: Class Inheritance & super

**Module:** 5 — OOP, Testing, Tooling
**Environment:** Node

## Explanation

### extends — building on another class

```js
class Animal {
  constructor(name) {
    this.name = name;
  }
  speak() {
    return `${this.name} makes a sound`;
  }
}

class Dog extends Animal {
  speak() { // overrides Animal's speak()
    return `${this.name} barks`;
  }
}

const dog = new Dog('Rex');
dog.speak(); // 'Rex barks'
dog instanceof Animal; // true — Dog IS-A Animal too
```
`Dog` inherits everything `Animal` has (properties set in the constructor,
methods) and can **override** any method by redefining it.

### super — calling the parent

```js
class Dog extends Animal {
  constructor(name, breed) {
    super(name); // MUST call this before using `this` — runs Animal's constructor
    this.breed = breed;
  }
  speak() {
    const base = super.speak(); // call the parent's version of this method
    return `${base}, specifically a bark`;
  }
}
```
- `super(...)` inside a subclass's `constructor` calls the **parent's**
  constructor — required before you can use `this`, if the subclass defines
  its own constructor at all.
- `super.methodName()` calls the **parent's** version of a method you've
  overridden — useful when you want to extend behavior, not replace it
  entirely.
- If a subclass doesn't define a `constructor` at all, JS automatically
  generates one that just calls `super(...)` with all the arguments passed
  through.

### Why prefer composition sometimes (a preview)

Deep inheritance chains (`class C extends B extends A`) can get rigid and
hard to change — a very common real-world lesson learned the hard way.
**Composition** (building objects out of smaller, combinable pieces instead
of a rigid hierarchy) is often preferred in modern JS. Day 44 covers the
factory pattern, one composition-friendly alternative — worth knowing
`extends` isn't always the right tool just because it's available.

## Worked Example

See [`examples/inheritance.js`](examples/inheritance.js). Run it with:

```bash
node day-43/examples/inheritance.js
```

## Exercises

Work in [`exercises/exercises.js`](exercises/exercises.js).

1. **Basic extends** — write a `Shape` base class with a `describe()`
   method, and a `Circle` subclass extending it; create a `Circle` and call
   `describe()`.
2. **super() in the constructor** — give `Circle` its own `constructor`
   that takes a `radius`, calls `super()`, and sets `this.radius`.
3. **Override + super.method()** — override `describe()` in `Circle` to call
   `super.describe()` and append the radius to the result.
4. **instanceof chain** — confirm a `Circle` instance is `instanceof`
   *both* `Circle` and `Shape`.
5. **Stretch: a second level** — write a `Sphere` class that `extends
   Circle`, adding a `volume()` method; confirm a `Sphere` instance is
   `instanceof` all three: `Sphere`, `Circle`, and `Shape`.

## Common Gotchas

- **Forgetting `super()` in a subclass constructor** — if a subclass defines
  its own `constructor`, it *must* call `super(...)` before accessing
  `this` (or before the constructor ends, if it never uses `this`) — leaving
  it out throws `ReferenceError: Must call super constructor... before
  accessing 'this'`.
- **`super.method()` only works inside a method defined in the subclass** —
  you can't call it from an arbitrary standalone function, only from within
  the class body where the override lives.
- **Overriding without calling `super.method()`** completely replaces the
  parent's behavior rather than extending it — decide deliberately whether
  you want to *replace* or *build on* the inherited method.

## Solutions

See `solutions/` after attempting the exercises yourself.
