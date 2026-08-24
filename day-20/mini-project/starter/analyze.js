// Day 20 Mini-Project — Starter
// Run with: node day-20/mini-project/starter/analyze.js
const sales = require('../data/sales.js');

function round2(n) {
  return Math.round(n * 100) / 100;
}

function calculateTotalRevenue(salesList) {
  // TODO: sum price * quantity across every sale
}

function revenueByCategory(salesList) {
  // TODO: return { category: totalRevenue } using reduce
}

function topNProducts(salesList, n) {
  // TODO: total revenue per product name, sort descending, return top n
  // as [{ product, revenue }, ...]
}

function averageOrderValue(salesList) {
  // TODO: total revenue / number of transactions
}

function filterByRegion(salesList, region) {
  // TODO: return only sales matching `region`
}

// Stretch goal
function monthlyRevenueTrend(salesList) {
  // TODO: group revenue by the 'YYYY-MM' prefix of `date`, return
  // [{ month, revenue }, ...] sorted chronologically
}

console.log('Total revenue:', calculateTotalRevenue(sales));
console.log('Revenue by category:', revenueByCategory(sales));
console.log('Top 2 products by revenue:', topNProducts(sales, 2));
console.log('Average order value:', averageOrderValue(sales));
console.log('East region sales count:', filterByRegion(sales, 'East') && filterByRegion(sales, 'East').length);
console.log('Monthly revenue trend:', monthlyRevenueTrend(sales));

module.exports = {
  calculateTotalRevenue,
  revenueByCategory,
  topNProducts,
  averageOrderValue,
  filterByRegion,
  monthlyRevenueTrend,
};
