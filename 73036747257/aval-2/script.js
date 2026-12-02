class GerenciadorDeTarefas {
  constructor() {
    this.tarefas = [];
    this.proximoCodigo = 1;
  }

  #prioridadeValida(prioridade) {
    return Number.isInteger(prioridade) && prioridade >= 1 && prioridade <= 3;
  }

  #buscarTarefa(codigo) {
    return this.tarefas.find((t) => t.codigo === codigo);
  }

  // 1. Cadastrar uma nova tarefa
  cadastrar(titulo, prioridade) {
    if (typeof titulo !== "string" || titulo.trim().length < 5) {
      throw new Error("O título deve ter no mínimo 5 caracteres.");
    }

    if (!this.#prioridadeValida(prioridade)) {
      throw new Error("A prioridade deve ser um valor entre 1 (alta) e 3 (baixa).");
    }

    const novaTarefa = {
      codigo: this.proximoCodigo++,
      titulo: titulo.trim(),
      prioridade: prioridade,
      concluida: false,
    };

    this.tarefas.push(novaTarefa);
    return novaTarefa;
  }

  // 2. Listar as tarefas cadastradas
  listar() {
    return this.tarefas;
  }

  // 3. Marcar uma tarefa como concluída
  concluir(codigo) {
    const tarefa = this.#buscarTarefa(codigo);
    if (!tarefa) throw new Error("Tarefa não encontrada.");
    tarefa.concluida = true;
  }

  // 4. Alterar a prioridade de uma tarefa
  alterarPrioridade(codigo, novaPrioridade) {
    const tarefa = this.#buscarTarefa(codigo);
    if (!tarefa) throw new Error("Tarefa não encontrada.");
    
    if (!this.#prioridadeValida(novaPrioridade)) {
      throw new Error("Prioridade inválida.");
    }
    
    tarefa.prioridade = novaPrioridade;
  }
}

// ==========================================
// INTEGRAÇÃO COM A INTERFACE (DOM)
// ==========================================

const sistema = new GerenciadorDeTarefas();

const form = document.getElementById("form-tarefa");
const inputTitulo = document.getElementById("input-titulo");
const selectPrioridade = document.getElementById("select-prioridade");
const mensagemErro = document.getElementById("mensagem-erro");
const listaContainer = document.getElementById("lista-tarefas");

// Função para desenhar as tarefas na tela
function renderizarTarefas() {
  const tarefas = sistema.listar();
  listaContainer.innerHTML = "";

  if (tarefas.length === 0) {
    listaContainer.innerHTML = '<p class="vazio">Nenhuma tarefa cadastrada no momento.</p>';
    return;
  }

  tarefas.forEach((tarefa) => {
    const item = document.createElement("div");
    item.className = `tarefa-item prioridade-${tarefa.prioridade} ${tarefa.concluida ? "concluida" : ""}`;

    item.innerHTML = `
      <div class="tarefa-info">
        <span class="codigo">#${tarefa.codigo}</span>
        <span class="titulo">${tarefa.titulo}</span>
      </div>
      <div class="tarefa-acoes">
        <select onchange="handleAlterarPrioridade(${tarefa.codigo}, this.value)" ${tarefa.concluida ? "disabled" : ""}>
          <option value="1" ${tarefa.prioridade === 1 ? "selected" : ""}>1 - Alta</option>
          <option value="2" ${tarefa.prioridade === 2 ? "selected" : ""}>2 - Média</option>
          <option value="3" ${tarefa.prioridade === 3 ? "selected" : ""}>3 - Baixa</option>
        </select>
        <button 
          class="btn-concluir" 
          onclick="handleConcluir(${tarefa.codigo})"
          ${tarefa.concluida ? "disabled" : ""}
        >
          ${tarefa.concluida ? "Concluída" : "Concluir"}
        </button>
      </div>
    `;

    listaContainer.appendChild(item);
  });
}

// Evento de envio do formulário
form.addEventListener("submit", (event) => {
  event.preventDefault();
  mensagemErro.textContent = "";

  const titulo = inputTitulo.value;
  const prioridade = Number(selectPrioridade.value);

  try {
    sistema.cadastrar(titulo, prioridade);
    inputTitulo.value = "";
    selectPrioridade.value = "2";
    renderizarTarefas();
  } catch (erro) {
    mensagemErro.textContent = erro.message;
  }
});

// Funções chamadas pelos botões/selects da lista
function handleConcluir(codigo) {
  try {
    sistema.concluir(codigo);
    renderizarTarefas();
  } catch (erro) {
    alert(erro.message);
  }
}

function handleAlterarPrioridade(codigo, novaPrioridade) {
  try {
    sistema.alterarPrioridade(codigo, Number(novaPrioridade));
    renderizarTarefas();
  } catch (erro) {
    alert(erro.message);
  }
}

// Inicializa a lista vazia na tela