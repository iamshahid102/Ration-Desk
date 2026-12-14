# Tasks: Distribution day

- Plan: specs/03-distribution/plan.md

> Each task takes 30 minutes or less. Write tests before code. Tick [x] only when the check passes.

- [x] 1 (R15 to R21, O1, D3): Write tests for every acceptance criterion, named with their IDs | Files: tests/03-distribution.test.ts | Done when: `npm test` runs and the new tests fail
- [x] 2 (D3, R17, R16): Build distribute() with the date check, the registered check and the eligible check (refusals only) | Files: lib/ration-desk.ts | Done when: D3-*, R17-* and R16-* pass
- [x] 3 (R18): Add the once-a-month check | Files: lib/ration-desk.ts | Done when: R18-a to R18-e pass (R18-e needs task 4 too; run it again after task 4)
- [x] 4 (R19, R20, R15, R21): Add the package, the stock check, the stock reduction and the slip number, changing data only after all checks pass | Files: lib/ration-desk.ts | Done when: R19-*, R20-*, R21-*, R15-b and R15-c pass
- [x] 5 (O1): Check that the order of checks matches the spec | Files: lib/ration-desk.ts | Done when: O1-a to O1-c pass
- [x] 6 (R21, D1): Make sure slips and rations come back from getData() and createRationDesk(saved) | Files: lib/ration-desk.ts | Done when: R21-d passes and all tests of this feature are green
- [x] 7 (R9): Build the distribution page (CNIC, date, Give ration, slip with masked CNIC, refusal reason, stock and low warning) saved to localStorage | Files: app/distribution/page.tsx | Done when: a full ration works by hand from registering to slip, refusals show clear words, data stays after refresh
- [x] Last: run `npm test` and `npm run build`, set the spec status to Done | Done when: both are green
