const STORAGE_KEY = "gerenciador_tarefas_v1";

let tarefas = carregarTarefas();
let ordenarPorPrioridade = false;

// Elementos do DOM
const formTarefa = document.getElementById("form-tarefa");
const inputCodigo = document.getElementById("codigo");
const inputTitulo = document.getElementById("titulo");
const selectPrioridade = document.getElementById("prioridade");
const corpoTarefas = document.getElementById("corpo-tarefas");
const feedbackEl = document.getElementById("feedback");
const btnOrdenar = document.getElementById("btn-ordenar");

function carregarTarefas() {
  try {
    const dados = localStorage.getItem(STORAGE_KEY);
    return dados ? JSON.parse(dados) : [];
  } catch {
    return [];
  }
}

function salvarTarefas() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tarefas));
}

function mostrarFeedback(mensagem, tipo = "sucesso") {
  feedbackEl.textContent = mensagem;
  feedbackEl.className = `feedback visivel ${tipo}`;
}

function normalizarCodigo(codigo) {
  return String(codigo ?? "").trim().toUpperCase();
}

function buscarTarefaPorCodigo(codigo) {
  const codigoLimpo = normalizarCodigo(codigo);
  return tarefas.find((t) => t.codigo === codigoLimpo);
}

function validarTitulo(titulo) {
  if (typeof titulo !== "string" || titulo.trim().length < 5) {
    return "O título deve ter no mínimo 5 caracteres.";
  }
  return null;
}

function validarPrioridade(prioridade) {
  const valor = Number(prioridade);
  if (!Number.isInteger(valor) || valor < 1 || valor > 3) {
    return "A prioridade deve ser um valor inteiro entre 1 (alta) e 3 (baixa).";
  }
  return null;
}

function rotuloPrioridade(prioridade) {
  const rotulos = {
    1: "1 - Alta",
    2: "2 - Média",
    3: "3 - Baixa",
  };
  return rotulos[prioridade] ?? String(prioridade);
}

// 1. Cadastrar nova tarefa
function cadastrarTarefa(codigo, titulo, prioridade) {
  const codigoLimpo = normalizarCodigo(codigo);
  if (!codigoLimpo) {
    return { ok: false, mensagem: "O código da tarefa é obrigatório." };
  }

  if (buscarTarefaPorCodigo(codigoLimpo)) {
    return { ok: false, mensagem: `Já existe uma tarefa com o código "${codigoLimpo}".` };
  }

  const erroTitulo = validarTitulo(titulo);
  if (erroTitulo) {
    return { ok: false, mensagem: erroTitulo };
  }

  const erroPrioridade = validarPrioridade(prioridade);
  if (erroPrioridade) {
    return { ok: false, mensagem: erroPrioridade };
  }

  const novaTarefa = {
    codigo: codigoLimpo,
    titulo: titulo.trim(),
    prioridade: Number(prioridade),
    concluida: false,
  };

  tarefas.push(novaTarefa);
  salvarTarefas();
  listarTarefas();

  return { ok: true, mensagem: `Tarefa "${novaTarefa.codigo}" cadastrada com sucesso.` };
}

// 2. Marcar tarefa como concluída
function concluirTarefa(codigo) {
  const tarefa = buscarTarefaPorCodigo(codigo);
  if (!tarefa) {
    return { ok: false, mensagem: "Tarefa não encontrada." };
  }

  if (tarefa.concluida) {
    return { ok: false, mensagem: `A tarefa "${tarefa.codigo}" já está concluída.` };
  }

  tarefa.concluida = true;
  salvarTarefas();
  listarTarefas();

  return { ok: true, mensagem: `Tarefa "${tarefa.codigo}" marcada como concluída.` };
}

// 3. Alterar prioridade de uma tarefa
function alterarPrioridade(codigo, novaPrioridade) {
  const tarefa = buscarTarefaPorCodigo(codigo);
  if (!tarefa) {
    return { ok: false, mensagem: "Tarefa não encontrada." };
  }

  const erroPrioridade = validarPrioridade(novaPrioridade);
  if (erroPrioridade) {
    return { ok: false, mensagem: erroPrioridade };
  }

  tarefa.prioridade = Number(novaPrioridade);
  salvarTarefas();
  listarTarefas();

  return {
    ok: true,
    mensagem: `Prioridade da tarefa "${tarefa.codigo}" alterada para ${rotuloPrioridade(tarefa.prioridade)}.`,
  };
}

// 4. Listar tarefas cadastradas
function listarTarefas() {
  corpoTarefas.innerHTML = "";

  if (tarefas.length === 0) {
    corpoTarefas.innerHTML = `
      <tr>
        <td colspan="5" class="vazio">Nenhuma tarefa cadastrada.</td>
      </tr>
    `;
    return;
  }

  const listaExibicao = ordenarPorPrioridade
    ? [...tarefas].sort((a, b) => a.prioridade - b.prioridade)
    : tarefas;

  for (const tarefa of listaExibicao) {
    const tr = document.createElement("tr");

    const tdCodigo = document.createElement("td");
    tdCodigo.textContent = tarefa.codigo;

    const tdTitulo = document.createElement("td");
    tdTitulo.textContent = tarefa.titulo;
    if (tarefa.concluida) {
      tdTitulo.classList.add("tarefa-concluida");
    }

    const tdPrioridade = document.createElement("td");
    tdPrioridade.textContent = rotuloPrioridade(tarefa.prioridade);

    const tdStatus = document.createElement("td");
    const badge = document.createElement("span");
    badge.className = `badge ${tarefa.concluida ? "badge-concluida" : "badge-pendente"}`;
    badge.textContent = tarefa.concluida ? "Concluída" : "Pendente";
    tdStatus.appendChild(badge);

    const tdAcoes = document.createElement("td");
    const divAcoes = document.createElement("div");
    divAcoes.className = "acoes-celula";

    const btnConcluir = document.createElement("button");
    btnConcluir.type = "button";
    btnConcluir.className = "btn btn-mini btn-concluir";
    btnConcluir.textContent = tarefa.concluida ? "Concluída" : "Concluir";
    btnConcluir.disabled = tarefa.concluida;
    btnConcluir.addEventListener("click", () => {
      const res = concluirTarefa(tarefa.codigo);
      mostrarFeedback(res.mensagem, res.ok ? "sucesso" : "erro");
    });

    const btnPrioridade = document.createElement("button");
    btnPrioridade.type = "button";
    btnPrioridade.className = "btn btn-mini";
    btnPrioridade.textContent = "Alterar Prioridade";
    btnPrioridade.addEventListener("click", () => {
      const entrada = prompt(
        `Nova prioridade para "${tarefa.titulo}" (1 = Alta, 2 = Média, 3 = Baixa):`,
        String(tarefa.prioridade)
      );
      if (entrada === null) return;
      const res = alterarPrioridade(tarefa.codigo, entrada);
      mostrarFeedback(res.mensagem, res.ok ? "sucesso" : "erro");
    });

    divAcoes.append(btnConcluir, btnPrioridade);
    tdAcoes.appendChild(divAcoes);

    tr.append(tdCodigo, tdTitulo, tdPrioridade, tdStatus, tdAcoes);
    corpoTarefas.appendChild(tr);
  }
}

// Eventos
formTarefa.addEventListener("submit", (event) => {
  event.preventDefault();

  const res = cadastrarTarefa(
    inputCodigo.value,
    inputTitulo.value,
    selectPrioridade.value
  );

  mostrarFeedback(res.mensagem, res.ok ? "sucesso" : "erro");

  if (res.ok) {
    formTarefa.reset();
    selectPrioridade.value = "2";
    inputCodigo.focus();
  }
});

btnOrdenar.addEventListener("click", () => {
  ordenarPorPrioridade = !ordenarPorPrioridade;
  btnOrdenar.textContent = ordenarPorPrioridade
    ? "Ordenação: Prioridade (1 → 3)"
    : "Ordenar por Prioridade";
  listarTarefas();
});

// Renderização inicial
listarTarefas();