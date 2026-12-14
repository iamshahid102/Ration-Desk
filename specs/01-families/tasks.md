# Tasks: Families

- Plan: specs/01-families/plan.md

> Each task takes 30 minutes or less. Write tests before code. Tick [x] only when the check passes.

- [x] 1 (R1 to R10, D1, D2): Write tests for every acceptance criterion, named with their IDs | Files: tests/01-families.test.ts | Done when: `npm test` runs and the new tests fail with "Not built yet"
- [x] 2 (R9, D2): Build maskCnic() and a createRationDesk() that keeps its own empty data | Files: lib/ration-desk.ts | Done when: R9-a, R9-b and D2-a pass
- [x] 3 (R1, R2, R3, R10): Build registerFamily() checks for name, CNIC and phone, and save only when valid | Files: lib/ration-desk.ts | Done when: R1-*, R2-*, R3-*, R10-* pass
- [x] 4 (R4, R5, R6): Add checks for area, members and income | Files: lib/ration-desk.ts | Done when: R4-*, R5-*, R6-* pass
- [x] 5 (R7, R8): Add the duplicate CNIC check, the status (whole-number maths) and getFamily() | Files: lib/ration-desk.ts | Done when: R7-a and R8-* pass
- [x] 6 (D1): Build getData() and make createRationDesk(saved) continue from saved data | Files: lib/ration-desk.ts | Done when: D1-a passes and all tests of this feature are green
- [x] 7 (R9): Build the menu and the families page (form, status or error, list with masked CNIC), saved to localStorage | Files: app/use-desk.ts, app/menu.tsx, app/families/page.tsx, app/page.tsx | Done when: registering works by hand, wrong input shows a clear message, and the list stays after refresh
- [x] Last: run `npm test` and `npm run build`, set the spec status to Done | Done when: both are green
