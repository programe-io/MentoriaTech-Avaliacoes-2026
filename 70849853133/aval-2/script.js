// Lógica fiel ao documento da Aula 17 adaptada para o navegador

const tarefas = [];
let geradorCodigo = 0;

function validarDadosDaTarefa(titulo, prioridade) {
  if (!titulo || titulo.trim().length < 5) {
    throw new Error("O título deve ter no mínimo cinco caracteres.");
  }

  if (typeof prioridade !== "number" || prioridade < 1 || prioridade > 3) {
    throw new Error("A prioridade deve ser um número entre 1 e 3.");
  }
}

function buscarTarefa(codigo) {
  const tarefa = tarefas.find((item) => item.codigo === codigo);

  if (!tarefa) {
    throw new Error(`Tarefa com o código ${codigo} não foi encontrada.`);
  }

  return tarefa;
}

function cadastrarTarefa(titulo, prioridade) {
  validarDadosDaTarefa(titulo, prioridade);

  geradorCodigo += 1;

  const novaTarefa = {
    codigo: geradorCodigo,
    titulo: titulo.trim(),
    prioridade: prioridade,
    status: true, // true = em execução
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
    throw new Error(`A tarefa de código ${codigo} já estava concluída.`);
  }

  tarefa.status = false; // false = concluída
  return tarefa;
}

function alterarPrioridade(codigo, novaPrioridade) {
  const tarefa = buscarTarefa(codigo);
  validarDadosDaTarefa(tarefa.titulo, novaPrioridade);
  tarefa.prioridade = novaPrioridade;
  return tarefa;
}

// --- Integração com o DOM ---
const formCadastro = document.getElementById("form-cadastro");
const tabelaTarefas = document.getElementById("tabela-tarefas");
const alertaEl = document.getElementById("alerta");
const contadorEl = document.getElementById("contador");

function mostrarAlerta(mensagem, tipo = "sucesso") {
  alertaEl.textContent = mensagem;
  alertaEl.className = `alerta ${tipo}`;
  setTimeout(() => {
    alertaEl.className = "alerta oculto";
  }, 3500);
}

function renderizarTabela() {
  const lista = listarTarefas();
  contadorEl.textContent = `${lista.length} ${lista.length === 1 ? "tarefa" : "tarefas"}`;

  if (lista.length === 0) {
    tabelaTarefas.innerHTML = `<tr><td colspan="5" class="vazio">Nenhuma tarefa cadastrada ainda.</td></tr>`;
    return;
  }

  tabelaTarefas.innerHTML = lista
    .map(
      (tarefa) => `
      <tr>
        <td>#${tarefa.codigo}</td>
        <td>${tarefa.titulo}</td>
        <td>
          <select onchange="handleAlterarPrioridade(${tarefa.codigo}, this.value)" aria-label="Prioridade da tarefa ${tarefa.codigo}">
            <option value="1" ${tarefa.prioridade === 1 ? "selected" : ""}>1 - Alta</option>
            <option value="2" ${tarefa.prioridade === 2 ? "selected" : ""}>2 - Média</option>
            <option value="3" ${tarefa.prioridade === 3 ? "selected" : ""}>3 - Baixa</option>
          </select>
        </td>
        <td>
          <span class="${tarefa.status ? "status-execucao" : "status-concluida"}">
            ${tarefa.status ? "Em execução (true)" : "Concluída (false)"}
          </span>
        </td>
        <td>
          <button
            class="btn-concluir"
            onclick="handleConcluirTarefa(${tarefa.codigo})"
            ${!tarefa.status ? "disabled" : ""}
          >
            ${tarefa.status ? "Concluir" : "Concluída"}
          </button>
        </td>
      </tr>
    `
    )
    .join("");
}

formCadastro.addEventListener("submit", (event) => {
  event.preventDefault();
  const titulo = document.getElementById("titulo").value;
  const prioridade = Number(document.getElementById("prioridade").value);

  try {
    const tarefa = cadastrarTarefa(titulo, prioridade);
    formCadastro.reset();
    document.getElementById("prioridade").value = "2";
    renderizarTabela();
    mostrarAlerta(`Tarefa #${tarefa.codigo} cadastrada com sucesso!`, "sucesso");
  } catch (erro) {
    mostrarAlerta(erro.message, "erro");
  }
});

window.handleConcluirTarefa = function (codigo) {
  try {
    concluirTarefa(codigo);
    renderizarTabela();
    mostrarAlerta(`Tarefa #${codigo} marcada como concluída!`, "sucesso");
  } catch (erro) {
    mostrarAlerta(erro.message, "erro");
  }
};

window.handleAlterarPrioridade = function (codigo, novaPrioridade) {
  try {
    alterarPrioridade(codigo, Number(novaPrioridade));
    renderizarTabela();
    mostrarAlerta(`Prioridade da tarefa #${codigo} atualizada!`, "sucesso");
  } catch (erro) {
    mostrarAlerta(erro.message, "erro");
    renderizarTabela();
  }
};
