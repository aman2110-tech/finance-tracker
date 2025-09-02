const form = document.getElementById("expense-form");
const descInput = document.getElementById("desc");
const amountInput = document.getElementById("amount");
const categorySelect = document.getElementById("category");
const listEl = document.getElementById("expense-list");
const total = document.getElementById("total");
const average = document.getElementById("average");

let expenses = [];

// ✅ Render list (can take filtered data too)
function renderList(data = expenses) {
  listEl.innerHTML = "";

  data.forEach((expense, index) => {
    const li = document.createElement("li");
    li.innerText = `${expense.desc} - ${expense.amount} - ${expense.category}`;

    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.addEventListener("click", () => {
      // remove from main array
      const actualIndex = expenses.indexOf(expense);
      expenses.splice(actualIndex, 1);
      renderList(); // re-render full list
    });

    li.appendChild(deleteBtn);
    listEl.appendChild(li);
  });

  calculate(data); // update stats
}

// ✅ Calculate sum & average
function calculate(data = expenses) {
  let sum = 0;
  data.forEach(expense => sum += expense.amount);

  let avg = data.length > 0 ? sum / data.length : 0;

  total.innerText = `Total: ${sum}`;
  average.innerText = `Average: ${avg}`;
}

// ✅ Handle form submit
form.addEventListener("submit", (event) => {
  event.preventDefault();

  let description = descInput.value.trim();
  let amount = parseFloat(amountInput.value);
  let category = categorySelect.value;

  if (description && !isNaN(amount) && amount > 0) {
    expenses.push({ desc: description, amount, category });
    renderList();
    form.reset();
  }
});

// ✅ Filter buttons
const food = document.getElementById("filter-food");
const travel = document.getElementById("filter-travel");
const shopping = document.getElementById("filter-shopping");
const showAll = document.getElementById("show-all");

food.addEventListener("click", () => {
  let filtered = expenses.filter(expense => expense.category === "food");
  renderList(filtered);
});

travel.addEventListener("click", () => {
  let filtered = expenses.filter(expense => expense.category === "travel");
  renderList(filtered);
});

shopping.addEventListener("click", () => {
  let filtered = expenses.filter(expense => expense.category === "shopping");
  renderList(filtered);
});

showAll.addEventListener("click", () => {
  renderList();
});
