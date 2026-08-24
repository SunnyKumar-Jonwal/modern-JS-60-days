# Day 12: Objects Deep Dive

**Module:** 2 — Arrays, Objects, Closures, ES6+
**Environment:** Node

## Explanation

An object is a collection of **key-value pairs** (properties). Keys are
strings (or symbols); values can be anything, including functions (then
called **methods**) and other objects.

```js
const person = {
  name: 'Ada',
  age: 30,
  greet() {
    return `Hi, I'm ${this.name}`; // `this` — full topic Day 16
  },
};
```

### Accessing properties

- **Dot notation**: `person.name` — use when the key is a known, valid
  identifier.
- **Bracket notation**: `person['name']` — required when the key is dynamic
  (stored in a variable) or not a valid identifier (has spaces, starts with a
  number, etc.):
  ```js
  const key = 'age';
  person[key]; // 30 — dot notation can't do this
  ```

### Adding, updating, deleting

```js
person.email = 'ada@example.com'; // add
person.age = 31;                  // update
delete person.email;              // remove
```

### Checking for a property

- `'name' in person` — checks own **and** inherited properties
- `person.hasOwnProperty('name')` — checks only the object's own properties
  (usually what you want)

### Useful static methods

- `Object.keys(obj)` — array of an object's keys
- `Object.values(obj)` — array of its values
- `Object.entries(obj)` — array of `[key, value]` pairs (pairs great with
  `for...of`, and with `map`/`filter` starting Day 13)

### Nested objects

Objects can contain objects/arrays as values — access chains with dots:
```js
const company = { hq: { city: 'Remote', country: 'n/a' } };
company.hq.city; // 'Remote'
```

## Worked Example

See [`examples/objects.js`](examples/objects.js). Run it with:

```bash
node day-12/examples/objects.js
```

## Exercises

Work in [`exercises/exercises.js`](exercises/exercises.js).

1. **Build and access** — create an object representing a book (`title`,
   `author`, `year`), log one property with dot notation and one with bracket
   notation using a variable key.
2. **Update and delete** — add a `pages` property, update `year`, then
   `delete` `pages`; log the object after each step.
3. **`in` vs `hasOwnProperty`** — demonstrate a case where `in` returns `true`
   for something `hasOwnProperty` returns `false` for (hint: a property
   inherited from a built-in, like `toString`).
4. **`Object.keys/values/entries`** — given a `scores` object mapping names to
   numbers, log its keys, values, and entries separately.
5. **Stretch: nested objects** — given a nested object (e.g. `{ address: {
   city, zip } }`), read and then update a deeply nested value.

## Common Gotchas

- **Bracket notation is required for dynamic keys.** `person[key]` where
  `key` is a variable is very different from `person['key']` (which looks up
  the literal property named `"key"`).
- **`in` checks the prototype chain too** — nearly every object "has" things
  like `toString` via inheritance, which `in` will report as `true` even
  though the object itself never defined them. `hasOwnProperty` avoids this
  surprise.
- **Comparing objects with `===` compares references, not contents.**
  `{ a: 1 } === { a: 1 }` is `false` — they're two different objects in
  memory that happen to look alike.

## Solutions

See `solutions/` after attempting the exercises yourself.
