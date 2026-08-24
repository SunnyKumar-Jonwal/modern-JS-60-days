# The bug in `buggy.js`

`sumPrices([{ price: 10 }, { price: 5 }, { price: 20 }])` returns `NaN`
instead of `35`.

## Why

```js
let total; // no initial value — total is undefined
for (const item of items) {
  total += item.price; // undefined + 10 = NaN, and once it's NaN, it stays NaN
}
```
`total` is declared but never given a starting value, so it's `undefined`.
`undefined + 10` is `NaN` — and any further arithmetic on `NaN` is also
`NaN`, so every following iteration just keeps compounding it. The final
`return total;` faithfully returns exactly what it was told to: `NaN`.

## How node --inspect would have found this fast

1. Run `node --inspect-brk day-48/examples/buggy.js`, attach DevTools.
2. Step over the `for` loop one iteration at a time.
3. Watch `total` in the Scope panel: `undefined` before the loop, `NaN`
   after the very first `total += item.price` — the exact moment the bug
   happens, instead of guessing from the final wrong number.

## The fix

```js
function sumPrices(items) {
  let total = 0; // a real starting value
  for (const item of items) {
    total += item.price;
  }
  return total;
}
```
