# Mini-Project: Sales Data Analysis Tool

**Environment:** Node

## Overview

You're given [`data/sales.js`](data/sales.js) — 10 sales transaction records,
each shaped like:

```js
{ id: 1, product: 'Widget', category: 'Hardware', price: 9.99, quantity: 3, region: 'West', date: '2026-01-05' }
```

Your job: implement a handful of analysis functions in
[`starter/analyze.js`](starter/analyze.js) using `map`/`filter`/`reduce`,
destructuring, and spread from this module — no loops required (though
nothing's stopping you if you want to).

## Requirements

Implement each function:

1. **`calculateTotalRevenue(salesList)`** — returns the total revenue
   (`price × quantity`, summed) across every sale.
2. **`revenueByCategory(salesList)`** — returns an object mapping each
   `category` to its total revenue.
3. **`topNProducts(salesList, n)`** — returns an array of `{ product,
   revenue }`, revenue totaled per product name, sorted highest first,
   limited to the top `n`.
4. **`averageOrderValue(salesList)`** — returns total revenue divided by the
   number of transactions.
5. **`filterByRegion(salesList, region)`** — returns only the transactions
   matching the given `region`.

### Expected output

Running the finished script against the provided dataset should print:

```
Total revenue: 344.85
Revenue by category: { Hardware: 177.89, Electronics: 166.96 }
Top 2 products by revenue: [ { product: 'Widget', revenue: 109.89 }, { product: 'Gizmo', revenue: 87 } ]
Average order value: 34.49
East region sales count: 4
```

(Revenue figures are rounded to 2 decimal places for display — floating
point math on prices like `9.99` produces long decimals otherwise; see
`round2` in the solution if you want the same trick.)

## Stretch Goal

Implement **`monthlyRevenueTrend(salesList)`** — group revenue by month
(the `YYYY-MM` prefix of `date`), and return it as an array of
`{ month, revenue }` sorted chronologically:

```
[
  { month: '2026-01', revenue: 99.91 },
  { month: '2026-02', revenue: 151.45 },
  { month: '2026-03', revenue: 93.49 }
]
```

## Running it

```bash
node day-20/mini-project/starter/analyze.js
node day-20/mini-project/solution/analyze.js   # reference implementation
```
