// tests for filtering and sorting in expenses.js

const { getVisibleExpenses } = require("../expenses.js");

// fake storage that keeps the expenses in a normal array
function makeFakeStorage(startingExpenses) {
  let data = startingExpenses || [];
  return {
    load: function () {
      return data;
    },
    save: function (expenses) {
      data = expenses;
    }
  };
}

// 3 expenses to use in the tests
function makeSampleStorage() {
  return makeFakeStorage([
    { amount: 5, category: "Food", date: "2026-11-03", description: "a" },
    { amount: 40, category: "Utilities", date: "2026-11-01", description: "b" },
    { amount: 7.5, category: "Food", date: "2026-11-02", description: "c" }
  ]);
}

// get just the descriptions so the tests are easy to read
function descriptions(list) {
  return list.map(function (item) {
    return item.expense.description;
  });
}

test("All gives every expense in the order they were added", function () {
  const list = getVisibleExpenses(makeSampleStorage(), "All", "added");
  expect(descriptions(list)).toEqual(["a", "b", "c"]);
});

test("filtering by Food only gives the Food expenses", function () {
  const list = getVisibleExpenses(makeSampleStorage(), "Food", "added");
  expect(descriptions(list)).toEqual(["a", "c"]);
});

test("filtering by a category with no expenses gives an empty list", function () {
  const list = getVisibleExpenses(makeSampleStorage(), "Entertainment", "added");
  expect(list).toEqual([]);
});

test("filtering keeps each expense's original position", function () {
  const list = getVisibleExpenses(makeSampleStorage(), "Food", "added");
  expect(list.map(function (item) { return item.index; })).toEqual([0, 2]);
});

test("sort by amount, highest first", function () {
  const list = getVisibleExpenses(makeSampleStorage(), "All", "amount-high");
  expect(descriptions(list)).toEqual(["b", "c", "a"]);
});

test("sort by amount, lowest first", function () {
  const list = getVisibleExpenses(makeSampleStorage(), "All", "amount-low");
  expect(descriptions(list)).toEqual(["a", "c", "b"]);
});

test("sort by date, newest first", function () {
  const list = getVisibleExpenses(makeSampleStorage(), "All", "date-newest");
  expect(descriptions(list)).toEqual(["a", "c", "b"]);
});

test("sort by date, oldest first", function () {
  const list = getVisibleExpenses(makeSampleStorage(), "All", "date-oldest");
  expect(descriptions(list)).toEqual(["b", "c", "a"]);
});

test("sorting does not change the saved order", function () {
  const storage = makeSampleStorage();
  getVisibleExpenses(storage, "All", "amount-high");
  expect(descriptions(
    storage.load().map(function (e) { return { expense: e }; })
  )).toEqual(["a", "b", "c"]);
});

test("an unknown sort option keeps the original order", function () {
  const list = getVisibleExpenses(makeSampleStorage(), "All", "banana");
  expect(descriptions(list)).toEqual(["a", "b", "c"]);
});