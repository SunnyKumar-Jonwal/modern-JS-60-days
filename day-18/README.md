# Day 18: Destructuring & Template Literals

**Module:** 2 — Arrays, Objects, Closures, ES6+
**Environment:** Node

## Explanation

### Template literals

Backtick strings that support interpolation and multi-line text, replacing a
lot of the manual `+` string concatenation from earlier days:

```js
const name = 'Ada';
const age = 30;
console.log(`${name} is ${age} years old.`); // interpolation
console.log(`Expression math: ${2 + 2}`);     // any expression works inside ${}

const multiline = `line one
line two`; // real newlines, no \n needed
```

### Object destructuring

Pull properties out of an object into standalone variables in one step:
```js
const person = { name: 'Ada', age: 30, city: 'Remote' };
const { name, age } = person; // name = 'Ada', age = 30

const { name: fullName } = person; // rename while destructuring
const { country = 'Unknown' } = person; // default if the property is missing
```

Extremely common as function parameters — "give me an object, I only care
about these fields":
```js
function greet({ name, age }) {
  return `${name} is ${age}`;
}
greet(person);
```

### Array destructuring

Same idea, positional instead of by-name:
```js
const [first, second] = ['a', 'b', 'c']; // first = 'a', second = 'b'
const [, , third] = ['a', 'b', 'c'];      // skip with empty slots — third = 'c'
```

A very common use: swapping two variables without a temp variable:
```js
let x = 1;
let y = 2;
[x, y] = [y, x]; // x = 2, y = 1
```

### Nested destructuring

Both forms can nest to match the shape of nested data:
```js
const { address: { city } } = { address: { city: 'Berlin', zip: '10115' } };
```

## Worked Example

See [`examples/destructuring-templates.js`](examples/destructuring-templates.js).
Run it with:

```bash
node day-18/examples/destructuring-templates.js
```

## Exercises

Work in [`exercises/exercises.js`](exercises/exercises.js).

1. **Template literal** — given `name` and `score` variables, build a
   sentence using a template literal instead of `+` concatenation.
2. **Object destructuring with rename and default** — given a `settings`
   object with `theme` (rename it to `colorTheme`) and no `fontSize`
   property (default it to `14`), destructure both in one statement.
3. **Array destructuring** — given a `[lat, lng]` coordinate pair, destructure
   into named variables; then destructure the first and third of a 3-item
   array, skipping the second.
4. **Function parameter destructuring** — write a function that takes one
   object argument and destructures `{ title, author }` directly in the
   parameter list.
5. **Stretch: swap without a temp variable** — swap the values of two
   variables using array destructuring in one line.

## Common Gotchas

- **Destructuring a property that doesn't exist gives `undefined`, not an
  error** — unless you supply a default value (`const { x = 5 } = obj;`).
- **Renaming syntax order** is `{ originalName: newName }` — easy to get
  backwards at first.
- **Destructuring `null` or `undefined` throws.** `const { x } = null;`
  crashes immediately — this shows up often when destructuring a function
  parameter that might not have been passed (guard with a default: `function
  f({ x } = {}) {}`).

## Solutions

See `solutions/` after attempting the exercises yourself.
