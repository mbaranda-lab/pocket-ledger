// PocketLedger - page code
// the logic is in expenses.js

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

// this storage uses the browser's localStorage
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

// show the expenses on the page (filtered and sorted)
function showExpenses() {
  showTotals();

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

// update the list when the filter or sort changes
filterBox.addEventListener("change", showExpenses);
sortBox.addEventListener("change", showExpenses);

showExpenses();