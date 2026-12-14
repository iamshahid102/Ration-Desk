# Tasks: Stock

- Plan: specs/02-stock/plan.md

> Each task takes 30 minutes or less. Write tests before code. Tick [x] only when the check passes.

- [x] 1 (R11 to R15): Write tests for every acceptance criterion, named with their IDs | Files: tests/02-stock.test.ts | Done when: `npm test` runs and the new tests fail (add a `packageFor` stub that throws "Not built yet" so the build still passes)
- [x] 2 (R11): Build the stock inside the desk (all 5 items start at 0) and getStock() | Files: lib/ration-desk.ts | Done when: R11-a and R11-b pass
- [x] 3 (R12, R15): Build addStock() with item and quantity checks, a refused add changes nothing | Files: lib/ration-desk.ts | Done when: R12-a to R12-g and R15-a pass
- [x] 4 (R14): Build LOW_STOCK_LEVEL and getLowStockItems() | Files: lib/ration-desk.ts | Done when: R14-a to R14-f pass
- [x] 5 (R13): Build PACKAGES and packageFor() | Files: lib/ration-desk.ts | Done when: R13-a to R13-d pass
- [x] 6: Build the stock page (form, table with units, low-stock warning, package table), saved to localStorage | Files: app/stock/page.tsx | Done when: adding stock works by hand, the warning shows and hides correctly, a wrong quantity shows a clear error, and data stays after refresh
- [x] Last: run `npm test` and `npm run build`, set the spec status to Done | Done when: both are green
