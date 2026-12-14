# Tasks: Simple and professional screens (UI/UX)

- Plan: specs/05-ui-ux/plan.md

> Each task takes 30 minutes or less. These tasks have no new automated test: they are checked by eye, by keyboard and at a phone width. Tick [x] only when the check passes.

- [ ] 1 (U2, U3): Add the design tokens and the base page styles (page background, text colours, sizes, page width) | Files: app/globals.css | Done when: every page still opens and the text is dark on a light page
- [ ] 2 (U1, U23): Build the top and the menu with the open link marked, and set the browser tab to "Ration Desk" | Files: app/menu.tsx, app/layout.tsx | Done when: the 5 links work and the open link is green
- [ ] 3 (U4, U6, U11, U12): Add the shared screen parts: card, main button, table look, status badge | Files: app/ui.tsx, app/globals.css | Done when: the parts show correctly on one page
- [ ] 4 (U23): Rebuild the home screen with 4 large links and one line each | Files: app/page.tsx | Done when: all 4 links open the right screen
- [ ] 5 (U5, U7, U8, U9, U12, U16, U19): Give the Families screen the new look: form card, hints, field error, banners, badge, empty line | Files: app/families/page.tsx | Done when: a wrong CNIC marks only the CNIC field, and a good registration shows the green banner and the badge
- [ ] 6 (U13, U11): Give the Stock screen the new look: add-stock card, low stock banner, "Low" mark, tidy tables | Files: app/stock/page.tsx | Done when: an item below 20 shows the amber banner and the mark, and 20 or more shows no banner
- [ ] 7 (U14, U21): Give the Distribution screen the new look: give-ration card and slip card with the masked CNIC | Files: app/distribution/page.tsx | Done when: a good ration shows the slip card and empties the CNIC field
- [ ] 8 (U15, U16, U21): Give the Report screen the new look: toolbar row, big number, 3 cards, masked CNICs | Files: app/report/page.tsx | Done when: a month with no rations shows zeros in every table and the short "every eligible family got ration" line
- [ ] 9 (U17, U18, U20): Check every screen at 375px wide, with the keyboard only and at 200% zoom, and fix what breaks | Files: app/globals.css, the 5 page files | Done when: no page scrolls sideways, Tab reaches every field and button, and the buttons are 44px high
- [ ] Last: run `npm test` and `npm run build`, set the spec status to Done | Done when: both are green and the old 106 tests still pass
