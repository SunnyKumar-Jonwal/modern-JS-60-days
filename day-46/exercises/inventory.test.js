const { Inventory } = require('./inventory');

describe('Inventory', () => {
  let inventory;

  beforeEach(() => {
    inventory = new Inventory();
  });

  test('starts at zero quantity for an unknown item', () => {
    expect(inventory.getQuantity('widget')).toBe(0);
  });

  test('addItem increases quantity', () => {
    inventory.addItem('widget', 5);
    expect(inventory.getQuantity('widget')).toBe(5);
  });

  test('addItem accumulates across multiple calls', () => {
    inventory.addItem('widget', 5);
    inventory.addItem('widget', 3);
    expect(inventory.getQuantity('widget')).toBe(8);
  });

  test('removeItem decreases quantity', () => {
    inventory.addItem('widget', 5);
    inventory.removeItem('widget', 2);
    expect(inventory.getQuantity('widget')).toBe(3);
  });

  test('onLowStock callback fires when quantity drops below threshold', () => {
    const mockCallback = jest.fn();
    inventory.addItem('widget', 5);
    inventory.onLowStock('widget', 3, mockCallback);
    inventory.removeItem('widget', 3); // drops to 2, below threshold of 3
    expect(mockCallback).toHaveBeenCalledWith('widget');
  });

  test('onLowStock callback does NOT fire while above threshold', () => {
    const mockCallback = jest.fn();
    inventory.addItem('widget', 10);
    inventory.onLowStock('widget', 3, mockCallback);
    inventory.removeItem('widget', 2); // drops to 8, still above threshold
    expect(mockCallback).not.toHaveBeenCalled();
  });

  test('restockAsync resolves and updates quantity', async () => {
    inventory.addItem('widget', 5);
    await inventory.restockAsync('widget', 10);
    expect(inventory.getQuantity('widget')).toBe(15);
  });
});

// 5. Stretch: add your own test here for removing more than is in stock.
