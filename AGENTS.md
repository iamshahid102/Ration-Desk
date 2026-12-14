# AGENTS.md: rules for AI in this project

## 1. About the project
Ration Desk is a web app for a welfare desk in Karachi that gives free monthly ration to families in need.
Volunteers register families, add stock and give ration. A supervisor checks difficult cases.
The app must stop double ration, warn about low stock and show a monthly report.

## 2. Tech and folders
- Next.js (App Router) with TypeScript. Tests with Vitest.
- `lib/`: business rules only (checks, calculations, data). No React, no localStorage, no database code.
- `app/`: pages and screen code only. Pages call functions from `lib/` and save the data in the browser.
- `tests/`: automated tests, one file for each feature, for example `tests/01-families.test.ts`. Keep `tests/setup.test.ts`.
- `specs/`: one folder for each feature with `spec.md`, `plan.md` and `tasks.md`. Never edit `specs/_templates/` or `specs/_example-library-loans/`.
- `CLIENT-BRIEF.md` is the client's text. Never edit it.

## 3. Commands
- Install: `npm install`
- Run the app: `npm run dev`, then open http://localhost:3000
- Run tests: `npm test`
- Check the build: `npm run build`

## 4. How we work
- Read this file, then the feature's `spec.md`, `plan.md` and `tasks.md`, before you start any task.
- Order for every feature: spec, then plan and tasks, then tests (they must fail first), then code.
- Do only the one task you are asked to do. Then stop and tell me how to check it.
- Do not add anything the spec does not say. If a rule is missing or unclear, ask me. Do not guess.
- If a rule changes, change the spec first, then the plan and tasks, then the tests, then the code.

## 5. Code rules
- Keep all business rules in `lib/ration-desk.ts`. Pages never contain rules.
- Each desk keeps its own data. No global variables for families, stock or slips.
- Every action returns a result (`{ ok: true, ... }` or `{ ok: false, error: "..." }`). It never shows anything on the screen and never throws for bad input.
- Write small functions with clear names. Add a short comment with the rule number (like `// R18`) next to the code that applies it.
- Do not install a new library or change `package.json` without asking me.
- Error messages are in clear, simple English.

## 6. Testing rules
- Every acceptance criterion has its own test. The test name starts with its ID, like `R8-a: ...`.
- Write the tests first and run them. New tests must fail before the code exists.
- Never delete a test, never add `.skip` or `.only`, and never change an expected answer just to make a test pass. If a test looks wrong, tell me and fix the spec first.
- Test the limits: exactly at the limit, just below it and just above it.
- A refused action must be tested to change nothing (no data saved, no stock changed, no slip number used).

## 7. Git rules
- Never commit to `main`. One branch for each feature (for example `feature/01-families`).
- Everything goes into `main` through a pull request.
- Commit after every task, with a short clear message (for example `Task 2: register checks for name, CNIC and phone`).
- Commit order on a feature branch: spec, plan and tasks, tests, code.
- Do not run `git push`, `git reset --hard` or `git rebase` unless I ask.

## 8. Safety and data
- Made-up data only. Never use a real name, CNIC or phone number, because the repository is public.
- Never show a full CNIC on a screen. Always show it masked, like `42101-*******-1`.
- No secrets, passwords or `.env.local` files on GitHub. Secrets go only in `.env.local` and in Vercel settings.
- Ask me before you delete a file, install a package or run a command you cannot explain in one line.
- Never change files outside the task. If you did, tell me which ones.

## 9. A task is done when
- The tests for the task pass, and no older test turned red (`npm test`).
- `npm run build` passes.
- The task is ticked `[x]` in `tasks.md`.
- The code, spec, plan and tasks still agree with each other.
- The changes are committed on the feature branch.

## 10. Function names (do not change)
The lead's tests use these. They are written in `lib/ration-desk.ts`.
- Keep every name, input and output in `lib/ration-desk.ts`. Build the insides only.
- `lib/ration-desk.ts` holds the rules only. No React, no localStorage, no database code in it.
- If a change card adds a new input, add it to `lib/ration-desk.ts` and to this list.
