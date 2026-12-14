# Spec: Monthly report

- Feature: 04 Report
- Status: Draft
<!-- Draft = being written. Checked = you checked it against the brief. Done = merged. -->

> A spec says WHAT and WHY. Do not write code, file names or libraries here.

## 1. Goal
At the end of the month nobody knows how many families were helped. The report gives the number of families served, the numbers by area, the stock used, and the eligible families who were not served, and it can be downloaded for Excel.

## 2. User stories
- As a supervisor, I want to see how many families got ration in a month, so that I know how many we helped.
- As a supervisor, I want the numbers by area, so that I can see which areas we reached.
- As a supervisor, I want to see how much of each item was used, so that I can plan the next purchase.
- As a volunteer, I want a list of eligible families who did not get ration, so that I can call them.
- As a supervisor, I want to download the report as a file, so that I can open it in Excel.

## 3. Rules
- R22: The report shows how many families got ration in the chosen month (a month like 2026-12). A ration from another month does not count.
- R23: The report shows how many families got ration in each of the 5 areas. Every area is shown, even with 0.
- R24: The report shows how much of each of the 5 items was used in the month. Every item is shown, even with 0.
- R25: The report lists the eligible families who did not get ration in that month, in the order they were registered. Families in review or not eligible are not listed.
- R26: The report can be downloaded as a CSV file. The file has the same numbers as the screen and shows CNICs masked.

CSV file layout (one section after the other, a blank line between sections, one comma between a name and its number):
1. `Month,<month>` and `Families served,<number>`
2. `Area,Families served`, then one line for each of the 5 areas
3. `Item,Stock used`, then one line for each of the 5 items (flour, rice, sugar, oil, daal)
4. `Eligible families not served`, then one masked CNIC on each line

## 4. Acceptance criteria
Setup used below: a desk with every item at 200 and these families (all made up):
A = Orangi, 4 members, eligible; B = Orangi, 5 members, eligible; C = Lyari, 4 members, eligible;
D = Malir, 5 members, income 50,000 (review); E = Korangi, 3 members, eligible.
A and B got ration in December 2026 (2026-12-05 and 2026-12-06). C got ration on 2027-01-03.
- R22-a: Given the setup, when we ask for the report of 2026-12, then families served is 2.
- R22-b: Given the setup, when we ask for 2026-11 (a month with no rations), then families served is 0.
- R22-c: Given the setup, when we ask for 2027-01, then families served is 1 (December rations do not count).
- R23-a: Given the setup, when we ask for 2026-12, then Orangi is 2 and Naya Nazimabad, Korangi, Lyari and Malir are 0, and all 5 areas are shown.
- R23-b: Given an empty desk, when we ask for 2026-12, then all 5 areas are shown and all are 0.
- R23-c: Given the setup, when we ask for 2027-01, then Lyari is 1 and Orangi is 0.
- R24-a: Given the setup, when we ask for 2026-12, then used is flour 30, rice 15, sugar 6, oil 6, daal 6 (A Small + B Large).
- R24-b: Given the setup, when we ask for 2026-11, then all 5 items are shown and all are 0.
- R24-c: Given the setup, when we ask for 2027-01, then used is flour 10, rice 5, sugar 2, oil 2, daal 2 (C Small).
- R25-a: Given the setup, when we ask for 2026-12, then not served is C and E, in that order (D is in review so it is not listed).
- R25-b: Given the setup, when we ask for 2027-01, then not served is A, B and E, in that order.
- R25-c: Given the setup, when we ask for 2026-11, then not served is A, B, C and E (nobody was served).
- R25-d: Given an empty desk, when we ask for 2026-12, then not served is an empty list.
- R26-a: Given the setup, when we make the CSV for 2026-12, then it has the line "Month,2026-12" and the line "Families served,2".
- R26-b: Given the setup, when we make the CSV for 2026-12, then it has a line for each of the 5 areas, for example "Orangi,2" and "Malir,0".
- R26-c: Given the setup, when we make the CSV for 2026-12, then it has a line for each of the 5 items, for example "flour,30" and "daal,6".
- R26-d: Given the setup, when we make the CSV for 2026-12, then the not-served CNICs are masked (for example "42101-*******-1") and no full CNIC is in the file.
- R26-e: Given an empty desk, when we make the CSV for 2026-12, then it still has all sections, with all numbers 0 and no CNIC lines.

## 5. Edge cases
- A month with no rations at all: served 0, every area 0, every item 0, and all eligible families are "not served".
- Rations from the month before or after never count.
- Review and not-eligible families are never in the "not served" list.
- An empty desk gives a valid report and a valid CSV.
- Months are written like 2026-12 (year, dash, two-digit month).

## 6. Not included
- Printing the report
- Reports for a range of days or for a whole year
- Charts
- Names of families in the CSV (only masked CNICs)

## 7. Questions and client answers
> The "Client's answer" column is a PROPOSED answer. Replace it with the lead's real answer after the client meeting (Part 5), then change the criteria and tests if it is different.

| Question | Client's answer |
|---|---|
| What should the CSV contain? | (confirm) The month, families served, the 5 areas, the 5 items used, and the masked CNICs of eligible families not served. |
| Should the CSV show full CNICs? | (confirm) No. Masked only (R9). |
| Does a month with no rations still give a report? | (confirm) Yes, with all zeros. |
| Which families are in the "not served" list? | (confirm) Only eligible families. Review and not-eligible families are not listed. |

## 8. Change log
- v1 (2026-12-12): first version
