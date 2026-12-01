const CHAVE_TAREFAS = "projeto_gerenciamento_tarefas";

const ROTULOS_PRIORIDADE = {
  1: "1 - Alta",
  2: "2 - Média",
  3: "3 - Baixa"
};

const formTarefa = document.querySelector("#form-tarefa");
const inputTitulo = document.querySelector("#titulo");
const selectPrioridade = document.querySelector("#prioridade");
const mensagemErro = document.querySelector("#mensagem-erro");
const corpoTabela = document.querySelector("#corpo-tabela");

let tarefas = carregarTarefas();
let codigoAtual = obterMaiorCodigo(tarefas);

function obterMaiorCodigo(lista) {
  if (!Array.isArray(lista) || lista.length === 0) return 0;
  return lista.reduce((maior, item) => (item.codigo > maior ? item.codigo : maior), 0);
}

function gerarCodigo() {
  return ++codigoAtual;
}

function salvarTarefas() {
  localStorage.setItem(CHAVE_TAREFAS, JSON.stringify(tarefas));
}

function carregarTarefas() {
  const dados = localStorage.getItem(CHAVE_TAREFAS);
  if (!dados) return [];
  try {
    return JSON.parse(dados);
  } catch {
    return [];
  }
}

function mostrarErro(texto) {
  mensagemErro.textContent = texto;
  mensagemErro.hidden = false;
}

function limparErro() {
  mensagemErro.textContent = "";
  mensagemErro.hidden = true;
}

function validarDadosTarefa(titulo, prioridade) {
  if (titulo.trim().length < 5) {
    return "O título deve ter no mínimo 5 caracteres.";
  }

  const prioNum = Number(prioridade);
  if (!Number.isInteger(prioNum) || prioNum < 1 || prioNum > 3) {
    return "A prioridade deve ser um valor entre 1 (alta) e 3 (baixa).";
  }

  return "";
}

function render() {
  corpoTabela.innerHTML = "";

  if (tarefas.length === 0) {
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.colSpan = 5;
    td.className = "vazio";
    td.textContent = "Nenhuma tarefa cadastrada.";
    tr.appendChild(td);
    corpoTabela.appendChild(tr);
    return;
  }

  tarefas.forEach((tarefa) => {
    const tr = document.createElement("tr");
    tr.dataset.codigo = tarefa.codigo;

    const tdCodigo = document.createElement("td");
    tdCodigo.textContent = tarefa.codigo;

    const tdTitulo = document.createElement("td");
    tdTitulo.textContent = tarefa.titulo;
    if (tarefa.concluida) {
      tdTitulo.className = "concluida-texto";
    }

    const tdPrioridade = document.createElement("td");
    const badge = document.createElement("span");
    badge.className = `badge prio-${tarefa.prioridade}`;
    badge.textContent = ROTULOS_PRIORIDADE[tarefa.prioridade] || tarefa.prioridade;
    tdPrioridade.appendChild(badge);

    const tdStatus = document.createElement("td");
    tdStatus.textContent = tarefa.concluida ? "Concluída" : "Pendente";

    const tdAcoes = document.createElement("td");

    const btnConcluir = document.createElement("button");
    btnConcluir.type = "button";
    btnConcluir.textContent = tarefa.concluida ? "Concluída" : "Concluir";
    btnConcluir.disabled = tarefa.concluida;
    btnConcluir.dataset.acao = "concluir";

    const btnPrioridade = document.createElement("button");
    btnPrioridade.type = "button";
    btnPrioridade.className = "secundario";
    btnPrioridade.textContent = "Alterar Prioridade";
    btnPrioridade.dataset.acao = "prioridade";

    tdAcoes.appendChild(btnConcluir);
    tdAcoes.appendChild(btnPrioridade);

    tr.appendChild(tdCodigo);
    tr.appendChild(tdTitulo);
    tr.appendChild(tdPrioridade);
    tr.appendChild(tdStatus);
    tr.appendChild(tdAcoes);

    corpoTabela.appendChild(tr);
  });
}

formTarefa.addEventListener("submit", (event) => {
  event.preventDefault();
  limparErro();

  const titulo = inputTitulo.value.trim();
  const prioridade = Number(selectPrioridade.value);

  const erro = validarDadosTarefa(titulo, prioridade);
  if (erro) {
    mostrarErro(erro);
    return;
  }

  tarefas.push({
    codigo: gerarCodigo(),
    titulo,
    prioridade,
    concluida: false
  });

  salvarTarefas();
  render();
  formTarefa.reset();
  selectPrioridade.value = "2";
  inputTitulo.focus();
});

corpoTabela.addEventListener("click", (event) => {
  const botao = event.target.closest("button");
  if (!botao || botao.disabled) return;

  const linha = botao.closest("tr");
  if (!linha) return;

  const codigo = Number(linha.dataset.codigo);
  const tarefa = tarefas.find((item) => item.codigo === codigo);
  if (!tarefa) return;

  const acao = botao.dataset.acao;

  if (acao === "concluir") {
    tarefa.concluida = true;
    salvarTarefas();
    render();
  }

  if (acao === "prioridade") {
    const entrada = prompt(
      `Nova prioridade para "${tarefa.titulo}" (1 = Alta, 2 = Média, 3 = Baixa):`,
      tarefa.prioridade
    );
    if (entrada === null) return;

    const novaPrioridade = Number(entrada.trim());
    if (!Number.isInteger(novaPrioridade) || novaPrioridade < 1 || novaPrioridade > 3) {
      alert("Prioridade inválida! Digite um número inteiro entre 1 (alta) e 3 (baixa).");
      return;
    }

    tarefa.prioridade = novaPrioridade;
    salvarTarefas();
    render();
  }
});

render();
