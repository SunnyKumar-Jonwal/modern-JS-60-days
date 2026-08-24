# The bug in `buggy.js`

`findMax([-5, -2, -8, -1])` returns `0` — but `0` isn't even in the array!
The real max is `-1`.

## Why

```js
let max = 0; // assumes the max will always be >= 0
```
Starting `max` at `0` works fine as long as at least one number in the array
is positive — the loop's `n > max` check will eventually replace it. But if
**every** number is negative, `n > max` (`n > 0`) is never true, so `max`
never gets updated, and the wrong "0" comes out the other end looking
completely plausible.

## How DevTools would have found this fast

1. Set a breakpoint on the `for` loop line (or use the provided
   `debugger;`).
2. Step through one iteration at a time for the `allNegative` call.
3. Watch `max` in the Scope panel — it stays `0` through every iteration,
   which is the "aha" moment: the comparison never fires because `max`
   started too high for this input.

## The fix

```js
function findMax(numbers) {
  let max = numbers[0]; // start from an actual value IN the array
  for (const n of numbers) {
    if (n > max) {
      max = n;
    }
  }
  return max;
}
```
Starting from `numbers[0]` (an element that's actually in the data) instead
of an assumed constant fixes it for any input, positive or negative.
