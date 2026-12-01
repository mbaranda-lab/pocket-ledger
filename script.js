// PocketLedger - page code
// the logic is in expenses.js and budgets.js

// get the stuff from the page
var form = document.getElementById("expenseForm");
var amountBox = document.getElementById("amount");
var categoryBox = document.getElementById("category");
var dateBox = document.getElementById("date");
var descBox = document.getElementById("description");
var errorMsg = document.getElementById("errorMsg");
var expenseList = document.getElementById("expenseList");
var totalSpent = document.getElementById("totalSpent");
var categoryTotals = document.getElementById("categoryTotals");
var filterBox = document.getElementById("filterCategory");
var sortBox = document.getElementById("sortBy");
var budgetForm = document.getElementById("budgetForm");
var budgetCategoryBox = document.getElementById("budgetCategory");
var budgetLimitBox = document.getElementById("budgetLimit");
var budgetError = document.getElementById("budgetError");
var budgetList = document.getElementById("budgetList");

// this storage uses the browser's localStorage (for expenses)
var storage = {
  load: function () {
    var saved = localStorage.getItem("expenses");
    if (saved == null) {
      return [];
    }
    return JSON.parse(saved);
  },
  save: function (expenses) {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }
};

// same idea, but for the budgets
var budgetStorage = {
  load: function () {
    var saved = localStorage.getItem("budgets");
    if (saved == null) {
      return {};
    }
    return JSON.parse(saved);
  },
  save: function (budgets) {
    localStorage.setItem("budgets", JSON.stringify(budgets));
  }
};

// show the total spent and the total for each category
function showTotals() {
  totalSpent.textContent = "Total spent: $" + getTotalSpent(storage).toFixed(2);

  var totals = getCategoryTotals(storage);
  var categories = Object.keys(totals);
  categoryTotals.innerHTML = "";

  if (categories.length == 0) {
    categoryTotals.innerHTML = "<li>No totals yet.</li>";
    return;
  }

  for (var i = 0; i < categories.length; i++) {
    var item = document.createElement("li");
    item.textContent = categories[i] + ": $" + totals[categories[i]].toFixed(2);
    categoryTotals.appendChild(item);
  }
}

// show each budget and warn if it's over
function showBudgets() {
  var status = getBudgetStatus(
    getBudgets(budgetStorage),
    getCategoryTotals(storage)
  );
  budgetList.innerHTML = "";

  if (status.length == 0) {
    budgetList.innerHTML = "<li>No budgets set yet.</li>";
    return;
  }

  for (var i = 0; i < status.length; i++) {
    var item = document.createElement("li");
    var text = status[i].category + ": $" + status[i].spent.toFixed(2) +
      " of $" + status[i].limit.toFixed(2);

    if (status[i].over) {
      text = text + " - OVER BUDGET by $" +
        Math.abs(status[i].remaining).toFixed(2);
      item.style.color = "red";
      item.style.fontWeight = "bold";
    } else {
      text = text + " ($" + status[i].remaining.toFixed(2) + " left)";
    }

    item.textContent = text;
    budgetList.appendChild(item);
  }
}

// show the expenses on the page (filtered and sorted)
function showExpenses() {
  showTotals();
  showBudgets();

  var allExpenses = getExpenses(storage);
  var visible = getVisibleExpenses(storage, filterBox.value, sortBox.value);
  expenseList.innerHTML = "";

  if (allExpenses.length == 0) {
    expenseList.innerHTML = "<li>No expenses yet.</li>";
    return;
  }

  if (visible.length == 0) {
    expenseList.innerHTML = "<li>No expenses in this category.</li>";
    return;
  }

  for (var i = 0; i < visible.length; i++) {
    var expense = visible[i].expense;
    var item = document.createElement("li");
    item.textContent = "$" + expense.amount.toFixed(2) + " - " +
      expense.category + " - " + expense.date + " - " +
      expense.description + " ";

    // delete button (uses the original position, so the right one is deleted)
    var deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.setAttribute("data-index", visible[i].index);
    deleteBtn.addEventListener("click", function () {
      var index = parseInt(this.getAttribute("data-index"));
      deleteExpense(storage, index);
      showExpenses();
    });

    item.appendChild(deleteBtn);
    expenseList.appendChild(item);
  }
}

// runs when the user clicks Add Expense
form.addEventListener("submit", function (event) {
  event.preventDefault();
  errorMsg.textContent = "";

  var amount = parseFloat(amountBox.value);
  var category = categoryBox.value;
  var date = dateBox.value;
  var description = descBox.value.trim();

  var error = validateExpense(amount, date, description);
  if (error != "") {
    errorMsg.textContent = error;
    return;
  }

  addExpense(storage, {
    amount: amount,
    category: category,
    date: date,
    description: description
  });

  form.reset();
  showExpenses();
});

// runs when the user clicks Set Budget
budgetForm.addEventListener("submit", function (event) {
  event.preventDefault();
  budgetError.textContent = "";

  var limit = parseFloat(budgetLimitBox.value);
  var error = setBudget(budgetStorage, budgetCategoryBox.value, limit);

  if (error != "") {
    budgetError.textContent = error;
    return;
  }

  budgetForm.reset();
  showBudgets();
});

// update the list when the filter or sort changes
filterBox.addEventListener("change", showExpenses);
sortBox.addEventListener("change", showExpenses);

showExpenses();