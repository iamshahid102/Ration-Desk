# Plan: Distribution day

- Spec: specs/03-distribution/spec.md

> A plan says HOW. Do not add new rules here. If a rule is missing, add it to the spec first.

## 1. Approach
`distribute(cnic, date)` runs the checks in a fixed order (date, registered, eligible, once a month, stock) and returns a refusal at the first failure, before any change. Only when every check passes does it change the data in one step: take the package from the stock, add the ration to the list, and move the slip counter. Because nothing is changed before the last check, a refusal changes nothing. "Once a month" compares the first 7 characters of the date (`YYYY-MM`). The package comes from `packageFor(members)` (Feature 2). Tests first, then code.

## 2. Files
| File | New or changed | What it does |
|---|---|---|
| lib/ration-desk.ts | changed | distribute(), date check, slip number |
| tests/03-distribution.test.ts | new | tests for R15, R16 to R21, O1, D3 |
| app/distribution/page.tsx | new | CNIC box, date, Give ration button, slip or refusal |

## 3. Data
The `rations` and `lastSlip` fields of the saved data:
```
rations: [ { slip: "SLIP-0001", cnic: "42101-1111111-1", date: "2026-12-14",
             month: "2026-12", area: "Orangi",
             package: { flour: 10, rice: 5, sugar: 2, oil: 2, daal: 2 } } ],
lastSlip: 1
```
`month` and `area` are saved with each ration so the report (Feature 4) is simple.

## 4. Functions
| Function | Input | Output | Rules |
|---|---|---|---|
| distribute(cnic, date) | CNIC text, date "YYYY-MM-DD" | { ok: true, slip, package } or { ok: false, error } | R15 to R21, O1, D3 |
| isValidDate(date) (private) | date text | true if real date like 2026-12-14 | D3 |
| nextSlip() (private) | nothing | "SLIP-" + counter with 4 digits | R21 |

Check order: date (D3), registered (R17), eligible (R16), once a month (R18), stock (R19, R15). Messages: "This date is not valid. Use YYYY-MM-DD.", "This family is not registered.", "This family needs a supervisor to check it. No ration yet." (review), "This family is not eligible for ration.", "This family already received ration this month.", "Not enough stock for this package."

## 5. Screens
- `/distribution`: a CNIC box, a date (today by default) and a Give ration button.
- On success: a slip with slip number, family name, masked CNIC, area, date, package size (Small or Large) and the 5 amounts.
- On refusal: the reason in simple words.
- The current stock and the low-stock warning are shown on the page and update after each ration.
- Data is saved to localStorage after each action.

## 6. Test plan
| Test name | Checks criterion | Test file |
|---|---|---|
| R16-a to R16-d (4 tests) | R16-a to R16-d | tests/03-distribution.test.ts |
| R17-a, R17-b (2 tests) | R17-a, R17-b | tests/03-distribution.test.ts |
| R18-a to R18-e (5 tests) | R18-a to R18-e | tests/03-distribution.test.ts |
| R19-a to R19-d (4 tests) | R19-a to R19-d | tests/03-distribution.test.ts |
| R20-a, R20-b (2 tests) | R20-a, R20-b | tests/03-distribution.test.ts |
| R21-a to R21-d (4 tests) | R21-a to R21-d | tests/03-distribution.test.ts |
| R15-b, R15-c (2 tests) | R15-b, R15-c | tests/03-distribution.test.ts |
| O1-a to O1-c (3 tests) | O1-a to O1-c | tests/03-distribution.test.ts |
| D3-a, D3-b (2 tests) | D3-a, D3-b | tests/03-distribution.test.ts |

## 7. Risks
- Changing the stock item by item while checking would leave a half-done ration if one item is short. Check all 5 items first, then change.
- Month check by date text: use only valid dates (D3) so "2026-12" is always safe to compare.
- A refused try must not move the slip counter. Test R21-c and R18-e.
- Stale data after refresh: load saved data before giving ration.
