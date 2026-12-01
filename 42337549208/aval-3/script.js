const CHAVE_STORAGE = "anamnese_imc_avaliacao_v1";
let fichas = JSON.parse(localStorage.getItem(CHAVE_STORAGE)) || [];

const formAnamnese = document.getElementById("form-anamnese");
const resultadoBox = document.getElementById("resultado-imc");
const listaFichas = document.getElementById("lista-fichas");
const btnLimparHistorico = document.getElementById("btn-limpar-historico");

function lerNumero(valor) {
  const convertido = parseFloat(String(valor).replace(",", ".").trim());
  return Number.isFinite(convertido) ? convertido : NaN;
}

function calcularIMC(peso, altura) {
  const alturaMetros = altura > 3 ? altura / 100 : altura;
  if (peso <= 0 || alturaMetros <= 0 || isNaN(peso) || isNaN(alturaMetros)) {
    return null;
  }
  return Number((peso / (alturaMetros * alturaMetros)).toFixed(2));
}

function classificarIMC(imc) {
  if (imc < 18.5) return { classificacao: "Abaixo do peso", classe: "imc-baixo" };
  if (imc < 25) return { classificacao: "Peso normal", classe: "imc-normal" };
  if (imc < 30) return { classificacao: "Sobrepeso", classe: "imc-sobrepeso" };
  if (imc < 35) return { classificacao: "Obesidade grau I", classe: "imc-obesidade" };
  if (imc < 40) return { classificacao: "Obesidade grau II", classe: "imc-obesidade" };
  return { classificacao: "Obesidade grau III", classe: "imc-obesidade" };
}

function salvarStorage() {
  localStorage.setItem(CHAVE_STORAGE, JSON.stringify(fichas));
}

function exibirDestaque(ficha) {
  const info = classificarIMC(ficha.imc);
  resultadoBox.innerHTML = `
    <div class="card-destaque ${info.classe}">
      <strong>${ficha.nome} · ${ficha.idade} anos</strong>
      <p>IMC: <strong>${ficha.imc.toFixed(2)}</strong> — <span>${info.classificacao}</span></p>
      <p>Objetivo: ${ficha.objetivo}</p>
      <p>Observações: ${ficha.observacoes || "Nenhuma observação registrada."}</p>
    </div>
  `;
}

function removerFicha(id) {
  fichas = fichas.filter((item) => item.id !== id);
  salvarStorage();
  renderizarLista();
}

function renderizarLista() {
  listaFichas.innerHTML = "";

  if (fichas.length === 0) {
    listaFichas.innerHTML = `<p class="vazio">Nenhuma ficha salva ainda.</p>`;
    return;
  }

  fichas.forEach((ficha) => {
    const info = classificarIMC(ficha.imc);
    const item = document.createElement("article");
    item.className = "ficha-card";
    item.innerHTML = `
      <div>
        <strong>${ficha.nome}</strong> (${ficha.idade} anos) · <span>${ficha.objetivo}</span>
        <div>IMC: <strong>${ficha.imc.toFixed(2)}</strong> — ${info.classificacao}</div>
        <small>${ficha.observacoes || "Sem observações"}</small>
      </div>
      <button type="button" class="btn-excluir" onclick="removerFicha(${ficha.id})">Excluir</button>
    `;
    listaFichas.appendChild(item);
  });
}

formAnamnese.addEventListener("submit", (event) => {
  event.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const idade = parseInt(document.getElementById("idade").value, 10);
  const objetivo = document.getElementById("objetivo").value;
  const peso = lerNumero(document.getElementById("peso").value);
  const altura = lerNumero(document.getElementById("altura").value);
  const observacoes = document.getElementById("observacoes").value.trim();

  const imc = calcularIMC(peso, altura);
  if (!nome || isNaN(idade) || imc === null) {
    resultadoBox.innerHTML = `<p class="vazio">Verifique nome, idade, peso e altura válidos.</p>`;
    return;
  }

  const novaFicha = {
    id: Date.now(),
    nome,
    idade,
    objetivo,
    peso,
    altura,
    imc,
    observacoes,
  };

  fichas.unshift(novaFicha);
  salvarStorage();
  exibirDestaque(novaFicha);
  renderizarLista();
  formAnamnese.reset();
});

btnLimparHistorico.addEventListener("click", () => {
  fichas = [];
  salvarStorage();
  renderizarLista();
  resultadoBox.innerHTML = `<p class="vazio">Histórico limpo. Preencha uma nova ficha de anamnese.</p>`;
});

renderizarLista();
if (fichas.length > 0) {
  exibirDestaque(fichas[0]);
}