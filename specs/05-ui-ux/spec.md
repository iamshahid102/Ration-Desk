# Spec: Simple and professional screens (UI/UX)

- Feature: 05 UI/UX
- Status: Checked
<!-- Draft = being written. Checked = you checked it against the brief. Done = merged. -->

> A spec says WHAT and WHY. Do not write code, file names or libraries here.
> This feature is not in `CLIENT-BRIEF.md`. The lead asked for it: the 4 features work, and now the screens must look simple and professional. No rule of Features 1 to 4 changes.

## 1. Goal
Volunteers use the desk in a busy room, often on a phone, and they are not computer experts. The screens must be calm, clear and quick to use. A volunteer must see at once what to do, what is wrong and what the result is. A supervisor must read the monthly report without help.

## 2. User stories
- As a volunteer, I want every screen to look the same, so that I do not have to learn a new layout each time.
- As a volunteer, I want one clear main button per screen, so that I know what to press.
- As a volunteer, I want to see the family's status in colour and in words, so that I know at once if it can get ration.
- As a volunteer, I want a clear message under the field that is wrong, so that I can fix it fast.
- As a volunteer, I want to use the desk on my phone, so that I can work while standing.
- As a supervisor, I want a printed-looking, tidy report page, so that I can read the numbers in a meeting.
- As a user with poor eyesight, I want big text and strong contrast, so that I can read the screen.

## 3. Design system
The look is: white cards on a light grey page, one green accent, dark grey text, no pictures, no charts, no animation.

### Design tokens
| Token | Value | Use |
|---|---|---|
| `--page` | `#F4F6F8` | page background |
| `--card` | `#FFFFFF` | cards, tables, form boxes |
| `--ink` | `#16202B` | headings and normal text |
| `--ink-muted` | `#5A6773` | hints, labels, table header text |
| `--line` | `#DCE3E9` | borders and table lines |
| `--accent` | `#1B6B3A` | main button, current menu link, big numbers |
| `--accent-dark` | `#14522C` | main button when the mouse is on it, focus ring |
| `--ok` | `#1B6B3A` | eligible, success message |
| `--warn` | `#8A5A00` | review, low stock |
| `--warn-bg` | `#FFF4DE` | low stock banner |
| `--bad` | `#A3241C` | not eligible, error message |
| `--bad-bg` | `#FDECEA` | error banner |
| `--ok-bg` | `#EAF4EE` | success banner |
| font | system font stack (no web font) | all text |
| size | h1 24px, h2 18px, body 16px, table and small text 14px | text |
| spacing | 4, 8, 12, 16, 24, 32 px | all gaps and padding |
| radius | 8px | cards, inputs, buttons, badges |
| card box | 1px `--line` border, 16px to 24px padding, no shadow | every box |

### Rules
- U1: Every screen has the same top: the app name "Ration Desk", a short line "Monthly ration for families in need", then one menu with 5 links: Home, Families, Stock, Distribution, Report. The link of the open screen looks different (green text and a green underline).
- U2: The page content sits in one centred column, at most 1100px wide, with 24px space from the screen edge on a computer and 16px on a phone.
- U3: Only the sizes in the design tokens are used. Text is dark on a light background everywhere. No text is smaller than 14px.
- U4: Every group of things (a form, a table, a result) sits in its own white card with a title at the top.
- U5: A form has its labels above the fields, one field on each line on a phone, and two fields on one line on a wide screen when they belong together. Each field has a short hint with the expected shape, for example "Like 42101-1234567-1".
- U6: Every screen has one main (green) button, and its text says what it does: "Register family", "Add stock", "Give ration", "Download CSV". Other buttons are white with a grey border.
- U7: A wrong field is marked with a red border. The message about it is shown directly under that field, in red, with a small warning mark. The message stays until the volunteer changes that field.
- U8: A message that is not about one field (for example "This CNIC is already registered." or "There is not enough stock.") is shown in a red banner at the top of the card. A success message is shown in a green banner in the same place.
- U9: A banner never disappears by itself. The volunteer sees it until the next action.
- U10: The buttons and the form are still usable while a message is shown. Nothing on the screen jumps to another place when a message appears.
- U11: A table has a light grey header row, left-aligned text, right-aligned numbers, and one line between rows. Long text wraps inside its cell; the page never scrolls sideways.
- U12: Status is never shown as `not_eligible`. It is shown as a badge with text "Eligible" (green), "Review" (amber) or "Not eligible" (red). The word is always there, so colour is not the only signal.
- U13: When an item is running low, an amber banner at the top of the screen says which items are low and how much is left. The low rows in the stock table also get a light amber background and the word "Low".
- U14: After a ration is given, a slip card is shown in place of the form banner. It shows the slip number in large text, then the family name, the masked CNIC, the area, the date, the package and the 5 items. The CNIC field is cleared and ready for the next family.
- U15: The report screen shows the month picker and the green "Download CSV" button in one row at the top (it is the main button of this screen, U6). Then it shows the families served as one big green number, then the by-area table, the stock-used table and the not-served list, each in its own card with a title.
- U16: An empty list shows one short line, for example "No family registered yet. Register the first family above." An empty report still shows every table with 0.
- U17: On a phone (screen narrower than 640px) the menu stays on one line and can be scrolled sideways. Cards take the full width, tables scroll inside their own card, and no text is cut.
- U18: The screen works with the keyboard only: every field and button can be reached with Tab, the focus ring is a thick green outline, and the Enter key sends the form.
- U19: Each field has a real label, and each error message is read by a screen reader together with its field. Banners are announced: errors at once, success politely. Headings go h1, then h2, then h3.
- U20: Text contrast is at least 4.5 to 1. A clickable thing is at least 44px high on a phone.
- U21: A full CNIC is never shown (R9). It is masked in the family table, the slip and the not-served list.
- U22: Words stay simple and match the brief: family, head of the family, area, members, income, eligible, review, not eligible, stock, package, slip, report. No short forms and no computer words on the screen.
- U23: The app name and the page name are visible on every screen, and the browser tab shows "Ration Desk". The home screen shows 4 large links, one for each job, with one short line each.
- U24: The design uses the plain styling of the project. No new library, no web font, no icon pack, no animation and no dark mode.

## 4. Acceptance criteria
These are checked by eye and by keyboard, not by an automated test. Features 1 to 4 keep their own tests.
- U1-a: Given any screen, when it opens, then the same top, the same 5 links and the same colours are shown, and the open screen's link is green and underlined.
- U1-b: Given the Stock screen, when I click "Report" in the menu, then the Report screen opens and its link is the green one.
- U2-a: Given a 1440px wide window, when a page opens, then the content is centred and not wider than 1100px.
- U3-a: Given any page, when I look at the text, then the smallest text is 14px and no text is light grey on white.
- U4-a: Given the Families screen, when it opens, then the form and the family table each sit in their own white card with a title.
- U5-a: Given the Families form, when it opens, then each label is above its field and the CNIC field shows the hint "Like 42101-1234567-1".
- U6-a: Given any screen, when it opens, then it has exactly one green button and the text says what it does.
- U7-a: Given the registration form, when I type the CNIC "4210112345671" and press "Register family", then the CNIC field gets a red border and a red message right under that field, and the other fields are not marked.
- U7-b: Given the CNIC error, when I change the CNIC, then the red border and the message go away.
- U8-a: Given a CNIC that is already registered, when I press "Register family", then a red banner at the top of the form says the CNIC is already registered.
- U8-b: Given a good registration, when it is saved, then a green banner says the family is saved and gives its status, and the form is empty again.
- U9-a: Given a red banner, when I wait 30 seconds, then the banner is still there.
- U10-a: Given a red banner, when I press the button again, then the form still works and the page did not jump.
- U11-a: Given the family table with a long name, when it is shown, then the name wraps inside its cell and the page does not scroll sideways.
- U12-a: Given a family with status "not eligible", when the table is shown, then its badge says "Not eligible" in red and never `not_eligible`.
- U13-a: Given flour at 10, when the Stock screen opens, then an amber banner names flour with its amount, and the flour row says "Low".
- U13-b: Given all items at 20 or more, when the Stock screen opens, then no amber banner is shown.
- U14-a: Given a good ration, when it is given, then the slip card shows the slip number, the masked CNIC, the area, the date, the package and the 5 items, and the CNIC field is empty.
- U14-b: Given the slip card, when I look at the CNIC, then the middle digits are stars.
- U15-a: Given the Report screen, when it opens, then the month picker and "Download CSV" are on one row above the numbers.
- U15-b: Given the Report screen, when it opens, then the families served is one big number, and each of the 3 tables has its own card and title.
- U16-a: Given an empty desk, when the Families screen opens, then one short line tells me to register the first family, and no empty table is shown.
- U16-b: Given a month with no rations, when the Report screen opens, then all 5 areas and all 5 items are shown with 0, and the not-served list says every eligible family got ration.
- U17-a: Given a 375px wide screen, when each screen opens, then the page does not scroll sideways, the menu can be scrolled sideways, and the tables scroll only inside their card.
- U18-a: Given the Families screen, when I press Tab from the top, then I reach every field and the button in order, and the focus is clearly visible.
- U18-b: Given the Stock form with an item and a quantity, when I press Enter, then the stock is added.
- U19-a: Given a screen reader, when registration fails, then the error is read with the CNIC field and the banner is announced.
- U19-b: Given any page, when I list the headings, then they go in order from h1 to h2 and never skip a level.
- U20-a: Given a phone, when I press a button with my thumb, then the button is at least 44px high.
- U21-a: Given the slip and the report, when I look for a CNIC, then every CNIC is masked.
- U22-a: Given any screen, when I read the text, then there is no short form and no computer word like `not_eligible`.
- U23-a: Given the home screen, when it opens, then I see 4 large links: Families, Stock, Distribution, Report, each with one short line.
- U23-b: Given any screen, when I look at the browser tab, then it says "Ration Desk".
- U24-a: Given the project, when I do `npm run build`, then it builds with no new package in `package.json`.

## 5. Edge cases
- A very long area name or a long family name must wrap and not push the page wide.
- A message and a success banner on the same screen: only one banner is shown, the newest.
- A phone turned sideways (about 700px) uses the wide layout.
- A month with no data still looks complete, with zeros.
- 0 stock shows as 0 with the "Low" mark, not as an empty cell.
- A zoom of 200% must not hide the button or the message.
- A slow first load shows "Loading the desk data…" once; no flashing boxes.

## 6. Not included
- Charts or graphs
- A dark mode
- Pictures, logos, icons or a web font
- Animation or moving parts
- Printing the report
- Login, users or roles
- Changing any rule of Features 1 to 4
- A new library

## 7. Questions and client answers
> The "Client's answer" column is a PROPOSED answer. Replace it with the lead's real answer, then change the criteria if the answer is different.

| Question | Client's answer |
|---|---|
| Do the volunteers use a phone or a computer at the desk? | (confirm) Both. The phone is used on distribution day. |
| Is green the right colour for the desk? | (confirm) Yes. Green for the main action, amber for review and low stock, red for a stop. |
| Do we need a logo? | (confirm) No. The app name in text is enough. |
| Should the report print on paper? | (confirm) Not in this version. The CSV file is enough. |
| Do we need English only? | (confirm) Yes, simple English, as in the brief. |

## 8. Change log
- v1 (2026-12-14): first version, from the lead's request
- v2 (2026-12-14): U15 says the "Download CSV" button is green, so the screen has exactly one main button (U6)
