const { add, subtract, divide } = require('./math');

test('add sums two numbers', () => {
  expect(add(2, 3)).toBe(5);
});

test('add works with negative numbers', () => {
  expect(add(-2, 5)).toBe(3);
});

test('subtract finds the difference', () => {
  expect(subtract(10, 4)).toBe(6);
});

test('divide returns the quotient', () => {
  expect(divide(10, 2)).toBe(5);
});

test('divide throws on division by zero', () => {
  expect(() => divide(10, 0)).toThrow('cannot divide by zero');
});

test('an object result needs toEqual, not toBe', () => {
  const point = { x: 1, y: 2 };
  expect(point).toEqual({ x: 1, y: 2 }); // same content, different reference
});
