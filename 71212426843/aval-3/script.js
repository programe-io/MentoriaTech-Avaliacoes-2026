const STORAGE_KEY = "monthly_expense_tracker_v1";

const CATEGORY_COLORS = {
  "Moradia": "#2563eb",
  "Alimentação": "#16a34a",
  "Transporte": "#d97706",
  "Saúde": "#dc2626",
  "Lazer": "#9333ea",
  "Educação": "#0891b2",
  "Contas e Assinaturas": "#db2777",
  "Salário / Renda": "#15803d",
  "Outros": "#64748b"
};

let state = loadState();

// Elementos DOM
const monthPicker = document.getElementById("monthPicker");
const balanceValue = document.getElementById("balanceValue");
const balanceHint = document.getElementById("balanceHint");
const incomeValue = document.getElementById("incomeValue");
const incomeCount = document.getElementById("incomeCount");
const expenseValue = document.getElementById("expenseValue");
const expenseCount = document.getElementById("expenseCount");

const budgetForm = document.getElementById("budgetForm");
const budgetInput = document.getElementById("budgetInput");
const budgetProgressBar = document.getElementById("budgetProgressBar");
const budgetStatusText = document.getElementById("budgetStatusText");
const budgetPercentText = document.getElementById("budgetPercentText");

const transactionForm = document.getElementById("transactionForm");
const formTitle = document.getElementById("formTitle");
const cancelEditBtn = document.getElementById("cancelEditBtn");
const submitBtn = document.getElementById("submitBtn");
const editIdInput = document.getElementById("editId");
const typeInput = document.getElementById("typeInput");
const amountInput = document.getElementById("amountInput");
const categoryInput = document.getElementById("categoryInput");
const dateInput = document.getElementById("dateInput");
const descriptionInput = document.getElementById("descriptionInput");

const filterType = document.getElementById("filterType");
const filterCategory = document.getElementById("filterCategory");
const searchInput = document.getElementById("searchInput");

const transactionsBody = document.getElementById("transactionsBody");
const emptyState = document.getElementById("emptyState");

const categoryChart = document.getElementById("categoryChart");
const categoryLegend = document.getElementById("categoryLegend");
const chartTotalLabel = document.getElementById("chartTotalLabel");

const exportCsvBtn = document.getElementById("exportCsvBtn");
const exportJsonBtn = document.getElementById("exportJsonBtn");
const importJsonInput = document.getElementById("importJsonInput");
const toastEl = document.getElementById("toast");

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        transactions: Array.isArray(parsed.transactions) ? parsed.transactions : [],
        budgets: parsed.budgets && typeof parsed.budgets === "object" ? parsed.budgets : {}
      };
    }
  } catch (err) {
    console.error("Erro ao carregar dados:", err);
  }
  return { transactions: [], budgets: {} };
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 2400);
}

function formatBRL(value) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

function formatDateBR(isoDate) {
  if (!isoDate) return "";
  const [y, m, d] = isoDate.split("-");
  return `${d}/${m}/${y}`;
}

function getCurrentYearMonth() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  return `${y}-${m}`;
}

function initDates() {
  const currentYM = getCurrentYearMonth();
  monthPicker.value = currentYM;
  dateInput.value = `${currentYM}-${String(new Date().getDate()).padStart(2, "0")}`;
}

function getMonthTransactions(ym) {
  return state.transactions.filter((tx) => tx.date.startsWith(ym));
}

function getFilteredTransactions(ym) {
  const typeVal = filterType.value;
  const catVal = filterCategory.value;
  const query = searchInput.value.trim().toLowerCase();

  return getMonthTransactions(ym)
    .filter((tx) => {
      if (typeVal !== "all" && tx.type !== typeVal) return false;
      if (catVal !== "all" && tx.category !== catVal) return false;
      if (query && !tx.description.toLowerCase().includes(query)) return false;
      return true;
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

function renderSummary(ym, monthTxs) {
  const incomes = monthTxs.filter((t) => t.type === "income");
  const expenses = monthTxs.filter((t) => t.type === "expense");

  const totalIncome = incomes.reduce((acc, t) => acc + t.amount, 0);
  const totalExpense = expenses.reduce((acc, t) => acc + t.amount, 0);
  const balance = totalIncome - totalExpense;

  incomeValue.textContent = formatBRL(totalIncome);
  incomeCount.textContent = `${incomes.length} ${incomes.length === 1 ? "lançamento" : "lançamentos"}`;

  expenseValue.textContent = formatBRL(totalExpense);
  expenseCount.textContent = `${expenses.length} ${expenses.length === 1 ? "lançamento" : "lançamentos"}`;

  balanceValue.textContent = formatBRL(balance);
  balanceValue.classList.toggle("positive", balance > 0);
  balanceValue.classList.toggle("negative", balance < 0);
  balanceHint.textContent =
    balance >= 0 ? "Saldo positivo no mês" : "Despesas superaram as receitas";

  // Meta mensal
  const budget = Number(state.budgets[ym] || 0);
  budgetInput.value = budget > 0 ? budget : "";

  budgetProgressBar.classList.remove("warn", "over");

  if (budget <= 0) {
    budgetProgressBar.style.width = "0%";
    budgetStatusText.textContent = "Defina uma meta para acompanhar";
    budgetPercentText.textContent = "—";
  } else {
    const pct = (totalExpense / budget) * 100;
    const clamped = Math.min(pct, 100);
    budgetProgressBar.style.width = `${clamped}%`;
    budgetPercentText.textContent = `${pct.toFixed(0)}%`;

    if (pct > 100) {
      budgetProgressBar.classList.add("over");
      budgetStatusText.textContent = `Excedeu ${formatBRL(totalExpense - budget)} da meta`;
    } else if (pct >= 80) {
      budgetProgressBar.classList.add("warn");
      budgetStatusText.textContent = `Restam ${formatBRL(budget - totalExpense)} da meta`;
    } else {
      budgetStatusText.textContent = `Restam ${formatBRL(budget - totalExpense)} de ${formatBRL(budget)}`;
    }
  }
}

function renderChart(monthTxs) {
  const ctx = categoryChart.getContext("2d");
  const width = categoryChart.width;
  const height = categoryChart.height;
  ctx.clearRect(0, 0, width, height);
  categoryLegend.innerHTML = "";

  const expensesByCategory = {};
  let totalExpense = 0;

  for (const tx of monthTxs) {
    if (tx.type === "expense") {
      expensesByCategory[tx.category] = (expensesByCategory[tx.category] || 0) + tx.amount;
      totalExpense += tx.amount;
    }
  }

  chartTotalLabel.textContent = formatBRL(totalExpense);

  const entries = Object.entries(expensesByCategory).sort((a, b) => b[1] - a[1]);

  if (entries.length === 0 || totalExpense === 0) {
    ctx.fillStyle = "#94a3b8";
    ctx.font = "14px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Sem despesas neste mês", width / 2, height / 2);
    return;
  }

  const cx = width / 2;
  const cy = height / 2;
  const radius = Math.min(width, height) / 2 - 16;
  const innerRadius = radius * 0.56;

  let startAngle = -Math.PI / 2;

  for (const [cat, val] of entries) {
    const sliceAngle = (val / totalExpense) * Math.PI * 2;
    const color = CATEGORY_COLORS[cat] || "#64748b";

    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, radius, startAngle, startAngle + sliceAngle);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();

    startAngle += sliceAngle;

    const li = document.createElement("li");
    li.className = "legend-item";
    const pct = ((val / totalExpense) * 100).toFixed(0);
    li.innerHTML = `
      <span class="legend-left">
        <span class="legend-swatch" style="background:${color}"></span>
        <span class="legend-name" title="${escapeHtml(cat)}">${escapeHtml(cat)}</span>
      </span>
      <strong>${pct}%</strong>
    `;
    categoryLegend.appendChild(li);
  }

  // Recorte central (donut)
  ctx.beginPath();
  ctx.arc(cx, cy, innerRadius, 0, Math.PI * 2);
  ctx.fillStyle = "#ffffff";
  ctx.fill();
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderTable(filteredTxs) {
  transactionsBody.innerHTML = "";

  if (filteredTxs.length === 0) {
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");

  for (const tx of filteredTxs) {
    const tr = document.createElement("tr");
    const isIncome = tx.type === "income";
    const sign = isIncome ? "+" : "-";

    tr.innerHTML = `
      <td>${formatDateBR(tx.date)}</td>
      <td>${escapeHtml(tx.description)}</td>
      <td><span class="badge">${escapeHtml(tx.category)}</span></td>
      <td class="align-right ${isIncome ? "amount-income" : "amount-expense"}">
        ${sign} ${formatBRL(tx.amount)}
      </td>
      <td class="align-center">
        <div class="action-btns">
          <button type="button" class="btn-icon" data-edit="${tx.id}" title="Editar">Editar</button>
          <button type="button" class="btn-icon danger" data-delete="${tx.id}" title="Excluir">Excluir</button>
        </div>
      </td>
    `;
    transactionsBody.appendChild(tr);
  }
}

function render() {
  const ym = monthPicker.value || getCurrentYearMonth();
  const monthTxs = getMonthTransactions(ym);
  const filteredTxs = getFilteredTransactions(ym);

  renderSummary(ym, monthTxs);
  renderChart(monthTxs);
  renderTable(filteredTxs);
}

function resetForm() {
  editIdInput.value = "";
  formTitle.textContent = "Novo Lançamento";
  submitBtn.textContent = "Adicionar Lançamento";
  cancelEditBtn.classList.add("hidden");
  amountInput.value = "";
  descriptionInput.value = "";
  typeInput.value = "expense";
  categoryInput.value = "Alimentação";
  const ym = monthPicker.value || getCurrentYearMonth();
  dateInput.value = `${ym}-${String(new Date().getDate()).padStart(2, "0")}`;
}

transactionForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const amount = parseFloat(amountInput.value);
  const description = descriptionInput.value.trim();
  const date = dateInput.value;
  const type = typeInput.value;
  const category = categoryInput.value;

  if (!description || isNaN(amount) || amount <= 0 || !date) {
    showToast("Preencha todos os campos corretamente.");
    return;
  }

  const editingId = editIdInput.value;

  if (editingId) {
    const idx = state.transactions.findIndex((t) => t.id === editingId);
    if (idx !== -1) {
      state.transactions[idx] = {
        ...state.transactions[idx],
        type,
        amount,
        category,
        date,
        description
      };
      showToast("Lançamento atualizado.");
    }
  } else {
    state.transactions.push({
      id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random()),
      type,
      amount,
      category,
      date,
      description
    });
    showToast("Lançamento adicionado.");
  }

  saveState();

  // Ajusta o seletor de mês para acompanhar a data lançada
  const txYM = date.slice(0, 7);
  if (monthPicker.value !== txYM) {
    monthPicker.value = txYM;
  }

  resetForm();
  render();
});

cancelEditBtn.addEventListener("click", resetForm);

transactionsBody.addEventListener("click", (e) => {
  const editId = e.target.dataset.edit;
  const deleteId = e.target.dataset.delete;

  if (editId) {
    const tx = state.transactions.find((t) => t.id === editId);
    if (!tx) return;

    editIdInput.value = tx.id;
    typeInput.value = tx.type;
    amountInput.value = tx.amount;
    categoryInput.value = tx.category;
    dateInput.value = tx.date;
    descriptionInput.value = tx.description;

    formTitle.textContent = "Editar Lançamento";
    submitBtn.textContent = "Salvar Alterações";
    cancelEditBtn.classList.remove("hidden");
    descriptionInput.focus();
  }

  if (deleteId) {
    state.transactions = state.transactions.filter((t) => t.id !== deleteId);
    if (editIdInput.value === deleteId) {
      resetForm();
    }
    saveState();
    render();
    showToast("Lançamento excluído.");
  }
});

budgetForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const ym = monthPicker.value || getCurrentYearMonth();
  const val = parseFloat(budgetInput.value);

  if (isNaN(val) || val <= 0) {
    delete state.budgets[ym];
    showToast("Meta mensal removida.");
  } else {
    state.budgets[ym] = val;
    showToast("Meta mensal salva.");
  }

  saveState();
  render();
});

monthPicker.addEventListener("change", () => {
  if (!editIdInput.value && monthPicker.value) {
    dateInput.value = `${monthPicker.value}-01`;
  }
  render();
});

filterType.addEventListener("change", render);
filterCategory.addEventListener("change", render);
searchInput.addEventListener("input", render);

// Exportar CSV do mês selecionado
exportCsvBtn.addEventListener("click", () => {
  const ym = monthPicker.value || getCurrentYearMonth();
  const txs = getMonthTransactions(ym).sort((a, b) => a.date.localeCompare(b.date));

  if (txs.length === 0) {
    showToast("Não há lançamentos neste mês para exportar.");
    return;
  }

  const header = ["Data", "Tipo", "Categoria", "Descricao", "Valor"];
  const rows = txs.map((t) => [
    t.date,
    t.type === "income" ? "Receita" : "Despesa",
    t.category,
    `"${String(t.description).replace(/"/g, '""')}"`,
    t.amount.toFixed(2).replace(".", ",")
  ]);

  const csvContent = "\uFEFF" + [header.join(";"), ...rows.map((r) => r.join(";"))].join("\n");
  downloadFile(csvContent, `gastos-${ym}.csv`, "text/csv;charset=utf-8;");
  showToast("CSV exportado.");
});

// Exportar backup completo em JSON
exportJsonBtn.addEventListener("click", () => {
  const content = JSON.stringify(state, null, 2);
  downloadFile(content, `backup-gastos-${getCurrentYearMonth()}.json`, "application/json");
  showToast("Backup JSON exportado.");
});

// Importar backup JSON
importJsonInput.addEventListener("change", (e) => {
  const file = e.target.files?.[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result));
      if (!Array.isArray(parsed.transactions)) {
        throw new Error("Formato inválido");
      }
      state = {
        transactions: parsed.transactions,
        budgets: parsed.budgets && typeof parsed.budgets === "object" ? parsed.budgets : {}
      };
      saveState();
      render();
      showToast("Backup importado com sucesso.");
    } catch {
      showToast("Arquivo JSON inválido.");
    } finally {
      importJsonInput.value = "";
    }
  };
  reader.readAsText(file);
});

function downloadFile(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

initDates();
render();