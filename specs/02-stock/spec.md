# Spec: Stock

- Feature: 02 Stock
- Status: Draft
<!-- Draft = being written. Checked = you checked it against the brief. Done = merged. -->

> A spec says WHAT and WHY. Do not write code, file names or libraries here.

## 1. Goal
Stock runs out without warning today. The desk needs to record what arrives, see what is left, and get a clear warning before an item runs out. Volunteers add stock; everyone at the desk sees the warning.

## 2. User stories
- As a volunteer, I want to add stock when it arrives, so that the desk knows what it has.
- As a volunteer, I want to see the amount of each item, so that I know what is left.
- As a supervisor, I want a warning for every item that is running low, so that I can ask for more before it runs out.
- As a volunteer, I want to see the Small and Large packages, so that I know what each family gets.

## 3. Rules
- R11: The desk keeps 5 items: flour (kg), rice (kg), sugar (kg), oil (litres), daal (kg). Every item starts at 0.
- R12: Stock is added with an item and a quantity. The quantity must be a whole number above 0. The item must be one of the 5.
- R13: A family gets a package by its size:

  | Package | Family size | Flour | Rice | Sugar | Oil | Daal |
  |---|---|---|---|---|---|---|
  | Small | 1 to 4 members | 10 | 5 | 2 | 2 | 2 |
  | Large | 5 or more members | 20 | 10 | 4 | 4 | 4 |

- R14: An item is "running low" when its stock is below 20 (kg or litres). At exactly 20 it is not low. The warning names every low item.
- R15: Stock can never go below 0.

## 4. Acceptance criteria
- R11-a: Given a new desk, when we read the stock, then flour, rice, sugar, oil and daal are all 0.
- R11-b: Given a new desk, when we read the stock, then it has exactly these 5 items and no others.
- R12-a: Given a new desk, when we add 50 rice, then rice is 50 and the other items stay 0.
- R12-b: Given 50 rice in stock, when we add 25 rice, then rice is 75.
- R12-c: Given a new desk, when we add quantity 0, then it is refused.
- R12-d: Given a new desk, when we add quantity -5, then it is refused.
- R12-e: Given a new desk, when we add quantity 2.5, then it is refused.
- R12-f: Given a new desk, when we add 10 of "sugarcane" (not one of the 5 items), then it is refused.
- R12-g: Given 50 rice in stock, when a refused stock change is tried, then all stock amounts are exactly as before.
- R13-a: Given a family of 4, when we ask for its package, then it is flour 10, rice 5, sugar 2, oil 2, daal 2 (Small).
- R13-b: Given a family of 5, when we ask for its package, then it is flour 20, rice 10, sugar 4, oil 4, daal 4 (Large).
- R13-c: Given a family of 1, when we ask for its package, then it is Small.
- R13-d: Given a family of 20, when we ask for its package, then it is Large.
- R14-a: Given a new desk (all 0), when we ask for low items, then all 5 items are listed.
- R14-b: Given rice is 19, when we ask for low items, then rice is listed.
- R14-c: Given rice is exactly 20, when we ask for low items, then rice is not listed.
- R14-d: Given rice is 21, when we ask for low items, then rice is not listed.
- R14-e: Given flour 100, rice 5, sugar 100, oil 0 and daal 100, when we ask for low items, then the list is rice and oil (in the order flour, rice, sugar, oil, daal).
- R14-f: Given rice is 19, when we add 1 rice, then rice is no longer listed as low.
- R15-a: Given a new desk, when we try to add quantity -5 to flour, then flour is still 0 (not -5).
- R15-b and R15-c (giving ration never takes stock below 0) are checked in Feature 3, because stock only goes down when ration is given. They are written in specs/03-distribution/spec.md.

## 5. Edge cases
- Quantity 0, -5 and 2.5 are refused. A refused add changes nothing.
- An unknown item name is refused. Item names must match exactly (small letters).
- Stock of exactly 20 is not low; 19 is low.
- A desk with nothing added shows all 5 items as low.

## 6. Not included
- Removing stock by hand or correcting a wrong entry
- Different low levels for different items
- Stock history or supplier details

## 7. Questions and client answers
> The "Client's answer" column is a PROPOSED answer. Replace it with the lead's real answer after the client meeting (Part 5). If the low level is not 20, change R14 and criteria R14-a to R14-f, then the tests.

| Question | Client's answer |
|---|---|
| When exactly is an item "running low"? | (confirm) Below 20 kg or litres. |
| Is exactly 20 low? | (confirm) No. Low means below 20. |
| Is the low level the same for all 5 items? | (confirm) Yes, 20 for every item. |
| Should an empty desk (all 0) show warnings? | (confirm) Yes, all 5 items are low. |

## 8. Change log
- v1 (2026-12-12): first version
