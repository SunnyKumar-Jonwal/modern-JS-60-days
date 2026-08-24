const { createCart } = require('./cart');

describe('cart', () => {
  let cart;

  beforeEach(() => {
    cart = createCart(); // fresh cart before every test in this block
  });

  test('starts empty', () => {
    expect(cart.items).toEqual([]);
  });

  test('adding an item increases the count', () => {
    cart.add('apple');
    expect(cart.items).toHaveLength(1);
  });

  test('removing an item decreases the count', () => {
    cart.add('apple');
    cart.add('banana');
    cart.remove('apple');
    expect(cart.items).toEqual(['banana']);
  });
});

describe('mocking a callback', () => {
  function processItems(items, callback) {
    items.forEach((item) => callback(item));
  }

  test('calls the callback once per item, with the right values', () => {
    const mockCallback = jest.fn();
    processItems(['a', 'b', 'c'], mockCallback);
    expect(mockCallback).toHaveBeenCalledTimes(3);
    expect(mockCallback).toHaveBeenCalledWith('b');
  });
});

describe('async test', () => {
  function fetchSomething() {
    return new Promise((resolve) => setTimeout(() => resolve('expected value'), 10));
  }

  test('resolves with the expected value', async () => {
    const result = await fetchSomething();
    expect(result).toBe('expected value');
  });
});
