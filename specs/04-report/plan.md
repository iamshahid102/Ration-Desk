# Plan: Monthly report

- Spec: specs/04-report/spec.md

> A plan says HOW. Do not add new rules here. If a rule is missing, add it to the spec first.

## 1. Approach
`getMonthlyReport(month)` only reads the saved data; it never changes it. It filters `rations` by their `month` field (saved in Feature 3), counts them in total and by area, adds up their packages for the stock used, and lists eligible families that have no ration in that month. All 5 areas and all 5 items are always present (start from zeros, then add). The CSV is made by a small pure function `reportToCsv(month, report)` in `lib/ration-desk.ts` (a new export, no contract name is changed) so it can be tested without a browser. The page only calls these functions and starts a download. Tests first, then code.

## 2. Files
| File | New or changed | What it does |
|---|---|---|
| lib/ration-desk.ts | changed | getMonthlyReport(), reportToCsv() |
| tests/04-report.test.ts | new | tests for R22 to R26 |
| app/report/page.tsx | new | month picker, numbers, tables, not-served list, Download CSV button |

## 3. Data
Nothing new is saved. The report reads `families` and `rations` (see Feature 1 and 3 plans) and returns:
```
{ familiesServed: 2,
  byArea: { "Naya Nazimabad": 0, Orangi: 2, Korangi: 0, Lyari: 0, Malir: 0 },
  stockUsed: { flour: 30, rice: 15, sugar: 6, oil: 6, daal: 6 },
  notServed: [ "42101-3333333-3", "42101-5555555-5" ] }
```
CSV example for this report:
```
Month,2026-12
Families served,2

Area,Families served
Naya Nazimabad,0
Orangi,2
Korangi,0
Lyari,0
Malir,0

Item,Stock used
flour,30
rice,15
sugar,6
oil,6
daal,6

Eligible families not served
42101-*******-3
42101-*******-5
```

## 4. Functions
| Function | Input | Output | Rules |
|---|---|---|---|
| getMonthlyReport(month) | month like "2026-12" | { familiesServed, byArea, stockUsed, notServed } | R22 to R25 |
| reportToCsv(month, report) | month and a report | CSV text with lines joined by "\n" | R26, R9 |

## 5. Screens
- `/report`: a month picker (this month by default).
- Families served (a number), a table by area (all 5 areas), a table of stock used (all 5 items with units).
- A list of eligible families not served this month: name and masked CNIC (the page looks the name up with `getFamily`).
- A Download CSV button. The file name is like `ration-report-2026-12.csv`. Check by hand that it opens in Excel with the same numbers.

## 6. Test plan
| Test name | Checks criterion | Test file |
|---|---|---|
| R22-a to R22-c (3 tests) | R22-a to R22-c | tests/04-report.test.ts |
| R23-a to R23-c (3 tests) | R23-a to R23-c | tests/04-report.test.ts |
| R24-a to R24-c (3 tests) | R24-a to R24-c | tests/04-report.test.ts |
| R25-a to R25-d (4 tests) | R25-a to R25-d | tests/04-report.test.ts |
| R26-a to R26-e (5 tests) | R26-a to R26-e | tests/04-report.test.ts |

## 7. Risks
- Counting a family twice, or counting last month's rations. Test R22-c.
- Forgetting areas or items with 0. Test R23-b and R24-b.
- A full CNIC leaking into the CSV. Test R26-d.
- CSV opens wrongly in Excel if a line has extra commas. There are no commas inside values (names are not in the file).
