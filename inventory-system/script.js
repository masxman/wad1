let items = [];

// 1. Select HTML elements (DOM)
const tableBody = document.getElementById("tableBody");
const msg = document.getElementById("msg");
const count = document.getElementById("count");

// 2. FETCH API: Get data from inventory.json
function loadData() {
  fetch("inventory.json")
    .then(res => res.json())
    .then(data => {
      items = data;
      showTable();
      msg.textContent = "Loaded items using Fetch API!";
    })
    .catch(() => {
      items = [
        { name: "Laptop", qty: 10, price: 50000 },
        { name: "Mouse", qty: 3, price: 500 }
      ];
      showTable();
      msg.textContent = "Loaded backup data (use Live Server for Fetch API).";
    });
}

// 3. DOM MANIPULATION: Put items into the HTML table
function showTable() {
  tableBody.innerHTML = "";

  items.forEach((item, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td class="item-name"></td>
      <td>${item.qty}</td>
      <td>₹${item.price}</td>
      <td>
        <button class="btn btn-sm btn-primary" onclick="addQty(${index})">+1</button>
        <button class="btn btn-sm btn-danger" onclick="deleteItem(${index})">Delete</button>
      </td>
    `;
    row.querySelector(".item-name").textContent = item.name;
    tableBody.appendChild(row);
  });

  count.textContent = items.length;
}

function addQty(index) {
  items[index].qty++;
  showTable();
}

function deleteItem(index) {
  items.splice(index, 1);
  showTable();
}

// 4. EVENT HANDLING: Listen for clicks & form submit
document.getElementById("addForm").addEventListener("submit", function (e) {
  e.preventDefault(); // Stop page refresh
  const name = document.getElementById("name").value;
  const qty = Number(document.getElementById("qty").value);
  const price = Number(document.getElementById("price").value);

  items.push({ name, qty, price });
  this.reset();
  showTable();
  msg.textContent = "Added " + name + "!";
});

document.getElementById("loadBtn").addEventListener("click", loadData);
window.addEventListener("DOMContentLoaded", loadData);
