// ============================================================================
// 1. NÚCLEO DO ALGORITMO (Regras de Negócio da Aula)
// ============================================================================

const tarefas = [];
let ultimoCodigo = 0;

function validarDadosDaTarefa(titulo, prioridade) {
  if (typeof titulo !== "string" || titulo.trim().length < 5) {
    throw new Error("O título deve ter no mínimo cinco caracteres.");
  }

  if (typeof prioridade !== "number" || prioridade < 1 || prioridade > 3) {
    throw new Error("A prioridade deve estar entre 1 e 3.");
  }
}

function buscarTarefa(codigo) {
  const tarefaEncontrada = tarefas.find((tarefa) => tarefa.codigo === codigo);

  if (!tarefaEncontrada) {
    throw new Error(`Tarefa com código #${codigo} não encontrada.`);
  }

  return tarefaEncontrada;
}

function cadastrarTarefa(titulo, prioridade) {
  validarDadosDaTarefa(titulo, prioridade);

  ultimoCodigo++;

  const novaTarefa = {
    codigo: ultimoCodigo,
    titulo: titulo.trim(),
    prioridade: prioridade,
    status: true, // true = em execução | false = concluída
  };

  tarefas.push(novaTarefa);
  return novaTarefa;
}

function listarTarefas() {
  return tarefas;
}

function concluirTarefa(codigo) {
  const tarefa = buscarTarefa(codigo);

  if (!tarefa.status) {
    throw new Error(`A tarefa #${codigo} já estava concluída.`);
  }

  tarefa.status = false;
  return tarefa;
}

function alterarPrioridade(codigo, novaPrioridade) {
  const tarefa = buscarTarefa(codigo);

  // Reaproveitamento da validação com o título já existente
  validarDadosDaTarefa(tarefa.titulo, novaPrioridade);

  tarefa.prioridade = novaPrioridade;
  return tarefa;
}

// ============================================================================
// 2. MANIPULAÇÃO DO DOM (Conexão com HTML e CSS)
// ============================================================================

const formCadastro = document.getElementById("form-cadastro");
const inputTitulo = document.getElementById("titulo");
const selectPrioridade = document.getElementById("prioridade");
const listaTarefasEl = document.getElementById("lista-tarefas");
const mensagemSistemaEl = document.getElementById("mensagem-sistema");

function exibirMensagem(texto, tipo) {
  mensagemSistemaEl.textContent = texto;
  mensagemSistemaEl.className = `alerta ${tipo}`;

  setTimeout(() => {
    mensagemSistemaEl.className = "alerta oculto";
  }, 4000);
}

function obterTextoPrioridade(prioridade) {
  if (prioridade === 1) return "Alta (1)";
  if (prioridade === 2) return "Média (2)";
  return "Baixa (3)";
}

function renderizarTarefas() {
  const lista = listarTarefas();

  if (lista.length === 0) {
    listaTarefasEl.className = "lista-vazia";
    listaTarefasEl.innerHTML = "Nenhuma tarefa cadastrada no momento.";
    return;
  }

  listaTarefasEl.className = "";
  listaTarefasEl.innerHTML = "";

  lista.forEach((tarefa) => {
    const itemDiv = document.createElement("div");
    itemDiv.className = `tarefa-item ${!tarefa.status ? "concluida" : ""}`;

    const statusTexto = tarefa.status ? "🟡 Em execução" : "✅ Concluída";

    itemDiv.innerHTML = `
      <div class="tarefa-info">
        <div class="tarefa-cabecalho">
          <span class="codigo">#${tarefa.codigo}</span>
          <span class="tarefa-titulo">${tarefa.titulo}</span>
          <span class="badge prio-${tarefa.prioridade}">
            ${obterTextoPrioridade(tarefa.prioridade)}
          </span>
        </div>
        <span class="status-texto">Status: ${statusTexto}</span>
      </div>

      <div class="tarefa-acoes">
        <select 
          class="select-prio-mini" 
          onchange="acaoAlterarPrioridade(${tarefa.codigo}, this.value)"
          ${!tarefa.status ? "disabled" : ""}
          title="Alterar prioridade"
        >
          <option value="1" ${tarefa.prioridade === 1 ? "selected" : ""}>Prio 1</option>
          <option value="2" ${tarefa.prioridade === 2 ? "selected" : ""}>Prio 2</option>
          <option value="3" ${tarefa.prioridade === 3 ? "selected" : ""}>Prio 3</option>
        </select>

        <button 
          class="btn-concluir" 
          onclick="acaoConcluirTarefa(${tarefa.codigo})"
          ${!tarefa.status ? "disabled" : ""}
        >
          ${tarefa.status ? "Concluir" : "Concluída"}
        </button>
      </div>
    `;

    listaTarefasEl.appendChild(itemDiv);
  });
}

// Eventos de Interface
formCadastro.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const titulo = inputTitulo.value;
  const prioridade = Number(selectPrioridade.value);

  try {
    const tarefaCriada = cadastrarTarefa(titulo, prioridade);
    exibirMensagem(`Tarefa #${tarefaCriada.codigo} cadastrada com sucesso!`, "sucesso");
    formCadastro.reset();
    selectPrioridade.value = "2";
    renderizarTarefas();
  } catch (erro) {
    exibirMensagem(erro.message, "erro");
  }
});

function acaoConcluirTarefa(codigo) {
  try {
    concluirTarefa(codigo);
    exibirMensagem(`Tarefa #${codigo} marcada como concluída!`, "sucesso");
    renderizarTarefas();
  } catch (erro) {
    exibirMensagem(erro.message, "erro");
  }
}

function acaoAlterarPrioridade(codigo, novaPrioridade) {
  try {
    alterarPrioridade(codigo, Number(novaPrioridade));
    exibirMensagem(`Prioridade da tarefa #${codigo} atualizada!`, "sucesso");
    renderizarTarefas();
  } catch (erro) {
    exibirMensagem(erro.message, "erro");
    renderizarTarefas();
  }
}

// Tarefas iniciais de exemplo para facilitar os testes
cadastrarTarefa("Preparar massa do pão francês", 1);
cadastrarTarefa("Assar fornada de pães de queijo", 2);
renderizarTarefas();
