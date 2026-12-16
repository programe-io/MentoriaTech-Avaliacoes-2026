// =========================================================
// 1. ARMAZENAMENTO E GERADOR DE CÓDIGO INDEPENDENTE
// =========================================================
const tarefas = [];
let geradorCodigo = 0;

// =========================================================
// 2. FUNÇÕES DE REGRA DE NEGÓCIO (BASEADAS NA AULA)
// =========================================================

// Valida título (mínimo 5 caracteres) e prioridade (entre 1 e 3)
function validarDadosDaTarefa(titulo, prioridade) {
  if (!titulo || titulo.trim().length < 5) {
    throw new Error("O título deve ter no mínimo cinco caracteres.");
  }

  if (prioridade < 1 || prioridade > 3 || Number.isNaN(prioridade)) {
    throw new Error("A prioridade deve estar entre 1 e 3.");
  }
}

// Busca uma tarefa específica pelo código usando find()
function buscarTarefa(codigo) {
  const tarefaEncontrada = tarefas.find((tarefa) => tarefa.codigo === codigo);

  if (!tarefaEncontrada) {
    throw new Error(`Tarefa com código ${codigo} não foi encontrada.`);
  }

  return tarefaEncontrada;
}

// Cadastra uma nova tarefa após validar os dados
function cadastrarTarefa(titulo, prioridade) {
  validarDadosDaTarefa(titulo, prioridade);

  geradorCodigo++;

  const novaTarefa = {
    codigo: geradorCodigo,
    titulo: titulo.trim(),
    prioridade: Number(prioridade),
    status: true // true = em execução | false = concluída
  };

  tarefas.push(novaTarefa);
  return novaTarefa;
}

// Retorna o array com as tarefas cadastradas
function listarTarefas() {
  return tarefas;
}

// Altera o status da tarefa de true para false
function concluirTarefa(codigo) {
  const tarefa = buscarTarefa(codigo);

  if (tarefa.status === false) {
    throw new Error("Esta tarefa já estava concluída.");
  }

  tarefa.status = false;
  return tarefa;
}

// Altera a prioridade reutilizando busca e validação
function alterarPrioridade(codigo, novaPrioridade) {
  const tarefa = buscarTarefa(codigo);
  validarDadosDaTarefa(tarefa.titulo, novaPrioridade);

  tarefa.prioridade = Number(novaPrioridade);
  return tarefa;
}

// =========================================================
// 3. INTEGRAÇÃO COM A INTERFACE (DOM)
// =========================================================
const formCadastro = document.getElementById("form-cadastro");
const inputTitulo = document.getElementById("titulo");
const inputPrioridade = document.getElementById("prioridade");
const listaTarefasEl = document.getElementById("lista-tarefas");
const mensagemEl = document.getElementById("mensagem");

function exibirMensagem(texto, tipo) {
  mensagemEl.textContent = texto;
  mensagemEl.className = `mensagem ${tipo}`;
}

function renderizarTarefas() {
  const lista = listarTarefas();
  listaTarefasEl.innerHTML = "";

  if (lista.length === 0) {
    listaTarefasEl.innerHTML = "<p>Nenhuma tarefa cadastrada no momento.</p>";
    return;
  }

  lista.forEach((tarefa) => {
    const li = document.createElement("li");
    li.className = `item-tarefa ${tarefa.status ? "" : "concluida"}`;

    const statusTexto = tarefa.status ? "Em execução" : "Concluída";

    li.innerHTML = `
      <div class="info-tarefa">
        <span class="codigo-badge">Código #${tarefa.codigo} • ${statusTexto}</span>
        <span class="titulo-tarefa">${tarefa.titulo}</span>
        <span class="meta-tarefa">Prioridade atual: <strong>${tarefa.prioridade}</strong></span>
      </div>

      <div class="acoes-tarefa">
        <select class="select-prioridade" data-codigo="${tarefa.codigo}" ${!tarefa.status ? "disabled" : ""}>
          <option value="1" ${tarefa.prioridade === 1 ? "selected" : ""}>Prioridade 1</option>
          <option value="2" ${tarefa.prioridade === 2 ? "selected" : ""}>Prioridade 2</option>
          <option value="3" ${tarefa.prioridade === 3 ? "selected" : ""}>Prioridade 3</option>
        </select>

        <button class="btn-concluir" data-codigo="${tarefa.codigo}" ${!tarefa.status ? "disabled" : ""}>
          ${tarefa.status ? "Concluir" : "Concluída"}
        </button>
      </div>
    `;

    listaTarefasEl.appendChild(li);
  });
}

// Evento de Cadastro
formCadastro.addEventListener("submit", (event) => {
  event.preventDefault();

  try {
    const titulo = inputTitulo.value;
    const prioridade = Number(inputPrioridade.value);

    const tarefa = cadastrarTarefa(titulo, prioridade);
    exibirMensagem(`Tarefa "${tarefa.titulo}" (Código #${tarefa.codigo}) cadastrada!`, "sucesso");

    formCadastro.reset();
    inputPrioridade.value = 1;
    renderizarTarefas();
  } catch (erro) {
    exibirMensagem(erro.message, "erro");
  }
});

// Eventos de Concluir e Alterar Prioridade na lista
listaTarefasEl.addEventListener("click", (event) => {
  if (event.target.classList.contains("btn-concluir")) {
    const codigo = Number(event.target.dataset.codigo);

    try {
      concluirTarefa(codigo);
      exibirMensagem(`Tarefa #${codigo} marcada como concluída!`, "sucesso");
      renderizarTarefas();
    } catch (erro) {
      exibirMensagem(erro.message, "erro");
    }
  }
});

listaTarefasEl.addEventListener("change", (event) => {
  if (event.target.classList.contains("select-prioridade")) {
    const codigo = Number(event.target.dataset.codigo);
    const novaPrioridade = Number(event.target.value);

    try {
      alterarPrioridade(codigo, novaPrioridade);
      exibirMensagem(`Prioridade da tarefa #${codigo} alterada para ${novaPrioridade}.`, "sucesso");
      renderizarTarefas();
    } catch (erro) {
      exibirMensagem(erro.message, "erro");
      renderizarTarefas();
    }
  }
});

// Inicializa a tela
renderizarTarefas();