# Plan: Stock

- Spec: specs/02-stock/spec.md

> A plan says HOW. Do not add new rules here. If a rule is missing, add it to the spec first.

## 1. Approach
Keep the stock inside the desk's own data (same closure as Feature 1). Put the package table and the low level in named constants at the top of `lib/ration-desk.ts`, so there are no magic numbers. `addStock` checks the item and quantity first and only then changes the stock. `getLowStockItems` loops over `ITEMS` in order. The package rule (R13) is a small exported helper `packageFor(members)`, tested directly here and used later by `distribute` in Feature 3. Stock only goes down when ration is given, so the "never below 0 when giving ration" tests are in Feature 3. Tests first, then code.

## 2. Files
| File | New or changed | What it does |
|---|---|---|
| lib/ration-desk.ts | changed | LOW_STOCK_LEVEL, PACKAGES, packageFor(), addStock, getStock, getLowStockItems |
| tests/02-stock.test.ts | new | tests for R11 to R15 |
| app/stock/page.tsx | new | stock form, table, low warning, package table |

## 3. Data
The `stock` field of the saved data (see Feature 1 plan):
```
stock: { flour: 50, rice: 5, sugar: 0, oil: 0, daal: 100 }
```
Constants: `LOW_STOCK_LEVEL = 20`. `PACKAGES = { small: {flour:10, rice:5, sugar:2, oil:2, daal:2}, large: {flour:20, rice:10, sugar:4, oil:4, daal:4} }`.

## 4. Functions
| Function | Input | Output | Rules |
|---|---|---|---|
| addStock(item, quantity) | item name, number | { ok: true } or { ok: false, error } | R11, R12 |
| getStock() | nothing | a copy of the stock of all 5 items | R11 |
| getLowStockItems() | nothing | items with stock below 20, in the order of ITEMS | R14 |
| packageFor(members) | number of members | the Small package for 1 to 4, the Large package for 5 or more | R13 |

`packageFor` is a small helper in `lib/ration-desk.ts` (a new export; no contract name is changed). R15 is kept here by `addStock` (a refused add changes nothing) and, for giving ration, by `distribute` in Feature 3, which checks every item before it takes anything.

## 5. Screens
- `/stock`: a form with an item list (5 items) and a quantity, and an Add stock button.
- A table with the 5 items, the amount and the unit (kg or litres).
- A warning box that names every low item. It is hidden when nothing is low.
- The two packages (Small and Large) shown as a small table.
- Errors in simple words (for example "Quantity must be a whole number above 0.").
- Data is saved to localStorage after each action (same hook as Feature 1).

## 6. Test plan
| Test name | Checks criterion | Test file |
|---|---|---|
| R11-a, R11-b (2 tests) | R11-a, R11-b | tests/02-stock.test.ts |
| R12-a to R12-g (7 tests) | R12-a to R12-g | tests/02-stock.test.ts |
| R13-a to R13-d (4 tests) | R13-a to R13-d | tests/02-stock.test.ts |
| R14-a to R14-f (6 tests) | R14-a to R14-f | tests/02-stock.test.ts |
| R15-a: a refused add never makes stock negative | R15-a | tests/02-stock.test.ts |

## 7. Risks
- The low level is a client answer. If it changes, only the constant and R14 tests change. Keep the number in one place.
- R15 for giving ration needs `distribute`, so its tests are in Feature 3 (R15-b, R15-c). This keeps every feature branch fully green.
- Items must match exactly. "Rice" with a capital is refused.
