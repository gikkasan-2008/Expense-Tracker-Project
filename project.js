document.addEventListener("DOMContentLoaded", function() {

let transactions = [];
// script
const form = document.getElementById("form");
const text = document.getElementById("text");
const amount = document.getElementById("amount");
const list = document.getElementById("list");
const balance = document.getElementById("balance");
const income = document.getElementById("income");
const expense = document.getElementById("expense");
const logoutBtn = document.getElementById("logoutBtn");

// Load data
function init() {
  const data = JSON.parse(localStorage.getItem("transactions")) || [];
  transactions = data;
  updateUI(); // IMPORTANT FIX ✅
}

// Add transaction
form.addEventListener("submit", function(e) {
  e.preventDefault();

  const textValue = text.value.trim();
  const amountValue = Number(amount.value);

  if (textValue === "" || amountValue === 0) {
    alert("Enter valid data");
    return;
  }

  const transaction = {
    id: Date.now(),
    text: textValue,
    amount: amountValue
  };

  transactions.push(transaction);

  updateLocalStorage();
  updateUI();

  text.value = "";
  amount.value = "";
});

// Update UI
function updateUI() {
  list.innerHTML = "";

  transactions.forEach(t => {
    const li = document.createElement("li");
    li.classList.add(t.amount < 0 ? "expense" : "income");

    li.innerHTML = `
      ${t.text}
      <span>${t.amount}</span>
      <button class="delete-btn" onclick="removeTransaction(${t.id})">X</button>
    `;

    list.appendChild(li);
  });

  updateBalance();
}

// Balance
function updateBalance() {
  const amounts = transactions.map(t => Number(t.amount));

  const total = amounts.reduce((a, b) => a + b, 0);
  const inc = amounts.filter(a => a > 0).reduce((a, b) => a + b, 0);
  const exp = amounts.filter(a => a < 0).reduce((a, b) => a + b, 0);

  balance.innerText = total.toFixed(2);
  income.innerText = inc.toFixed(2);
  expense.innerText = Math.abs(exp).toFixed(2);
}

// Remove
window.removeTransaction = function(id) {
  transactions = transactions.filter(t => t.id !== id);
  updateLocalStorage();
  updateUI();
};

// Save
function updateLocalStorage() {
  localStorage.setItem("transactions", JSON.stringify(transactions));
}

// Logout FIX ✅
if (logoutBtn) {
  logoutBtn.addEventListener("click", function() {
    window.location.href = "open.html";
  });
}

// Start
init();

});









