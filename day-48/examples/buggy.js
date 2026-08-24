// A deliberately buggy script — debug with:
//   node --inspect-brk day-48/examples/buggy.js
// then attach via chrome://inspect or your editor's Node debugger.

function sumPrices(items) {
  let total; // <-- looks like a normal declaration...
  // eslint-disable-next-line no-debugger -- intentional teaching aid for this lesson
  debugger; // step over the loop below and watch `total` in the Scope panel
  for (const item of items) {
    total += item.price;
  }
  return total;
}

const cart = [{ price: 10 }, { price: 5 }, { price: 20 }];
console.log('sumPrices(cart):', sumPrices(cart));
