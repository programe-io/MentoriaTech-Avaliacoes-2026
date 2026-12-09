const STORAGE_KEY = "calculadora_imc_pessoas_v1";

const initialPessoas = [
  {
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    nome: "Francisco",
    idade: 30,
    altura: 1.7,
    peso: 65
  }
];

const form = document.getElementById("imc-form");
const nomeInput = document.getElementById("nome");
const idadeInput = document.getElementById("idade");
const alturaInput = document.getElementById("altura");
const pesoInput = document.getElementById("peso");
const errorMsg = document.getElementById("error-msg");
const tbody = document.getElementById("pessoas-tbody");

function parseDecimal(value) {
  const normalized = String(value).trim().replace(",", ".");
  return Number(normalized);
}

function formatPtDecimal(num, decimals = 1) {
  return num.toFixed(decimals).replace(".", ",");
}

function calcularIMC(peso, altura) {
  return peso / (altura * altura);
}

function classificarIMC(imc) {
  if (imc < 18.5) {
    return { label: "Abaixo do peso", badgeClass: "badge-baixo" };
  }
  if (imc < 25) {
    return { label: "Peso normal", badgeClass: "badge-normal" };
  }
  if (imc < 30) {
    return { label: "Sobrepeso", badgeClass: "badge-sobrepeso" };
  }
  return { label: "Obesidade", badgeClass: "badge-obesidade" };
}

function carregarPessoas() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initialPessoas));
      return [...initialPessoas];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [...initialPessoas];
  } catch {
    return [...initialPessoas];
  }
}

function salvarPessoas(lista) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(lista));
}

let pessoas = carregarPessoas();

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function renderTabela() {
  tbody.innerHTML = "";

  if (pessoas.length === 0) {
    const tr = document.createElement("tr");
    tr.innerHTML = `<td colspan="7" class="empty-state">Nenhuma pessoa cadastrada ainda.</td>`;
    tbody.appendChild(tr);
    return;
  }

  pessoas.forEach((pessoa) => {
    const imc = calcularIMC(pessoa.peso, pessoa.altura);
    const classificacao = classificarIMC(imc);

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${escapeHtml(pessoa.nome)}</td>
      <td>${pessoa.idade}</td>
      <td>${formatPtDecimal(pessoa.altura, 2)} m</td>
      <td>${formatPtDecimal(pessoa.peso, 1)} kg</td>
      <td>${formatPtDecimal(imc, 1)}</td>
      <td><span class="badge ${classificacao.badgeClass}">${classificacao.label}</span></td>
      <td>
        <button
          type="button"
          class="btn-delete"
          data-id="${pessoa.id}"
          aria-label="Excluir ${escapeHtml(pessoa.nome)}"
        >
          Excluir
        </button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  errorMsg.textContent = "";

  const nome = nomeInput.value.trim();
  const idade = Number(idadeInput.value);
  const altura = parseDecimal(alturaInput.value);
  const peso = parseDecimal(pesoInput.value);

  if (!nome) {
    errorMsg.textContent = "Informe o nome.";
    nomeInput.focus();
    return;
  }

  if (!Number.isFinite(idade) || idade <= 0 || idade > 130) {
    errorMsg.textContent = "Informe uma idade válida.";
    idadeInput.focus();
    return;
  }

  if (!Number.isFinite(altura) || altura <= 0.3 || altura > 2.6) {
    errorMsg.textContent = "Informe uma altura válida em metros (ex.: 1.75).";
    alturaInput.focus();
    return;
  }

  if (!Number.isFinite(peso) || peso <= 1 || peso > 500) {
    errorMsg.textContent = "Informe um peso válido em kg (ex.: 70).";
    pesoInput.focus();
    return;
  }

  const novaPessoa = {
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random()),
    nome,
    idade,
    altura,
    peso
  };

  pessoas.push(novaPessoa);
  salvarPessoas(pessoas);
  renderTabela();

  form.reset();
  nomeInput.focus();
});

tbody.addEventListener("click", (event) => {
  const btn = event.target.closest(".btn-delete");
  if (!btn) return;

  const id = btn.getAttribute("data-id");
  pessoas = pessoas.filter((p) => p.id !== id);
  salvarPessoas(pessoas);
  renderTabela();
});

renderTabela();