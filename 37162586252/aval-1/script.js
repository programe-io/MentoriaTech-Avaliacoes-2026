const KEY = "inventory_v1";
let items = JSON.parse(localStorage.getItem(KEY) || "[]");
let query = "";

const form = document.getElementById("stock-form");
const tbody = document.getElementById("stock-body");
const searchInput = document.getElementById("search");

function persist() {
  localStorage.setItem(KEY, JSON.stringify(items));
  render();
}

function render() {
  const q = query.trim().toLowerCase();
  const visible = items.filter(
    (i) => i.name.toLowerCase().includes(q) || i.sku.toLowerCase().includes(q)
  );

  tbody.innerHTML = visible
    .map((item) => {
      const isLow = item.quantity <= item.minStock;
      return `
        <tr data-id="${item.id}" class="${isLow ? "low-stock" : ""}">
          <td>${item.sku}</td>
          <td>${item.name} ${isLow ? "(Baixo)" : ""}</td>
          <td>${item.quantity}</td>
          <td>${item.minStock}</td>
          <td>
            <button type="button" class="inc">+1</button>
            <button type="button" class="dec">-1</button>
            <button type="button" class="del">Remover</button>
          </td>
        </tr>`;
    })
    .join("");
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const sku = document.getElementById("sku").value.trim();
  const name = document.getElementById("name").value.trim();
  const quantity = Number(document.getElementById("qty").value);
  const minStock = Number(document.getElementById("min-qty").value);

  const existing = items.find((i) => i.sku.toLowerCase() === sku.toLowerCase());
  if (existing) {
    existing.name = name;
    existing.quantity = quantity;
    existing.minStock = minStock;
  } else {
    items.push({ id: crypto.randomUUID(), sku, name, quantity, minStock });
  }

  form.reset();
  document.getElementById("min-qty").value = 5;
  persist();
});

tbody.addEventListener("click", (e) => {
  const tr = e.target.closest("tr");
  if (!tr) return;
  const item = items.find((i) => i.id === tr.dataset.id);
  if (!item) return;

  if (e.target.classList.contains("inc")) {
    item.quantity += 1;
    persist();
  } else if (e.target.classList.contains("dec")) {
    item.quantity = Math.max(0, item.quantity - 1);
    persist();
  } else if (e.target.classList.contains("del")) {
    items = items.filter((i) => i.id !== item.id);
    persist();
  }
});

searchInput.addEventListener("input", (e) => {
  query = e.target.value;
  render();
});

render();