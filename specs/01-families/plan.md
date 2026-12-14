# Plan: Families

- Spec: specs/01-families/spec.md

> A plan says HOW. Do not add new rules here. If a rule is missing, add it to the spec first.

## 1. Approach
Put all checks in `lib/ration-desk.ts` as plain functions. `createRationDesk(saved?)` keeps the data inside the desk (a closure), so no global variables. `registerFamily` checks the fields in a fixed order (name, CNIC, phone, area, members, income, duplicate) and only saves when all pass. The page makes one desk, saves `getData()` to localStorage after every action, and loads it again on start. Write tests for every criterion first, then build the checks one by one.

## 2. Files
| File | New or changed | What it does |
|---|---|---|
| lib/ration-desk.ts | changed | maskCnic, createRationDesk (data, registerFamily, getFamily, getData) |
| tests/01-families.test.ts | new | tests for R1 to R10, D1, D2 |
| app/use-desk.ts | new | client hook: makes the desk, loads and saves localStorage |
| app/menu.tsx | new | small menu with links to all pages |
| app/families/page.tsx | new | register form and list of families |
| app/page.tsx | changed | home page with the menu |
| app/layout.tsx | changed (only if needed) | shows the menu on every page |

## 3. Data
Saved data (`DeskData`) is one plain object. Feature 1 only fills `families`; the other fields are added by later features.
```
{ families: [ { name: "Rashid Ali", cnic: "42101-1111111-1", phone: "03001234567",
                area: "Orangi", members: 4, income: 20000, status: "eligible" } ],
  stock: { flour: 0, rice: 0, sugar: 0, oil: 0, daal: 0 },
  rations: [],
  lastSlip: 0 }
```
Families stay in the order they were registered.

## 4. Functions
| Function | Input | Output | Rules |
|---|---|---|---|
| maskCnic(cnic) | CNIC text | CNIC with the middle 7 digits replaced by 7 stars | R9 |
| createRationDesk(saved?) | saved data or nothing | a desk with its own data | D1, D2 |
| registerFamily(input) | FamilyInput | { ok: true, status } or { ok: false, error } | R1 to R8, R10 |
| getFamily(cnic) | CNIC text | the family or undefined | R7, R10 |
| getData() | nothing | a copy of all data, ready to save | D1 |

Check order inside registerFamily: name (R1), CNIC (R2), phone (R3), area (R4), members (R5), income (R6), duplicate (R7). Status (R8) is worked out with whole numbers only: eligible if income <= 8000 x members, review if income <= 12000 x members, else not_eligible (no division, so no rounding problems).

## 5. Screens
- Menu on every page: Home, Families, Stock, Distribution, Report.
- `/families`: a form (name, CNIC, phone, area list, members, monthly income, Register button). After Register, the status or the error message shows in simple words. Below it, a list: name, masked CNIC, area, members, status.
- The page reads localStorage inside `useEffect` and saves after each action, so the list stays after refresh.

## 6. Test plan
| Test name | Checks criterion | Test file |
|---|---|---|
| R1-a: an empty name is refused | R1-a | tests/01-families.test.ts |
| R1-b: a name with only spaces is refused | R1-b | tests/01-families.test.ts |
| R1-c: a valid name is accepted | R1-c | tests/01-families.test.ts |
| R2-a to R2-e (5 tests) | R2-a to R2-e | tests/01-families.test.ts |
| R3-a to R3-e (5 tests) | R3-a to R3-e | tests/01-families.test.ts |
| R4-a to R4-c (3 tests) | R4-a to R4-c | tests/01-families.test.ts |
| R5-a to R5-e (5 tests) | R5-a to R5-e | tests/01-families.test.ts |
| R6-a to R6-c (3 tests) | R6-a to R6-c | tests/01-families.test.ts |
| R7-a: same CNIC twice is refused | R7-a | tests/01-families.test.ts |
| R8-a to R8-g (7 tests) | R8-a to R8-g | tests/01-families.test.ts |
| R9-a, R9-b (2 tests) | R9-a, R9-b | tests/01-families.test.ts |
| R10-a, R10-b (2 tests) | R10-a, R10-b | tests/01-families.test.ts |
| D1-a: saved data comes back | D1-a | tests/01-families.test.ts |
| D2-a: two desks are separate | D2-a | tests/01-families.test.ts |

## 7. Risks
- Rounding: 8,000.2 per person is above the limit. Use whole-number maths (income <= 8000 x members) and test R8-b and R8-d.
- Hydration error if localStorage is read too early. Read it inside `useEffect` in a "use client" page.
- A global variable would make desks share data. Test D2-a catches it.
- AI may add extra rules (editing, deleting, supervisor approval). Check the diff against "Not included".
