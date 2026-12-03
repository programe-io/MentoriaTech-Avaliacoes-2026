// ==========================================
// 1. LÓGICA DO SISTEMA (REGRAS DA AULA)
// ==========================================

const tarefas = [];
let ultimoCodigo = 0;

function validarDadosDaTarefa(titulo, prioridade) {
  if (!titulo || titulo.trim().length < 5) {
    throw new Error("O título deve ter no mínimo 5 caracteres.");
  }

  if (prioridade < 1 || prioridade > 3) {
    throw new Error("A prioridade deve ser um valor entre 1 (alta) e 3 (baixa).");
  }
}

function cadastrarTarefa(titulo, prioridade) {
  validarDadosDaTarefa(titulo, prioridade);

  ultimoCodigo++;

  const novaTarefa = {
    codigo: ultimoCodigo,
    titulo: titulo.trim(),
    prioridade: Number(prioridade),
    status: true // true = em execução | false = concluída
  };

  tarefas.push(novaTarefa);
  return novaTarefa;
}

function listarTarefas() {
  return tarefas;
}

function buscarTarefa(codigo) {
  const tarefaEncontrada = tarefas.find((tarefa) => tarefa.codigo === codigo);

  if (!tarefaEncontrada) {
    throw new Error(`Tarefa com o código ${codigo} não foi encontrada.`);
  }

  return tarefaEncontrada;
}

function concluirTarefa(codigo) {
  const tarefa = buscarTarefa(codigo);

  if (!tarefa.status) {
    throw new Error(`A tarefa "${tarefa.titulo}" já estava concluída.`);
  }

  tarefa.status = false;
  return tarefa;
}

function alterarPrioridade(codigo, novaPrioridade) {
  const tarefa = buscarTarefa(codigo);
  validarDadosDaTarefa(tarefa.titulo, novaPrioridade);

  tarefa.prioridade = Number(novaPrioridade);
  return tarefa;
}

// ==========================================
// 2. MANIPULAÇÃO DA INTERFACE (DOM)
// ==========================================

const formCadastro = document.getElementById("form-cadastro");
const inputTitulo = document.getElementById("titulo");
const selectPrioridade = document.getElementById("prioridade");
const listaTarefasEl = document.getElementById("lista-tarefas");
const divMensagem = document.getElementById("mensagem");

function exibirMensagem(texto, tipo) {
  divMensagem.textContent = texto;
  divMensagem.className = `mensagem ${tipo}`;

  setTimeout(() => {
    divMensagem.className = "mensagem oculto";
  }, 3500);
}

function renderizarTarefas() {
  const lista = listarTarefas();
  listaTarefasEl.innerHTML = "";

  if (lista.length === 0) {
    listaTarefasEl.innerHTML = "<p style='color: #a1a1aa;'>Nenhuma tarefa cadastrada no momento.</p>";
    return;
  }

  lista.forEach((tarefa) => {
    const li = document.createElement("li");
    li.className = `tarefa-item prioridade-${tarefa.prioridade} ${!tarefa.status ? "concluida" : ""}`;

    const textoStatus = tarefa.status ? "⏳ Em execução" : "✅ Concluída";

    li.innerHTML = `
      <div class="tarefa-info">
        <span class="tarefa-codigo">Código #${tarefa.codigo}</span>
        <div class="tarefa-titulo">${tarefa.titulo}</div>
        <div class="tarefa-status">Status: <strong>${textoStatus}</strong></div>
      </div>

      <div class="tarefa-acoes">
        <select aria-label="Alterar prioridade" onchange="acaoAlterarPrioridade(${tarefa.codigo}, this.value)" ${!tarefa.status ? "disabled" : ""}>
          <option value="1" ${tarefa.prioridade === 1 ? "selected" : ""}>Prioridade 1 (Alta)</option>
          <option value="2" ${tarefa.prioridade === 2 ? "selected" : ""}>Prioridade 2 (Média)</option>
          <option value="3" ${tarefa.prioridade === 3 ? "selected" : ""}>Prioridade 3 (Baixa)</option>
        </select>

        <button class="btn-concluir" onclick="acaoConcluirTarefa(${tarefa.codigo})" ${!tarefa.status ? "disabled" : ""}>
          ${tarefa.status ? "Concluir" : "Concluída"}
        </button>
      </div>
    `;

    listaTarefasEl.appendChild(li);
  });
}

// Evento de envio do formulário
formCadastro.addEventListener("submit", (evento) => {
  evento.preventDefault();

  try {
    const titulo = inputTitulo.value;
    const prioridade = Number(selectPrioridade.value);

    cadastrarTarefa(titulo, prioridade);
    exibirMensagem("Tarefa cadastrada com sucesso!", "sucesso");

    formCadastro.reset();
    selectPrioridade.value = "2";
    renderizarTarefas();
  } catch (erro) {
    exibirMensagem(erro.message, "erro");
  }
});

// Funções chamadas pelos botões da lista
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

// Tarefas iniciais de exemplo para a barbearia
cadastrarTarefa("Esterilizar lâminas e tesouras", 1);
cadastrarTarefa("Corte e barba - Cliente Lucas", 1);
cadastrarTarefa("Repor estoque de pomada modeladora", 2);
renderizarTarefas();
