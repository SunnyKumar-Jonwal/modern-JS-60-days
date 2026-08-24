# Day 37: Working with JSON

**Module:** 4 — Asynchronous JavaScript
**Environment:** Node

## Explanation

**JSON** (JavaScript Object Notation) is a text-based data format — the
universal language APIs use to send data (Day 28's `fetch`, and Days 38/40
build on this heavily). It *looks* like a JS object/array literal, but it's
a plain **string** with its own stricter rules.

### JSON vs. a JS object literal

```json
{
  "name": "Ada",
  "age": 30,
  "active": true,
  "tags": ["engineer", "mathematician"],
  "address": null
}
```
Differences from JS object syntax that trip people up:
- **Keys must be double-quoted strings** — `name:` isn't valid, only `"name":`.
- **No trailing commas.**
- **No comments** allowed in JSON at all.
- **No functions, no `undefined`, no `Symbol`** — only strings, numbers,
  booleans, `null`, objects, and arrays are valid JSON values.
- **Strings must use double quotes**, not single quotes.

### Converting between JS values and JSON strings

You've already used both of these (Day 27):
```js
const obj = { name: 'Ada', age: 30 };

const jsonString = JSON.stringify(obj);
// '{"name":"Ada","age":30}' — a STRING, not an object anymore

const parsedBack = JSON.parse(jsonString);
// { name: 'Ada', age: 30 } — a real object again
```

### JSON.stringify options

```js
JSON.stringify(obj, null, 2); // pretty-print with 2-space indentation
```
The second argument (a "replacer" function or array) can filter/transform
values; the third is indentation for readability. `null` for the replacer
means "no filtering, include everything."

### What doesn't survive a round-trip

- `undefined` values, functions, and `Symbol`s are **dropped entirely** when
  stringifying an object's properties (or converted to `null` inside an
  array).
- `Date` objects become ISO date **strings** — parsing back gives you a
  string, not a `Date`, unless you convert it again yourself.
- `NaN` and `Infinity` become `null`.

### Handling malformed JSON

`JSON.parse` throws a `SyntaxError` on invalid JSON — always wrap it if the
source isn't guaranteed valid (like a `fetch` response or user input):
```js
try {
  const data = JSON.parse(rawString);
} catch (error) {
  console.error('Invalid JSON:', error.message);
}
```

## Worked Example

See [`examples/json-demo.js`](examples/json-demo.js). Run it with:

```bash
node day-37/examples/json-demo.js
```

## Exercises

Work in [`exercises/exercises.js`](exercises/exercises.js).

1. **Round-trip an object** — stringify a small object, then parse it back;
   confirm the parsed result deep-equals the original using
   `JSON.stringify(a) === JSON.stringify(b)` as a quick comparison trick.
2. **Pretty print** — stringify the same object with 2-space indentation and
   log it so the formatting is visible.
3. **What gets dropped** — stringify an object containing a function, an
   `undefined` value, and a regular value; log the result and note in a
   comment which properties survived.
4. **Handle malformed JSON** — attempt to `JSON.parse` a deliberately broken
   JSON string inside a `try/catch`, and log a friendly error message.
5. **Stretch: nested structure round-trip** — stringify and re-parse an
   object containing a nested array of objects; confirm a deeply nested
   field survived correctly.

## Common Gotchas

- **`JSON.parse` on already-broken input throws — always wrap external
  JSON in `try/catch`.** This applies directly to `fetch` responses (Day 28,
  38) and anything read from `localStorage` (Day 27) or a file.
- **Functions and `undefined` silently vanish** during `JSON.stringify` —
  don't rely on JSON to preserve a full JS object; it's for **data**, not
  behavior.
- **JSON strings require double quotes for both keys and string values** —
  a JS object literal using single quotes or unquoted keys is not valid
  JSON, even though it looks similar.

## Solutions

See `solutions/` after attempting the exercises yourself.
