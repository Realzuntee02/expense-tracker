let descriptionInput = document.getElementById("descriptionInput");
let amountInput = document.getElementById("amountInput");
let dateInput = document.getElementById("dateInput");
let categoryInput = document.getElementById("categoryInput");
let addBtn = document.getElementById("addBtn");
let expenseList = document.getElementById("expenseList");
let totalEl = document.getElementById("total");
let filterCategory = document.getElementById("filterCategory");

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

if (filterCategory) {
  filterCategory.onchange = function () {
    renderExpenses();
  };
}

function renderExpenses() {

  expenseList.innerHTML = "";

  let total = 0;

  let selectedCategory = filterCategory ? filterCategory.value : "All";

  let filteredExpenses = selectedCategory === "All"
    ? expenses
    : expenses.filter(expense =>
        expense.category === selectedCategory
      );

  for (let i = 0; i < filteredExpenses.length; i++) {

    total += filteredExpenses[i].amount;

    expenseList.innerHTML += `
      <div class="expense">
        <div>
          <strong>${filteredExpenses[i].description}</strong><br>
          ₦${filteredExpenses[i].amount} | ${filteredExpenses[i].category} | ${filteredExpenses[i].date}
        </div>
        <button class="deleteBtn" onclick="deleteExpense(${expenses.indexOf(filteredExpenses[i])})">Delete</button>
      </div>
    `;
  }

  totalEl.textContent = total;
}
addBtn.onclick = function () {

  let description = descriptionInput.value.trim();
  let amount = Number(amountInput.value);
  let date = dateInput.value;
  let category = categoryInput.value;
  if (filterCategory) {
  filterCategory.onchange = function () {
    renderExpenses();
  };
}

  if (description === "" || amount <= 0 || date === "" || category === "") {
    alert("Please fill all fields correctly.");
    return;
  }

  let expense = {
    description: description,
    amount: amount,
    date: date,
    category: category
  };

  expenses.push(expense);

  saveData();
  renderExpenses();
  clearInputs();
};

  
function deleteExpense(index) {
  expenses.splice(index, 1);
  saveData();
  renderExpenses();
}

function saveData() {
  localStorage.setItem("expenses", JSON.stringify(expenses));
}

function clearInputs() {
  descriptionInput.value = "";
  amountInput.value = "";
  dateInput.value = "";
  categoryInput.value = "";
}