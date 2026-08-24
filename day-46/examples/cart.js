function createCart() {
  const items = [];
  return {
    items,
    add(item) {
      items.push(item);
    },
    remove(item) {
      const index = items.indexOf(item);
      if (index !== -1) {
        items.splice(index, 1);
      }
    },
  };
}

module.exports = { createCart };
