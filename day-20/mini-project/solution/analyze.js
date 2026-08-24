// Day 20 Mini-Project — Solution
// Run with: node day-20/mini-project/solution/analyze.js
const sales = require('../data/sales.js');

function revenueOf(sale) {
  return sale.price * sale.quantity;
}

function calculateTotalRevenue(salesList) {
  return salesList.reduce((total, sale) => total + revenueOf(sale), 0);
}

function revenueByCategory(salesList) {
  return salesList.reduce((byCategory, sale) => {
    const revenue = revenueOf(sale);
    byCategory[sale.category] = (byCategory[sale.category] || 0) + revenue;
    return byCategory;
  }, {});
}

function topNProducts(salesList, n) {
  const byProduct = salesList.reduce((totals, sale) => {
    totals[sale.product] = (totals[sale.product] || 0) + revenueOf(sale);
    return totals;
  }, {});

  return Object.entries(byProduct)
    .map(([product, revenue]) => ({ product, revenue }))
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, n);
}

function averageOrderValue(salesList) {
  return calculateTotalRevenue(salesList) / salesList.length;
}

function filterByRegion(salesList, region) {
  return salesList.filter((sale) => sale.region === region);
}

function round2(n) {
  return Math.round(n * 100) / 100;
}

// Stretch goal: revenue grouped by month, in chronological order.
function monthlyRevenueTrend(salesList) {
  const byMonth = salesList.reduce((totals, sale) => {
    const month = sale.date.slice(0, 7); // 'YYYY-MM'
    totals[month] = (totals[month] || 0) + revenueOf(sale);
    return totals;
  }, {});

  return Object.entries(byMonth)
    .sort(([monthA], [monthB]) => monthA.localeCompare(monthB))
    .map(([month, revenue]) => ({ month, revenue: round2(revenue) }));
}

const totalRevenue = calculateTotalRevenue(sales);
console.log('Total revenue:', round2(totalRevenue));

const categoryTotals = revenueByCategory(sales);
console.log('Revenue by category:', {
  Hardware: round2(categoryTotals.Hardware),
  Electronics: round2(categoryTotals.Electronics),
});

console.log('Top 2 products by revenue:', topNProducts(sales, 2).map((p) => ({
  product: p.product,
  revenue: round2(p.revenue),
})));

console.log('Average order value:', round2(averageOrderValue(sales)));

console.log('East region sales count:', filterByRegion(sales, 'East').length);

console.log('Monthly revenue trend:', monthlyRevenueTrend(sales));

module.exports = {
  calculateTotalRevenue,
  revenueByCategory,
  topNProducts,
  averageOrderValue,
  filterByRegion,
  monthlyRevenueTrend,
};
