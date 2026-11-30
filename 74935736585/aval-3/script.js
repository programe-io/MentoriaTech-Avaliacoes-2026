const STORAGE_KEY = "imc_records_v1";

const dateTimeFormatter = new Intl.DateTimeFormat("pt-BR", {
  dateStyle: "short",
  timeStyle: "short",
});

const state = {
  records: loadRecords(),
};

const elements = {
  form: document.getElementById("imc-form"),
  name: document.getElementById("patient-name"),
  weight: document.getElementById("weight"),
  height: document.getElementById("height"),
  feedback: document.getElementById("feedback"),
  resultSection: document.getElementById("result-section"),
  resultTitle: document.getElementById("result-title"),
  categoryBadge: document.getElementById("category-badge"),
  imcValue: document.getElementById("imc-value"),
  biometricsValue: document.getElementById("biometrics-value"),
  idealWeightRange: document.getElementById("ideal-weight-range"),
  clinicalInfo: document.getElementById("clinical-info"),
  historyBody: document.getElementById("history-body"),
  historyCount: document.getElementById("history-count"),
  clearHistory: document.getElementById("clear-history"),
};

function loadRecords() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveRecords() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.records));
}

function setFeedback(message, type = "success") {
  elements.feedback.textContent = message;
  elements.feedback.className = `feedback ${type}`;
}

function parseDecimal(rawValue) {
  const normalized = String(rawValue ?? "").replace(",", ".").trim();
  if (normalized === "") return NaN;
  return Number(normalized);
}

function validatePatientInput({ name, weight, height }) {
  const cleanName = String(name ?? "").trim();
  if (cleanName.length < 2) {
    return { valid: false, error: "Informe o nome completo ou válido do paciente." };
  }

  const parsedWeight = parseDecimal(weight);
  if (!Number.isFinite(parsedWeight) || parsedWeight <= 0 || parsedWeight > 500) {
    return { valid: false, error: "Informe um peso válido em kg (maior que 0 e até 500 kg)." };
  }

  const parsedHeight = parseDecimal(height);
  if (!Number.isFinite(parsedHeight) || parsedHeight <= 0 || parsedHeight > 3) {
    return { valid: false, error: "Informe uma altura válida em metros (ex: 1.70, até 3,00 m)." };
  }

  return {
    valid: true,
    data: {
      name: cleanName,
      weight: Number(parsedWeight.toFixed(2)),
      height: Number(parsedHeight.toFixed(2)),
    },
  };
}

function classifyImc(imc) {
  if (imc < 18.5) {
    return {
      label: "Abaixo do peso",
      tone: "tone-info",
      info: "IMC abaixo de 18,5 indica baixo peso. Vale investigar alimentação, ingestão calórica e possíveis causas clínicas com um profissional de saúde.",
    };
  }
  if (imc < 25) {
    return {
      label: "Peso adequado",
      tone: "tone-success",
      info: "IMC entre 18,5 e 24,9 situa-se na faixa de referência associada a menor risco metabólico geral, considerando composição corporal e hábitos.",
    };
  }
  if (imc < 30) {
    return {
      label: "Sobrepeso",
      tone: "tone-warning",
      info: "IMC entre 25,0 e 29,9 indica sobrepeso. Ajustes graduais na rotina alimentar e na prática de atividade física ajudam na prevenção de alterações metabólicas.",
    };
  }
  if (imc < 35) {
    return {
      label: "Obesidade grau I",
      tone: "tone-danger",
      info: "IMC entre 30,0 e 34,9 corresponde à obesidade grau I. Recomenda-se acompanhamento médico e nutricional para avaliar riscos e plano de cuidado.",
    };
  }
  if (imc < 40) {
    return {
      label: "Obesidade grau II",
      tone: "tone-danger",
      info: "IMC entre 35,0 e 39,9 corresponde à obesidade grau II. O acompanhamento multiprofissional é importante para monitorar comorbidades e metas de saúde.",
    };
  }
  return {
    label: "Obesidade grau III",
    tone: "tone-danger",
    info: "IMC igual ou superior a 40,0 corresponde à obesidade grau III. Procure avaliação médica especializada para acompanhamento contínuo e seguro.",
  };
}

function calculateImcRecord({ name, weight, height }) {
  const imc = Number((weight / (height * height)).toFixed(1));
  const minHealthyWeight = Number((18.5 * height * height).toFixed(1));
  const maxHealthyWeight = Number((24.9 * height * height).toFixed(1));
  const classification = classifyImc(imc);

  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    name,
    weight,
    height,
    imc,
    category: classification.label,
    tone: classification.tone,
    info: classification.info,
    minHealthyWeight,
    maxHealthyWeight,
    createdAt: new Date().toISOString(),
  };
}

function renderResult(record) {
  elements.resultSection.hidden = false;
  elements.resultTitle.textContent = record.name;
  elements.categoryBadge.textContent = record.category;
  elements.categoryBadge.className = `badge ${record.tone}`;

  elements.imcValue.textContent = String(record.imc).replace(".", ",");
  elements.biometricsValue.textContent = `${String(record.weight).replace(".", ",")} kg · ${String(record.height).replace(".", ",")} m`;
  elements.idealWeightRange.textContent = `${String(record.minHealthyWeight).replace(".", ",")} kg – ${String(record.maxHealthyWeight).replace(".", ",")} kg`;
  elements.clinicalInfo.textContent = record.info;
}

function renderHistory() {
  elements.historyBody.innerHTML = "";
  elements.historyCount.textContent = `${state.records.length} registro(s)`;

  if (state.records.length === 0) {
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.colSpan = 6;
    td.className = "empty-state";
    td.textContent = "Nenhuma avaliação registrada ainda.";
    tr.appendChild(td);
    elements.historyBody.appendChild(tr);
    return;
  }

  for (const record of state.records) {
    const tr = document.createElement("tr");

    const nameTd = document.createElement("td");
    nameTd.textContent = record.name;

    const weightTd = document.createElement("td");
    weightTd.textContent = `${String(record.weight).replace(".", ",")} kg`;

    const heightTd = document.createElement("td");
    heightTd.textContent = `${String(record.height).replace(".", ",")} m`;

    const imcTd = document.createElement("td");
    imcTd.textContent = String(record.imc).replace(".", ",");

    const categoryTd = document.createElement("td");
    const badge = document.createElement("span");
    badge.className = `badge ${record.tone}`;
    badge.textContent = record.category;
    categoryTd.appendChild(badge);

    const dateTd = document.createElement("td");
    dateTd.textContent = dateTimeFormatter.format(new Date(record.createdAt));

    tr.append(nameTd, weightTd, heightTd, imcTd, categoryTd, dateTd);
    elements.historyBody.appendChild(tr);
  }
}

elements.form.addEventListener("submit", (event) => {
  event.preventDefault();

  const validation = validatePatientInput({
    name: elements.name.value,
    weight: elements.weight.value,
    height: elements.height.value,
  });

  if (!validation.valid) {
    setFeedback(validation.error, "error");
    return;
  }

  const record = calculateImcRecord(validation.data);
  state.records.unshift(record);
  saveRecords();

  renderResult(record);
  renderHistory();
  setFeedback(`IMC calculado para ${record.name}.`, "success");
});

elements.clearHistory.addEventListener("click", () => {
  state.records = [];
  saveRecords();
  elements.resultSection.hidden = true;
  renderHistory();
  setFeedback("Histórico de avaliações limpo.", "success");
});

renderHistory();