# Spec: Families

- Feature: 01 Families
- Status: Draft
<!-- Draft = being written. Checked = you checked it against the brief. Done = merged. -->

> A spec says WHAT and WHY. Do not write code, file names or libraries here.

## 1. Goal
The desk needs to register each family once and decide, from its income per person, if it gets ration now, needs a supervisor, or is not eligible. Volunteers use this at the desk.

## 2. User stories
- As a volunteer, I want to register a family with its details, so that the desk knows who it can help.
- As a volunteer, I want to see the family's status right after registering, so that I know if it can get ration.
- As a volunteer, I want a clear message when something is wrong, so that I can fix it and try again.
- As a supervisor, I want families that need checking to be marked "review", so that I can decide about them.
- As a volunteer, I want the CNIC hidden on the screen, so that families' private details stay safe.

## 3. Rules
- R1: Every family needs a name for the head of the family. A name with only spaces is the same as no name.
- R2: The CNIC must look exactly like `42101-1234567-1`: 5 digits, a dash, 7 digits, a dash, 1 digit. Nothing else is allowed, not even a space before or after.
- R3: The phone must be exactly 11 digits and start with 03, like `03001234567`.
- R4: The area must be exactly one of: Naya Nazimabad, Orangi, Korangi, Lyari, Malir.
- R5: Family members must be a whole number from 1 to 20.
- R6: Monthly income of the whole family must be a whole number of rupees. 0 is allowed. A negative number or a number with paisa (like 8000.33) is not.
- R7: The same CNIC cannot be registered twice.
- R8: The status comes from income per person (income divided by members):
  - up to and including Rs 8,000: **eligible**
  - more than Rs 8,000 and up to and including Rs 12,000: **review** (a supervisor must check; no ration yet)
  - more than Rs 12,000: **not eligible**
- R9: A full CNIC is never shown on the screen. It is shown masked, like `42101-*******-1`.
- R10: If anything is wrong, nothing is saved and a clear message says what is wrong.
- D1: (from the assignment) Saved data can be given back to a new desk, and the new desk continues with the same families.
- D2: (from the assignment) Each desk keeps its own data. Two desks never share families.

## 4. Acceptance criteria
- R1-a: Given an empty desk, when we register a family with name "" (empty), then it is refused.
- R1-b: Given an empty desk, when we register a family with name "   " (only spaces), then it is refused.
- R1-c: Given an empty desk, when we register "Rashid Ali" with all other details correct, then it is accepted.
- R2-a: Given an empty desk, when we register with CNIC "42101-1234567-1", then it is accepted.
- R2-b: Given an empty desk, when the CNIC is "42101-123456-1" (only 6 middle digits), then it is refused.
- R2-c: Given an empty desk, when the CNIC is "4210112345671" (no dashes), then it is refused.
- R2-d: Given an empty desk, when the CNIC is " 42101-1234567-1" (space at the start), then it is refused.
- R2-e: Given an empty desk, when the CNIC is "42101-12345ab-1" (letters), then it is refused.
- R3-a: Given an empty desk, when the phone is "0300123456" (10 digits), then it is refused.
- R3-b: Given an empty desk, when the phone is "03001234567" (11 digits), then it is accepted.
- R3-c: Given an empty desk, when the phone is "030012345678" (12 digits), then it is refused.
- R3-d: Given an empty desk, when the phone is "04001234567" (11 digits, starts with 04), then it is refused.
- R3-e: Given an empty desk, when the phone is "0300123456a" (a letter), then it is refused.
- R4-a: Given an empty desk, when we register one family in each of the 5 areas, then all 5 are accepted.
- R4-b: Given an empty desk, when the area is "Gulshan", then it is refused.
- R4-c: Given an empty desk, when the area is "orangi" (small letters), then it is refused.
- R5-a: Given an empty desk, when members is 1, then it is accepted.
- R5-b: Given an empty desk, when members is 20, then it is accepted.
- R5-c: Given an empty desk, when members is 0, then it is refused.
- R5-d: Given an empty desk, when members is 21, then it is refused.
- R5-e: Given an empty desk, when members is 2.5, then it is refused.
- R6-a: Given an empty desk, when income is 8000.33, then it is refused.
- R6-b: Given an empty desk, when income is -1, then it is refused.
- R6-c: Given an empty desk, when income is 0, then it is accepted with status "eligible".
- R7-a: Given "Rashid Ali" is registered with CNIC "42101-1111111-1", when we register "Sara Khan" with the same CNIC, then it is refused and the saved family is still "Rashid Ali".
- R8-a: Given a family of 5 with income 40,000 (8,000 per person), when it is registered, then its status is "eligible".
- R8-b: Given a family of 5 with income 40,001 (just above 8,000 per person), when it is registered, then its status is "review".
- R8-c: Given a family of 5 with income 60,000 (12,000 per person), when it is registered, then its status is "review".
- R8-d: Given a family of 5 with income 60,001 (just above 12,000 per person), when it is registered, then its status is "not_eligible".
- R8-e: Given a family of 1 with income 8,000, when it is registered, then its status is "eligible".
- R8-f: Given a family of 1 with income 8,001, when it is registered, then its status is "review".
- R8-g: Given a family of 3 with income 24,000 (8,000 per person), when it is registered and looked up, then the saved family has status "eligible".
- R9-a: Given the CNIC "42101-1234567-1", when we mask it, then the result is "42101-*******-1".
- R9-b: Given the CNIC "37405-7654321-9", when we mask it, then the result is "37405-*******-9".
- R10-a: Given an empty desk, when we register with a wrong phone, then it is refused with a message (not empty text) and the family is not saved.
- R10-b: Given a refused registration for CNIC "42101-1111111-1", when we register the same CNIC with correct details, then it is accepted (the refused try used nothing up).
- D1-a: Given a desk with one registered family, when we take its saved data and make a new desk from it, then the new desk has the same family.
- D2-a: Given two separate desks, when we register a family in the first, then the second desk does not have it.

## 5. Edge cases
- A name with spaces around it, like " Rashid Ali ", is accepted; the spaces are removed before saving.
- Income 0 is accepted (income per person 0 is "eligible").
- Members 0, 21, 2.5 and income 8000.33 or -1 are refused.
- A CNIC with spaces inside or around is refused. The desk never fixes it for the volunteer.
- A second try with the same CNIC is refused and the first family does not change.
- If several things are wrong at once, the first problem (in the order name, CNIC, phone, area, members, income, duplicate) is shown.

## 6. Not included
- Deleting or editing families
- Supervisor approval of "review" families (a family in "review" stays in review in this version)
- Login, SMS or WhatsApp messages, printing

## 7. Questions and client answers
> The "Client's answer" column is a PROPOSED answer. Replace it with the lead's real answer after the client meeting (Part 5) and change the criteria if the answer is different.

| Question | Client's answer |
|---|---|
| Is "exactly 8,000 per person" eligible or review? What about exactly 12,000? | (confirm) 8,000 is eligible. 12,000 is review. (Already clear in the brief: "up to" means included.) |
| Is income 0 allowed? | (confirm) Yes, allowed, and the family is eligible. |
| Is income 8000.33 allowed? | (confirm) No. Income must be a whole number of rupees (R6). |
| Is a CNIC with spaces fixed or refused? | (confirm) Refused. The CNIC must match the pattern exactly. |
| Is "orangi" (small letters) a valid area? | (confirm) No. The area must match the list exactly. |
| What happens to a "review" family? | (confirm) It stays in review. No ration yet. Approval is not in this version. |

## 8. Change log
- v1 (2026-12-12): first version
