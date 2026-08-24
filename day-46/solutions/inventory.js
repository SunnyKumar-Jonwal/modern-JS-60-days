class Inventory {
  constructor() {
    this.stock = {};
    this.lowStockWatchers = {};
  }

  addItem(name, amount) {
    this.stock[name] = (this.stock[name] || 0) + amount;
  }

  removeItem(name, amount) {
    this.stock[name] = (this.stock[name] || 0) - amount;
    const watcher = this.lowStockWatchers[name];
    if (watcher && this.stock[name] < watcher.threshold) {
      watcher.callback(name);
    }
  }

  getQuantity(name) {
    return this.stock[name] || 0;
  }

  onLowStock(name, threshold, callback) {
    this.lowStockWatchers[name] = { threshold, callback };
  }

  restockAsync(name, amount) {
    return new Promise((resolve) => {
      setTimeout(() => {
        this.addItem(name, amount);
        resolve();
      }, 10);
    });
  }
}

module.exports = { Inventory };
