const STORAGE_KEY = "inventory_system_v1";

const currencyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

const state = {
  products: loadProducts(),
};

const elements = {
  form: document.getElementById("product-form"),
  code: document.getElementById("code"),
  description: document.getElementById("description"),
  quantity: document.getElementById("quantity"),
  price: document.getElementById("price"),
  feedback: document.getElementById("feedback"),
  tbody: document.getElementById("inventory-body"),
  summary: document.getElementById("summary"),
  clearStorage: document.getElementById("clear-storage"),
};

function loadProducts() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveProducts() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.products));
}

function setFeedback(message, type = "success") {
  elements.feedback.textContent = message;
  elements.feedback.className = `feedback ${type}`;
}

function findProductIndexByCode(code) {
  const normalized = code.trim().toUpperCase();
  return state.products.findIndex((item) => item.code.toUpperCase() === normalized);
}

// 1. Cadastrar um novo produto
function addProduct({ code, description, quantity, price }) {
  const cleanCode = code.trim().toUpperCase();
  const cleanDescription = description.trim();
  const parsedQuantity = Number(quantity);
  const parsedPrice = Number(price);

  if (!cleanCode || !cleanDescription) {
    return { ok: false, error: "Preencha código e descrição do produto." };
  }

  if (!Number.isInteger(parsedQuantity) || parsedQuantity < 0) {
    return { ok: false, error: "A quantidade deve ser um número inteiro maior ou igual a 0." };
  }

  if (!Number.isFinite(parsedPrice) || parsedPrice < 0) {
    return { ok: false, error: "O valor deve ser um número maior ou igual a 0." };
  }

  if (findProductIndexByCode(cleanCode) !== -1) {
    return { ok: false, error: `Já existe um produto com o código "${cleanCode}".` };
  }

  const newProduct = {
    code: cleanCode,
    description: cleanDescription,
    quantity: parsedQuantity,
    price: Number(parsedPrice.toFixed(2)),
  };

  state.products.push(newProduct);
  saveProducts();
  render();
  return { ok: true, message: `Produto "${cleanCode}" cadastrado com sucesso.` };
}

// 2. Alterar o valor de um produto
function updateProductPrice(code, newPriceRaw) {
  const index = findProductIndexByCode(code);
  if (index === -1) return { ok: false, error: "Produto não encontrado." };

  const normalizedInput = String(newPriceRaw).replace(",", ".").trim();
  const newPrice = Number(normalizedInput);

  if (normalizedInput === "" || !Number.isFinite(newPrice) || newPrice < 0) {
    return { ok: false, error: "Informe um valor válido maior ou igual a 0." };
  }

  state.products[index].price = Number(newPrice.toFixed(2));
  saveProducts();
  render();
  return { ok: true, message: `Valor de "${state.products[index].code}" atualizado.` };
}

// 3. Alterar a quantidade de um produto
function updateProductQuantity(code, newQuantityRaw) {
  const index = findProductIndexByCode(code);
  if (index === -1) return { ok: false, error: "Produto não encontrado." };

  const normalizedInput = String(newQuantityRaw).trim();
  const newQuantity = Number(normalizedInput);

  if (normalizedInput === "" || !Number.isInteger(newQuantity) || newQuantity < 0) {
    return { ok: false, error: "Informe uma quantidade inteira maior ou igual a 0." };
  }

  state.products[index].quantity = newQuantity;
  saveProducts();
  render();
  return { ok: true, message: `Quantidade de "${state.products[index].code}" atualizada.` };
}

// 4. Listar os produtos cadastrados e atualizar resumo
function render() {
  elements.tbody.innerHTML = "";

  if (state.products.length === 0) {
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.colSpan = 6;
    td.className = "empty-state";
    td.textContent = "Nenhum produto cadastrado no momento.";
    tr.appendChild(td);
    elements.tbody.appendChild(tr);
    elements.summary.textContent = `0 itens · Total: ${currencyFormatter.format(0)}`;
    return;
  }

  let totalUnits = 0;
  let totalValue = 0;

  for (const product of state.products) {
    const subtotal = product.quantity * product.price;
    totalUnits += product.quantity;
    totalValue += subtotal;

    const tr = document.createElement("tr");

    const codeTd = document.createElement("td");
    codeTd.textContent = product.code;

    const descTd = document.createElement("td");
    descTd.textContent = product.description;

    const qtyTd = document.createElement("td");
    qtyTd.textContent = String(product.quantity);

    const priceTd = document.createElement("td");
    priceTd.textContent = currencyFormatter.format(product.price);

    const subtotalTd = document.createElement("td");
    subtotalTd.textContent = currencyFormatter.format(subtotal);

    const actionsTd = document.createElement("td");
    const actionsDiv = document.createElement("div");
    actionsDiv.className = "row-actions";

    const editQtyBtn = document.createElement("button");
    editQtyBtn.type = "button";
    editQtyBtn.className = "btn btn-sm";
    editQtyBtn.textContent = "Qtd";
    editQtyBtn.dataset.action = "edit-qty";
    editQtyBtn.dataset.code = product.code;

    const editPriceBtn = document.createElement("button");
    editPriceBtn.type = "button";
    editPriceBtn.className = "btn btn-sm";
    editPriceBtn.textContent = "Valor";
    editPriceBtn.dataset.action = "edit-price";
    editPriceBtn.dataset.code = product.code;

    actionsDiv.append(editQtyBtn, editPriceBtn);
    actionsTd.appendChild(actionsDiv);

    tr.append(codeTd, descTd, qtyTd, priceTd, subtotalTd, actionsTd);
    elements.tbody.appendChild(tr);
  }

  elements.summary.textContent = `${totalUnits} un. em ${state.products.length} produto(s) · Total: ${currencyFormatter.format(totalValue)}`;
}

elements.form.addEventListener("submit", (event) => {
  event.preventDefault();

  const result = addProduct({
    code: elements.code.value,
    description: elements.description.value,
    quantity: elements.quantity.value,
    price: elements.price.value,
  });

  if (!result.ok) {
    setFeedback(result.error, "error");
    return;
  }

  setFeedback(result.message, "success");
  elements.form.reset();
  elements.code.focus();
});

elements.tbody.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;

  const { action, code } = button.dataset;
  const product = state.products.find((item) => item.code === code);
  if (!product) return;

  if (action === "edit-qty") {
    const input = window.prompt(`Nova quantidade para ${product.code} (${product.description}):`, String(product.quantity));
    if (input === null) return;
    const result = updateProductQuantity(code, input);
    setFeedback(result.ok ? result.message : result.error, result.ok ? "success" : "error");
  }

  if (action === "edit-price") {
    const input = window.prompt(`Novo valor unitário (R$) para ${product.code} (${product.description}):`, String(product.price));
    if (input === null) return;
    const result = updateProductPrice(code, input);
    setFeedback(result.ok ? result.message : result.error, result.ok ? "success" : "error");
  }
});

elements.clearStorage.addEventListener("click", () => {
  state.products = [];
  saveProducts();
  render();
  setFeedback("Estoque limpo.", "success");
});

render();