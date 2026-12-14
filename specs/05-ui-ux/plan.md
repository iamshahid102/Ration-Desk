# Plan: Simple and professional screens (UI/UX)

- Spec: specs/05-ui-ux/spec.md

> A plan says HOW. Do not add new rules here. If a rule is missing, add it to the spec first.
> No rule of Features 1 to 4 changes. `lib/ration-desk.ts` and `tests/` stay as they are.

## 1. Approach
1. Put the design tokens (U3) and the shared styles in `app/globals.css` as CSS variables and small classes, for example `.card`, `.btn`, `.btn-main`, `.field`, `.badge-ok`, `.banner-bad`.
2. Add one small file `app/ui.tsx` with the parts every screen repeats: `PageHeader`, `Card`, `Banner`, `StatusBadge`, `LowStock`, `Table` wrapper and `Loading`. These are screen parts only; no business rule goes in them.
3. Change `app/layout.tsx` and `app/menu.tsx` for the top and the menu (U1, U23).
4. Change the 5 pages one by one to use the new parts. Each page keeps its current logic and only the look changes.
5. Inline style objects in the pages are removed and replaced with the shared classes.

## 2. Files
| File | New or changed | What it does |
|---|---|---|
| `app/globals.css` | changed | Tokens, page width, text sizes, cards, buttons, fields, badges, banners, tables, phone layout |
| `app/ui.tsx` | new | Shared screen parts: `PageHeader`, `Card`, `Banner`, `StatusBadge`, `LowStock`, `Loading` |
| `app/menu.tsx` | changed | The top of every page and the 5 links, with the open link marked (client part for `usePathname`) |
| `app/layout.tsx` | changed | Puts the top and the menu above every page |
| `app/page.tsx` | changed | The home screen: 4 large links with one short line each (U23) |
| `app/families/page.tsx` | changed | New look only: form card, field hints, field errors, banners, badge in the table |
| `app/stock/page.tsx` | changed | New look only: add-stock card, low stock banner and mark, 2 tidy tables |
| `app/distribution/page.tsx` | changed | New look only: give-ration card, slip card, stock table |
| `app/report/page.tsx` | changed | New look only: toolbar row, big number, 3 cards |
| `package.json` | not changed | No new library (U24) |

## 3. Data
No new data. The browser key `ration-desk-data` and the shape of the saved data stay the same (D1, D2).
The only new screen state is the field that has an error, for example `{ field: "cnic", text: "CNIC must look like 42101-1234567-1" }`. It is kept in the page and is not saved.

## 4. Functions
No new function in `lib/ration-desk.ts`. The pages call the same functions as now.
| Function | Input | Output | Rules |
|---|---|---|---|
| `StatusBadge` | `status` | badge with the word and the colour | U12 |
| `Banner` | `kind` ("ok" or "bad"), `text` | banner with `role="status"` or `role="alert"` | U8, U9, U19 |
| `LowStock` | list of low items and their amounts | amber banner, or nothing | U13 |
| `Card` | `title`, `children` | white card with a title | U4 |
| `PageHeader` | `title`, `intro` | the page name and one line | U1, U23 |

## 5. Screens
**Top (every screen):** app name in green, the line "Monthly ration for families in need", menu row with 5 links.
**Home:** 4 cards, each a link with a name and one line: Families, Stock, Distribution, Report.
**Families:** card "Register a family" with 6 fields (2 on one line on a wide screen: members and income), a green "Register family" button, a banner inside the card, then a card "Registered families" with a table (Name, CNIC masked, Area, Members, Status badge). Empty desk shows the short line of U16-a.
**Stock:** card "Add stock" with item and quantity and a green "Add stock" button, then the low stock banner, then card "What the desk has" (Item, Amount, Unit, with the "Low" mark) and card "Packages" (2 rows, 5 items).
**Distribution:** card "Give ration" with CNIC and date and a green "Give ration" button, then either the red banner or the slip card (slip number large), then the low stock banner, then card "Stock now".
**Report:** toolbar row with the month picker and the white "Download CSV" button, then card "Families served" with the big green number, card "By area", card "Stock used", card "Eligible families not served".

## 6. Test plan
| Test name | Checks criterion | Test file |
|---|---|---|
| no new automated test | U1 to U24 are checked by eye, by keyboard and by a phone width | none (the old 106 tests must still pass) |
| manual check, Families | U5-a, U7-a, U7-b, U8-a, U8-b, U12-a, U16-a | browser |
| manual check, Stock | U13-a, U13-b | browser |
| manual check, Distribution | U14-a, U14-b, U21-a | browser |
| manual check, Report | U15-a, U15-b, U16-b, U21-a | browser |
| manual check, phone | U17-a, U20-a at 375px wide | browser, narrow window |
| manual check, keyboard and reader | U18-a, U18-b, U19-a, U19-b | browser, Tab key |
| build | U24-a | `npm run build` |

## 7. Risks
- The pages are client parts today. `menu.tsx` must use `usePathname` for the green link, so it becomes a client part; the layout still works.
- Moving the styles to classes can miss one inline style and leave a field looking old. Notice it by opening each of the 5 screens.
- A long name can push a table wide. The table wrapper must allow sideways scroll inside the card only (U11).
- The status word can still show as `not_eligible` if a page keeps the old `.replace()` text. Check it on the Families screen.
- Small text under 14px can slip in through a table. Check each screen at 200% zoom.
