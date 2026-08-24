// Day 46 Exercises
// Implement Inventory so the tests in inventory.test.js pass.
// Run: npx jest day-46/exercises/inventory.test.js

class Inventory {
  constructor() {
    // TODO: internal storage for { name: quantity }
  }

  addItem(name, amount) {
    // TODO: increase quantity for `name` by `amount`
  }

  removeItem(name, amount) {
    // TODO: decrease quantity for `name` by `amount`
    // 3. If a low-stock threshold was registered for this item (see
    // onLowStock below) and the new quantity is below it, call the
    // registered callback with `name`.
  }

  getQuantity(name) {
    // TODO: return the current quantity for `name` (0 if never added)
  }

  onLowStock(name, threshold, callback) {
    // TODO: register `callback` to be called by removeItem() when `name`'s
    // quantity drops below `threshold`
  }

  restockAsync(name, amount) {
    // TODO: return a Promise that resolves after calling addItem(name, amount)
    // (simulate an async supplier call with setTimeout)
  }
}

module.exports = { Inventory };
