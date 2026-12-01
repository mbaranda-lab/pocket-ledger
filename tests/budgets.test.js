// tests for budgets.js

const {
  validateBudget,
  getBudgets,
  setBudget,
  getBudgetStatus
} = require("../budgets.js");

// fake storage that keeps the budgets in a normal object
function makeFakeBudgetStorage(starting) {
  let data = starting || {};
  return {
    load: function () {
      return data;
    },
    save: function (budgets) {
      data = budgets;
    }
  };
}

// ---------- validateBudget ----------

test("validateBudget: a normal limit gives no error", function () {
  expect(validateBudget(100)).toBe("");
});

test("validateBudget: 0 is rejected", function () {
  expect(validateBudget(0)).toBe("Please enter a budget greater than 0.");
});

test("validateBudget: a negative limit is rejected", function () {
  expect(validateBudget(-5)).toBe("Please enter a budget greater than 0.");
});

test("validateBudget: a missing limit (NaN) is rejected", function () {
  expect(validateBudget(NaN)).toBe("Please enter a budget greater than 0.");
});

// ---------- setBudget ----------

test("setBudget: saves the budget for a category", function () {
  const storage = makeFakeBudgetStorage({});
  const error = setBudget(storage, "Food", 100);
  expect(error).toBe("");
  expect(getBudgets(storage)).toEqual({ Food: 100 });
});

test("setBudget: an invalid limit is not saved", function () {
  const storage = makeFakeBudgetStorage({});
  const error = setBudget(storage, "Food", 0);
  expect(error).toBe("Please enter a budget greater than 0.");
  expect(getBudgets(storage)).toEqual({});
});

test("setBudget: setting it again replaces the old limit", function () {
  const storage = makeFakeBudgetStorage({ Food: 100 });
  setBudget(storage, "Food", 150);
  expect(getBudgets(storage)).toEqual({ Food: 150 });
});

// ---------- getBudgetStatus ----------

test("getBudgetStatus: under budget is not over", function () {
  const result = getBudgetStatus({ Food: 100 }, { Food: 40 });
  expect(result).toEqual([
    { category: "Food", limit: 100, spent: 40, remaining: 60, over: false }
  ]);
});

test("getBudgetStatus: over budget is flagged", function () {
  const result = getBudgetStatus({ Food: 100 }, { Food: 120 });
  expect(result[0].over).toBe(true);
  expect(result[0].remaining).toBe(-20);
});

test("getBudgetStatus: spending exactly the limit is not over", function () {
  const result = getBudgetStatus({ Food: 100 }, { Food: 100 });
  expect(result[0].over).toBe(false);
  expect(result[0].remaining).toBe(0);
});

test("getBudgetStatus: a budget with no spending shows 0 spent", function () {
  const result = getBudgetStatus({ Food: 100 }, {});
  expect(result[0].spent).toBe(0);
  expect(result[0].remaining).toBe(100);
  expect(result[0].over).toBe(false);
});

test("getBudgetStatus: categories without a budget are left out", function () {
  const result = getBudgetStatus({ Food: 100 }, { Food: 10, Utilities: 500 });
  expect(result.length).toBe(1);
  expect(result[0].category).toBe("Food");
});

test("getBudgetStatus: remaining is rounded (1 - 0.7 is 0.3)", function () {
  const result = getBudgetStatus({ Food: 1 }, { Food: 0.7 });
  expect(result[0].remaining).toBe(0.3);
});

test("getBudgetStatus: no budgets gives an empty list", function () {
  expect(getBudgetStatus({}, { Food: 10 })).toEqual([]);
});