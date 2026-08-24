# Day 46: Writing More Jest Tests

**Module:** 5 — OOP, Testing, Tooling
**Environment:** Node

## Explanation

Day 45 covered the basics. Real test suites also need to handle **grouping**,
**setup/teardown**, **edge cases**, and **mocking** — faking a dependency so
tests don't rely on things like real network calls or timers.

### describe — grouping related tests

```js
describe('add', () => {
  test('sums two positive numbers', () => {
    expect(add(2, 3)).toBe(5);
  });
  test('handles negative numbers', () => {
    expect(add(-2, -3)).toBe(-5);
  });
});
```
Purely organizational — groups related tests in the output, and lets you
scope setup/teardown to just that group.

### beforeEach / afterEach — shared setup

```js
let cart;
beforeEach(() => {
  cart = createCart(); // fresh state before EVERY test in this describe block
});

test('starts empty', () => {
  expect(cart.items).toEqual([]);
});
test('adding an item increases the count', () => {
  cart.add('apple');
  expect(cart.items).toHaveLength(1);
});
```
Without `beforeEach`, tests can accidentally depend on execution order or
leak state between each other — a common source of "this test passes alone
but fails in the full suite" bugs.

### Mocking with jest.fn()

A **mock function** stands in for a real one, recording how it was called —
essential for testing code that takes a callback, without needing the real
dependency:
```js
function processItems(items, callback) {
  items.forEach((item) => callback(item));
}

test('calls the callback once per item', () => {
  const mockCallback = jest.fn();
  processItems(['a', 'b', 'c'], mockCallback);
  expect(mockCallback).toHaveBeenCalledTimes(3);
  expect(mockCallback).toHaveBeenCalledWith('b');
});
```
`jest.fn()` can also be given a fake return value or implementation —
useful for testing code that depends on an external function (an API call,
a database read) without actually calling it:
```js
const mockFetch = jest.fn(() => Promise.resolve({ data: 'fake' }));
```

### Testing async code

```js
test('resolves with the expected value', async () => {
  const result = await fetchSomething();
  expect(result).toBe('expected value');
});
```
Mark the test function `async` and `await` the thing under test — Jest waits
for the returned Promise before deciding pass/fail, same `async`/`await`
rules from Day 34.

## Worked Example

See [`examples/cart.js`](examples/cart.js) and
[`examples/cart.test.js`](examples/cart.test.js). Run with:

```bash
npx jest day-46/examples/cart.test.js
```

## Exercises

Work in [`exercises/inventory.js`](exercises/inventory.js) (implement) and
[`exercises/inventory.test.js`](exercises/inventory.test.js) (provided
tests — make them pass, then add your own for exercise 5).

1. **describe + beforeEach** — the provided tests already group related
   cases and reset an `Inventory` instance before each one; read them before
   writing any code.
2. **Implement `addItem`/`removeItem`/`getQuantity`** — enough to make the
   basic tests pass.
3. **Mock a callback** — implement `Inventory#onLowStock(threshold,
   callback)` semantics so that removing an item below `threshold` calls the
   provided callback; the test uses `jest.fn()` to verify it was called with
   the right item name.
4. **Async test** — implement `restockAsync(name, amount)` (returns a
   Promise that resolves after adding stock, simulating a supplier API);
   the provided test `await`s it.
5. **Stretch: write your own edge-case test** — add a test for removing more
   items than are in stock (decide what should happen, implement it, then
   test it).

## Common Gotchas

- **Forgetting `beforeEach` and relying on test order** — tests should pass
  regardless of the order Jest happens to run them in. Shared mutable state
  between tests (without resetting it) is the most common way this breaks.
- **Mocking too much** — a test that mocks away everything isn't really
  testing your code anymore, just the mocks. Mock external dependencies
  (network, timers, randomness); keep your actual logic under real test.
- **Forgetting `async`/`await` in an async test** — a test function that
  doesn't `await` a Promise-returning call will finish (and pass!) *before*
  the assertion inside actually runs, silently testing nothing.

## Solutions

See `solutions/` after attempting the exercises yourself.
