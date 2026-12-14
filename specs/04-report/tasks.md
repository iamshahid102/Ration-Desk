# Tasks: Monthly report

- Plan: specs/04-report/plan.md

> Each task takes 30 minutes or less. Write tests before code. Tick [x] only when the check passes.

- [x] 1 (R22 to R26): Write tests for every acceptance criterion, named with their IDs | Files: tests/04-report.test.ts | Done when: `npm test` runs and the new tests fail (add a `reportToCsv` stub that throws "Not built yet" so the build still passes)
- [x] 2 (R22, R23): Build getMonthlyReport() for families served and by area, with all 5 areas | Files: lib/ration-desk.ts | Done when: R22-* and R23-* pass
- [x] 3 (R24): Add stock used with all 5 items | Files: lib/ration-desk.ts | Done when: R24-* pass
- [x] 4 (R25): Add the list of eligible families not served, in registration order | Files: lib/ration-desk.ts | Done when: R25-* pass
- [x] 5 (R26, R9): Build reportToCsv() with masked CNICs | Files: lib/ration-desk.ts | Done when: R26-* pass and all tests of this feature are green
- [x] 6: Build the report page (month picker, numbers, area table, stock table, not-served list with names and masked CNICs, Download CSV button) | Files: app/report/page.tsx | Done when: the numbers match a ration given by hand, a month with no rations shows zeros, and the downloaded CSV opens in Excel with the same numbers
- [x] Last: run `npm test` and `npm run build`, set the spec status to Done | Done when: both are green
