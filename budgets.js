// budgets.js
// Logic for budget limits and over-budget warnings (nothing about the page).
// The storage is passed in, same idea as expenses.js.

// check the budget limit, returns an error message or "" if it's ok
function validateBudget(limit) {
  if (isNaN(limit) || limit <= 0) {
    return "Please enter a budget greater than 0.";
  }
  return "";
}

// get all the saved budgets, like { Food: 100, Utilities: 150 }
function getBudgets(budgetStorage) {
  return budgetStorage.load();
}

// set (or change) the monthly budget for a category
// returns an error message, or "" if it worked
function setBudget(budgetStorage, category, limit) {
  var error = validateBudget(limit);
  if (error != "") {
    return error;
  }

  var budgets = budgetStorage.load();
  budgets[category] = limit;
  budgetStorage.save(budgets);
  return "";
}

// compare the budgets with how much was spent in each category
// budgets: { Food: 100 }   totals: { Food: 120 }
// only categories that have a budget are included
function getBudgetStatus(budgets, totals) {
  var result = [];
  var categories = Object.keys(budgets);

  for (var i = 0; i < categories.length; i++) {
    var category = categories[i];
    var limit = budgets[category];
    var spent = totals[category] || 0;

    result.push({
      category: category,
      limit: limit,
      spent: spent,
      remaining: Math.round((limit - spent) * 100) / 100,
      over: spent > limit
    });
  }

  return result;
}

// this lets the tests use the functions (only runs in Node, not the browser)
if (typeof module !== "undefined") {
  module.exports = {
    validateBudget: validateBudget,
    getBudgets: getBudgets,
    setBudget: setBudget,
    getBudgetStatus: getBudgetStatus
  };
}