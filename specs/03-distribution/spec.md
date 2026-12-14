# Spec: Distribution day

- Feature: 03 Distribution
- Status: Draft
<!-- Draft = being written. Checked = you checked it against the brief. Done = merged. -->

> A spec says WHAT and WHY. Do not write code, file names or libraries here.

## 1. Goal
On distribution day a volunteer gives a family its monthly ration. The desk must stop families who should not get ration, stop a second ration in the same month, take the right items out of stock and give a slip number as proof.

## 2. User stories
- As a volunteer, I want to enter a CNIC and give ration, so that the family gets its package quickly.
- As a volunteer, I want a clear reason when ration is refused, so that I can explain it to the family.
- As a volunteer, I want a slip with a number, so that every ration has proof.
- As a supervisor, I want stock to go down with every ration, so that the stock is always true.

## 3. Rules
- R16: Only eligible families get ration. A family in review or not eligible is refused with a clear message.
- R17: A CNIC that is not registered is refused.
- R18: A family gets ration only once in a calendar month (from the 1st to the last day of the month). A new month starts a new chance.
- R19: The family gets the package for its size (Small for 1 to 4 members, Large for 5 or more). If any item is not enough, the ration is refused and nothing changes.
- R20: Giving ration reduces the stock by the package.
- R21: Every ration that is given gets a slip number. A refused try gets no number.
- R15: (from Feature 2) Stock can never go below 0. Here it means giving ration never takes stock below 0.
- O1: If several checks fail, the first failing check in this order is the one shown: not registered, not eligible or in review, already received this month, not enough stock.
- D3: The date must be a real date written like 2026-12-14. A wrong date is refused.

Slip number format: "SLIP-" followed by 4 digits, counting up from 0001 for the whole desk (SLIP-0001, SLIP-0002, ...).

Messages (the key words the volunteer will read): not registered → "not registered"; review → "supervisor"; not eligible → "not eligible"; already received → "already"; not enough stock → "stock".

## 4. Acceptance criteria
Setup used below: "stocked desk" = every item has 100. "Rashid" is a family of 4 with income 20,000 (eligible, Small).
- R16-a: Given a stocked desk and eligible Rashid, when ration is given on 2026-12-14, then it is accepted.
- R16-b: Given a family of 5 with income 50,000 (10,000 per person, review), when ration is asked, then it is refused with a message that says a supervisor must check.
- R16-c: Given a family of 5 with income 70,000 (14,000 per person, not eligible), when ration is asked, then it is refused with a message that says "not eligible".
- R16-d: Given a review family and a stocked desk, when it is refused, then stock is unchanged and no slip number is used.
- R17-a: Given a stocked desk, when we ask ration for the CNIC "42101-9999999-9" that is not registered, then it is refused with a message that says "not registered".
- R17-b: Given that refusal, then stock is unchanged and no slip number is used.
- R18-a: Given Rashid got ration on 2026-12-14, when he asks again on 2026-12-20, then it is refused with a message that says "already".
- R18-b: Given Rashid got ration on 2026-12-14, when he asks again on 2026-12-14 (same day), then it is refused.
- R18-c: Given Rashid got ration on 2026-12-01, when he asks again on 2026-12-31 (same month), then it is refused.
- R18-d: Given Rashid got ration on 2026-12-31, when he asks on 2027-01-01 (next month), then it is accepted.
- R18-e: Given Rashid got ration on 2026-12-14 and asks again on 2026-12-20, when it is refused, then stock is the same as after the first ration and no new slip number is used.
- R19-a: Given a stocked desk and Rashid (4 members), when he gets ration, then the package is flour 10, rice 5, sugar 2, oil 2, daal 2.
- R19-b: Given a stocked desk and a family of 5 with income 30,000 (eligible), when it gets ration, then the package is flour 20, rice 10, sugar 4, oil 4, daal 4.
- R19-c: Given flour 100, rice 100, sugar 100, oil 1 (one short) and daal 100, when Rashid asks for ration, then it is refused with a message that says "stock" and the stock and slip numbers are unchanged.
- R19-d: Given stock exactly equal to a Large package (20, 10, 4, 4, 4) and a family of 5 (eligible), when it gets ration, then it is accepted.
- R20-a: Given a stocked desk (100 each), when Rashid gets ration, then flour is 90, rice 95, sugar 98, oil 98, daal 98.
- R20-b: Given Rashid and a second eligible family of 5 both got ration on a stocked desk, then flour is 70 (100 - 10 - 20).
- R21-a: Given a new desk, when the first ration is given, then the slip is "SLIP-0001".
- R21-b: Given one ration was given, when a second family gets ration, then its slip is "SLIP-0002".
- R21-c: Given one refused try (for example not enough stock), when the next ration is given successfully, then its slip is "SLIP-0001" (the refused try used no number).
- R21-d: Given SLIP-0001 was given, when we save the data and make a new desk from it, then the next ration gets "SLIP-0002".
- R15-b: Given stock exactly equal to one Small package (10, 5, 2, 2, 2), when Rashid gets ration, then it is accepted and every item is 0.
- R15-c: Given flour 9 and enough of everything else, when Rashid asks for ration, then it is refused and no item goes below its old amount (all stay as before).
- O1-a: Given an unregistered CNIC and an empty stock, when ration is asked, then the message says "not registered" (not "stock").
- O1-b: Given a review family and an empty stock, when ration is asked, then the message says a supervisor must check (not "stock").
- O1-c: Given Rashid already got ration this month and the stock is now empty, when he asks again, then the message says "already" (not "stock").
- D3-a: Given a stocked desk and Rashid, when the date is "14-12-2026", then it is refused and nothing changes.
- D3-b: Given a stocked desk and Rashid, when the date is "2026-13-40", then it is refused and nothing changes.

## 5. Edge cases
- 31 December, then 1 January: allowed (different calendar months).
- 1 December and 31 December: refused (same month).
- A family of 4 gets Small, a family of 5 gets Large.
- Stock exactly enough: accepted, and that item becomes 0.
- One item short out of five: refused, and nothing is taken from the four items that were enough.
- A refused try never uses a slip number and never changes stock.

## 6. Not included
- Printing the slip
- Cancelling or undoing a ration
- Giving ration to a "review" family after supervisor approval

## 7. Questions and client answers
> The "Client's answer" column is a PROPOSED answer. Replace it with the lead's real answer after the client meeting (Part 5), then change the criteria and tests if it is different.

| Question | Client's answer |
|---|---|
| What does "once a month" mean exactly? | (confirm) One ration in each calendar month (1st to last day). 31 December then 1 January is allowed. |
| Which check comes first if several fail? | (confirm) Registered, then eligible, then once a month, then stock. |
| What does a slip number look like? | (confirm) "SLIP-0001", "SLIP-0002", one counter for the whole desk. |
| Does a refused try use a slip number? | (confirm) No. Only a ration that is given gets a number. |
| Can the date be in the past or future? | (confirm) Yes, any real date is accepted. |

## 8. Change log
- v1 (2026-12-12): first version
