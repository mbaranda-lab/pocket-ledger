# PocketLedger

A personal expense tracker I built for CS-319 (Fundamentals of Software Engineering).
Name: Maitri

## What it does
- Add an expense (amount, category, date, description) with error messages for bad input
- Delete an expense
- Filter the list by category and sort it by date or amount
- See the total spent and the total for each category
- Set a monthly budget for a category and get a red over-budget warning when spending goes past it
- Everything is saved in the browser, so it is still there after a refresh

## Technologies
- HTML, CSS, and plain JavaScript (no frameworks)
- Browser localStorage for saving data
- Jest for automated tests (needs Node.js)

## Prerequisites
- A web browser (I tested with Chrome)
- Node.js and npm (only needed to run the tests). I used Node v26.13.1 and npm 11.20.0.

## Installation
1. Clone the repo: `git clone https://github.com/mbaranda-lab/pocket-ledger.git`
2. Go into the folder: `cd pocket-ledger`
3. Install the test tool: `npm install`

You only need step 3 if you want to run the tests. The app itself needs no install.

## Configuration
None needed.

## Running the app
Open `index.html` in your browser (double-click it, or run `start index.html` in Git Bash from the pocket-ledger folder).
You should see the PocketLedger page with an Add Expense form and a list that says "No expenses yet."

## Running the automated tests
Run this from the pocket-ledger folder (the one with package.json):

`npm test`

You should see 4 test suites and 39 tests pass.

## Trying the features
1. Add a few expenses in different categories (for example Food and Transportation).
2. Try Add Expense with a field empty. An error message shows and nothing is added.
3. Use the Show and Sort by dropdowns above the list to filter and sort.
4. Look at the Totals section. It shows the total spent and the total for each category.
5. Under Budgets, pick a category, enter a limit lower than what you spent, and click Set Budget. That category turns red and says OVER BUDGET.
6. Click Delete next to an expense. The list, totals, and budgets update.
7. Refresh the page. Everything should still be there.

## Project structure
- `index.html` - the page
- `script.js` - code for the page only (showing things, clicking buttons)
- `expenses.js` - logic for expenses (validation, add, delete, totals, filter and sort)
- `budgets.js` - logic for budgets and over-budget status
- `tests/` - the automated tests

The logic files have no browser code in them. They get the storage passed in, so the tests can use a fake storage.

## Known limitations
- Expenses can't be edited yet.
- There is no monthly summary page.
- Data is stored only in this browser, so a different browser or computer won't see it.