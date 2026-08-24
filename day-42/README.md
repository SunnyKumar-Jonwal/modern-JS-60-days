# Day 42: ES6 Classes

**Module:** 5 — OOP, Testing, Tooling
**Environment:** Node

## Explanation

`class` (ES6) is syntax sugar over exactly the prototype mechanism from
Day 41 — cleaner to write and read, same underlying behavior.

### Basic class syntax

```js
class Animal {
  constructor(name) {
    this.name = name; // instance property, set per-object
  }

  eat() { // ends up on Animal.prototype, shared by every instance
    return `${this.name} is eating`;
  }
}

const cat = new Animal('Whiskers');
cat.eat(); // 'Whiskers is eating'
```
- `constructor` runs when you call `new Animal(...)` — this is where you set
  instance-specific properties (equivalent to Day 41's constructor function
  body).
- Regular methods (`eat() {}`) are automatically placed on `Animal.prototype`
  — shared across every instance, exactly like Day 41's manual
  `Animal.prototype.eat = ...`.

### Classes are always strict, and require `new`

Unlike plain functions (Day 41's gotcha), forgetting `new` with a class
throws immediately: `TypeError: Class constructor Animal cannot be invoked
without 'new'`. This is one concrete improvement classes give you for free.

### Getters and setters

```js
class Circle {
  constructor(radius) {
    this.radius = radius;
  }
  get area() { // accessed like a property, not called like a method
    return Math.PI * this.radius ** 2;
  }
  set diameter(value) {
    this.radius = value / 2;
  }
}
const c = new Circle(5);
c.area;        // computed on access, no parentheses
c.diameter = 10; // runs the setter, updates radius to 5
```

### Static methods/properties

Belong to the **class itself**, not instances — useful for utility
functions related to the class that don't need a specific instance:
```js
class MathUtils {
  static square(n) {
    return n * n;
  }
}
MathUtils.square(4); // 16 — called on the class, not an instance
```

### Private fields (a modern addition)

A `#` prefix makes a field truly inaccessible from outside the class —
stronger than Day 15's closure-based privacy, and built into the language:
```js
class Counter {
  #count = 0; // private — only accessible inside this class
  increment() {
    this.#count += 1;
    return this.#count;
  }
}
const counter = new Counter();
counter.increment(); // 1
counter.#count;       // SyntaxError — not accessible from outside at all
```

## Worked Example

See [`examples/classes.js`](examples/classes.js). Run it with:

```bash
node day-42/examples/classes.js
```

## Exercises

Work in [`exercises/exercises.js`](exercises/exercises.js).

1. **Basic class** — write a `Book` class with `title`/`author` set in the
   constructor and a `describe()` method returning a formatted string;
   create an instance and call it.
2. **Getter/setter** — write a `Temperature` class storing Celsius
   internally, with a `fahrenheit` getter (converted) and a `fahrenheit`
   setter (converts back and stores as Celsius).
3. **Static method** — write an `IdGenerator` class with a `static
   generate()` method returning an incrementing id each call (using a
   private static counter field).
4. **Private fields** — write a `BankAccount` class with a `#balance`
   private field, `deposit()`/`withdraw()` methods, and a `getBalance()`
   method; confirm `#balance` can't be read directly from outside.
5. **Stretch: forgetting `new`** — attempt to call your `Book` class without
   `new`, wrap it in `try/catch`, and log the resulting error's message.

## Common Gotchas

- **Methods aren't automatically bound to the instance** — passing
  `instance.method` as a bare callback still loses `this`, exactly like
  Day 16's gotcha with object methods. Classes don't fix this by themselves
  (arrow-function class fields, covered lightly here, or `.bind()` do).
- **Private fields must be declared** (`#count;` or `#count = 0;`) somewhere
  in the class body — you can't just start using `this.#count` without a
  matching field declaration; that's a `SyntaxError`.
- **`class` declarations are NOT hoisted the way function declarations
  are** — they're hoisted into a Temporal Dead Zone, same as `let`/`const`
  (Day 10). Using a class before its definition line throws.

## Solutions

See `solutions/` after attempting the exercises yourself.
