/**
 * SISTEMA DE GERENCIAMENTO DE TAREFAS — ROTINA DE ESTUDOS
 * Estudante: Erica Ribeiro | Instituição: CETI Paulo Freire
 */

// Base de dados inicial simulando a rotina de estudos
let tarefas = [
  { codigo: 1, titulo: "Resolver lista de exercícios de Matemática (Funções)", prioridade: 1, concluida: false },
  { codigo: 2, titulo: "Leitura e fichamento de Sociologia", prioridade: 2, concluida: true },
  { codigo: 3, titulo: "Revisar vocabulário de Língua Inglesa", prioridade: 3, concluida: false }
];

let proximoCodigo = 4;
let filtroAtual = "todas";

// =========================================================================
// 1. FUNÇÕES PRINCIPAIS DO ALGORITMO SOLICITADO
// =========================================================================

/**
 * Valida os dados de entrada conforme as regras do projeto:
 * - Título com no mínimo 5 caracteres
 * - Prioridade entre 1 (alta) e 3 (baixa)
 */
function validarTarefa(titulo, prioridade) {
  const tituloLimpo = String(titulo || "").trim();
  const prioridadeNum = Number(prioridade);

  if (tituloLimpo.length < 5) {
    return {
      valido: false,
      mensagem: "Erro de validação: O título deve ter no mínimo 5 caracteres."
    };
  }

  if (!Number.isInteger(prioridadeNum) || prioridadeNum < 1 || prioridadeNum > 3) {
    return {
      valido: false,
      mensagem: "Erro de validação: A prioridade deve ser um valor entre 1 (alta) e 3 (baixa)."
    };
  }

  return { valido: true, tituloLimpo, prioridadeNum };
}

/**
 * Cadastrar uma nova tarefa
 */
function cadastrarTarefa(titulo, prioridade) {
  const validacao = validarTarefa(titulo, prioridade);

  if (!validacao.valido) {
    registrarLog(validacao.mensagem, "erro");
    return { sucesso: false, mensagem: validacao.mensagem };
  }

  const novaTarefa = {
    codigo: proximoCodigo++,
    titulo: validacao.tituloLimpo,
    prioridade: validacao.prioridadeNum,
    concluida: false
  };

  tarefas.push(novaTarefa);
  registrarLog(
    `Tarefa #${formatarCodigo(novaTarefa.codigo)} cadastrada: "${novaTarefa.titulo}" (Prioridade ${novaTarefa.prioridade}).`,
    "sucesso"
  );

  atualizarInterface();
  return { sucesso: true, tarefa: novaTarefa };
}

/**
 * Listar as tarefas cadastradas (com suporte a filtro de visualização)
 */
function listarTarefas(filtro = "todas") {
  if (filtro === "pendentes") {
    return tarefas.filter((t) => !t.concluida);
  }
  if (filtro === "concluidas") {
    return tarefas.filter((t) => t.concluida);
  }
  return [...tarefas];
}

/**
 * Marcar uma tarefa como concluída (ou alternar status)
 */
function marcarTarefaConcluida(codigo) {
  const tarefa = tarefas.find((t) => t.codigo === Number(codigo));

  if (!tarefa) {
    registrarLog(`Tarefa #${formatarCodigo(codigo)} não encontrada.`, "erro");
    return false;
  }

  tarefa.concluida = !tarefa.concluida;
  const estadoTexto = tarefa.concluida ? "CONCLUÍDA" : "PENDENTE";

  registrarLog(
    `Status da tarefa #${formatarCodigo(tarefa.codigo)} alterado para ${estadoTexto}.`,
    "info"
  );

  atualizarInterface();
  return true;
}

/**
 * Alterar a prioridade de uma tarefa (validando entre 1 e 3)
 */
function alterarPrioridadeTarefa(codigo, novaPrioridade) {
  const prioridadeNum = Number(novaPrioridade);

  if (!Number.isInteger(prioridadeNum) || prioridadeNum < 1 || prioridadeNum > 3) {
    registrarLog("Erro: A nova prioridade deve ser um valor entre 1 (alta) e 3 (baixa).", "erro");
    return false;
  }

  const tarefa = tarefas.find((t) => t.codigo === Number(codigo));

  if (!tarefa) {
    registrarLog(`Tarefa #${formatarCodigo(codigo)} não encontrada.`, "erro");
    return false;
  }

  const prioridadeAnterior = tarefa.prioridade;
  tarefa.prioridade = prioridadeNum;

  registrarLog(
    `Prioridade da tarefa #${formatarCodigo(tarefa.codigo)} alterada de ${prioridadeAnterior} para ${prioridadeNum}.`,
    "info"
  );

  atualizarInterface();
  return true;
}

// =========================================================================
// 2. FUNÇÕES DE INTERFACE E INTERAÇÃO COM O DOM
// =========================================================================

function formatarCodigo(codigo) {
  return String(codigo).padStart(3, "0");
}

function registrarLog(mensagem, tipo = "info") {
  const consoleLogs = document.getElementById("console-logs");
  const hora = new Date().toLocaleTimeString("pt-BR");
  const linha = document.createElement("div");
  linha.className = `log-${tipo}`;
  linha.textContent = `[${hora}] ${mensagem}`;
  consoleLogs.prepend(linha);
}

function exibirAlertaFormulario(mensagem, tipo) {
  const alerta = document.getElementById("mensagem-alerta");
  alerta.textContent = mensagem;
  alerta.className = `alerta ${tipo}`;

  setTimeout(() => {
    alerta.classList.add("oculto");
  }, 4000);
}

function atualizarMetricasEProgresso() {
  const total = tarefas.length;
  const concluidas = tarefas.filter((t) => t.concluida).length;
  const pendentes = total - concluidas;
  const altaPrioridade = tarefas.filter((t) => t.prioridade === 1 && !t.concluida).length;

  document.getElementById("total-tarefas").textContent = total;
  document.getElementById("total-pendentes").textContent = pendentes;
  document.getElementById("total-concluidas").textContent = concluidas;
  document.getElementById("total-alta").textContent = altaPrioridade;

  const percentual = total === 0 ? 0 : Math.round((concluidas / total) * 100);
  document.getElementById("texto-progresso").textContent = `${percentual}% (${concluidas}/${total})`;
  document.getElementById("barra-interna").style.width = `${percentual}%`;
}

function renderizarTabela() {
  const tbody = document.getElementById("lista-tarefas");
  const estadoVazio = document.getElementById("estado-vazio");
  const listaFiltrada = listarTarefas(filtroAtual);

  tbody.innerHTML = "";

  if (listaFiltrada.length === 0) {
    estadoVazio.classList.remove("oculto");
    return;
  }

  estadoVazio.classList.add("oculto");

  listaFiltrada.forEach((tarefa) => {
    const tr = document.createElement("tr");
    if (tarefa.concluida) {
      tr.classList.add("tarefa-concluida");
    }

    tr.innerHTML = `
      <td><span class="codigo-tag">#${formatarCodigo(tarefa.codigo)}</span></td>
      <td class="titulo-celula"><strong>${tarefa.titulo}</strong></td>
      <td>
        <select 
          class="select-prioridade-tabela prio-${tarefa.prioridade}" 
          aria-label="Alterar prioridade da tarefa ${tarefa.codigo}"
          onchange="alterarPrioridadeTarefa(${tarefa.codigo}, this.value)"
        >
          <option value="1" ${tarefa.prioridade === 1 ? "selected" : ""}>1 - Alta</option>
          <option value="2" ${tarefa.prioridade === 2 ? "selected" : ""}>2 - Média</option>
          <option value="3" ${tarefa.prioridade === 3 ? "selected" : ""}>3 - Baixa</option>
        </select>
      </td>
      <td>
        <span class="badge-status ${tarefa.concluida ? "status-concluida" : "status-pendente"}">
          ${tarefa.concluida ? "Concluída" : "Pendente"}
        </span>
      </td>
      <td>
        <button type="button" class="btn-acao" onclick="marcarTarefaConcluida(${tarefa.codigo})">
          ${tarefa.concluida ? "Reabrir" : "Concluir"}
        </button>
      </td>
    `;

    tbody.appendChild(tr);
  });
}

function atualizarInterface() {
  atualizarMetricasEProgresso();
  renderizarTabela();
}

// =========================================================================
// 3. EVENTOS INICIAIS
// =========================================================================

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("form-tarefa");
  const inputTitulo = document.getElementById("titulo");
  const inputPrioridade = document.getElementById("prioridade");
  const contador = document.getElementById("contador-caracteres");

  // Contador em tempo real de caracteres
  inputTitulo.addEventListener("input", () => {
    const tamanho = inputTitulo.value.trim().length;
    contador.textContent = `${tamanho} / 5 caracteres mínimos`;
    if (tamanho >= 5) {
      contador.classList.add("valido");
    } else {
      contador.classList.remove("valido");
    }
  });

  // Envio do formulário de cadastro
  form.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const resultado = cadastrarTarefa(inputTitulo.value, inputPrioridade.value);

    if (resultado.sucesso) {
      exibirAlertaFormulario("Tarefa cadastrada com sucesso na rotina de estudos!", "sucesso");
      form.reset();
      inputPrioridade.value = "2";
      contador.textContent = "0 / 5 caracteres mínimos";
      contador.classList.remove("valido");
    } else {
      exibirAlertaFormulario(resultado.mensagem, "erro");
    }
  });

  // Botões de filtro
  document.querySelectorAll(".btn-filtro").forEach((botao) => {
    botao.addEventListener("click", () => {
      document.querySelectorAll(".btn-filtro").forEach((b) => b.classList.remove("ativo"));
      botao.classList.add("ativo");
      filtroAtual = botao.dataset.filtro;
      renderizarTabela();
    });
  });

  // Botão limpar console
  document.getElementById("btn-limpar-console").addEventListener("click", () => {
    document.getElementById("console-logs").innerHTML = "";
  });

  // Inicialização
  registrarLog("Sistema inicializado para Erica Ribeiro (CETI Paulo Freire).", "info");
  atualizarInterface();
});