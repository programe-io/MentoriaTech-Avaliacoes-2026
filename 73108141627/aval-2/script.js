// ==========================================
// 1. COLEÇÃO CENTRAL E GERADOR DE CÓDIGO
// ==========================================
let tarefas = [];
let ultimoCodigo = 0;

// ==========================================
// 2. VALIDAÇÃO DOS DADOS DA TAREFA
// ==========================================
function validarDadosDaTarefa(titulo, prioridade) {
  if (typeof titulo !== "string" || titulo.trim().length < 5) {
    throw new Error("O título deve ter no mínimo cinco caracteres.");
  }

  if (isNaN(prioridade) || prioridade < 1 || prioridade > 3) {
    throw new Error("Informe uma prioridade válida entre 1 e 3.");
  }
}

// ==========================================
// 3. BUSCA E OPERAÇÕES DO SISTEMA (AULA 17)
// ==========================================
function buscarTarefa(codigo) {
  const tarefa = tarefas.find((item) => item.codigo === codigo);
  if (!tarefa) {
    throw new Error(`Código ${codigo} não encontrado.`);
  }
  return tarefa;
}

function cadastrarTarefa(titulo, prioridade) {
  validarDadosDaTarefa(titulo, prioridade);

  ultimoCodigo++;
  const novaTarefa = {
    codigo: ultimoCodigo,
    titulo: titulo.trim(),
    prioridade: prioridade,
    status: true // true = em execução | false = concluída
  };

  tarefas.push(novaTarefa);
  renderizarTarefas();
  return novaTarefa;
}

function listarTarefas() {
  return tarefas;
}

function concluirTarefa(codigo) {
  const tarefa = buscarTarefa(codigo);

  if (!tarefa.status) {
    throw new Error("Esta tarefa já estava concluída.");
  }

  tarefa.status = false;
  renderizarTarefas();
}

function alterarPrioridade(codigo, novaPrioridade) {
  const tarefa = buscarTarefa(codigo);

  // Reaproveita a validação passando o próprio título já validado
  validarDadosDaTarefa(tarefa.titulo, novaPrioridade);

  tarefa.prioridade = novaPrioridade;
  renderizarTarefas();
}

// ==========================================
// 4. INTERFACE E INTERAÇÃO COM A TELA
// ==========================================
const form = document.getElementById("form-tarefa");
const tabelaBody = document.getElementById("tabela-tarefas");
const msgEl = document.getElementById("mensagem");
const contadorEl = document.getElementById("contador-tarefas");

function exibirMensagem(texto, tipo) {
  msgEl.textContent = texto;
  msgEl.className = `mensagem ${tipo}`;
}

function textoPrioridade(nivel) {
  if (nivel === 1) return "1 - Alta";
  if (nivel === 2) return "2 - Média";
  return "3 - Baixa";
}

function renderizarTarefas() {
  const lista = listarTarefas();
  contadorEl.textContent = `${lista.length} ${lista.length === 1 ? "tarefa" : "tarefas"}`;

  if (lista.length === 0) {
    tabelaBody.innerHTML = `<tr><td colspan="5" class="vazio">Nenhuma tarefa cadastrada.</td></tr>`;
    return;
  }

  tabelaBody.innerHTML = lista.map((tarefa) => `
    <tr>
      <td><strong>#${tarefa.codigo}</strong></td>
      <td class="${!tarefa.status ? "tarefa-concluida" : ""}">${tarefa.titulo}</td>
      <td><span class="tag prio-${tarefa.prioridade}">${textoPrioridade(tarefa.prioridade)}</span></td>
      <td>
        <span class="tag ${tarefa.status ? "status-exec" : "status-done"}">
          ${tarefa.status ? "Em execução" : "Concluída"}
        </span>
      </td>
      <td class="acoes">
        <button
          class="btn-acao btn-concluir"
          onclick="acaoConcluir(${tarefa.codigo})"
          ${!tarefa.status ? "disabled" : ""}
        >
          Concluir
        </button>
        <button
          class="btn-acao btn-prioridade"
          onclick="acaoAlterarPrioridade(${tarefa.codigo})"
        >
          Prioridade
        </button>
      </td>
    </tr>
  `).join("");
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const titulo = document.getElementById("titulo").value;
  const prioridade = Number(document.getElementById("prioridade").value);

  try {
    cadastrarTarefa(titulo, prioridade);
    exibirMensagem(`✅ Tarefa "${titulo.trim()}" cadastrada!`, "sucesso");
    form.reset();
    document.getElementById("prioridade").value = "2";
  } catch (erro) {
    exibirMensagem(`❌ ${erro.message}`, "erro");
  }
});

window.acaoConcluir = function(codigo) {
  try {
    concluirTarefa(codigo);
    exibirMensagem(`✅ Tarefa #${codigo} marcada como concluída!`, "sucesso");
  } catch (erro) {
    exibirMensagem(`❌ ${erro.message}`, "erro");
  }
};

window.acaoAlterarPrioridade = function(codigo) {
  const entrada = prompt("Digite a nova prioridade (1 = Alta, 2 = Média, 3 = Baixa):");
  if (entrada === null || entrada.trim() === "") return;

  const novaPrioridade = Number(entrada);
  try {
    alterarPrioridade(codigo, novaPrioridade);
    exibirMensagem(`✅ Prioridade da tarefa #${codigo} atualizada!`, "sucesso");
  } catch (erro) {
    exibirMensagem(`❌ ${erro.message}`, "erro");
  }
};

// Tarefas iniciais para demonstração na pré-visualização
cadastrarTarefa("Revisar fundamentos de JavaScript", 1);
cadastrarTarefa("Organizar repositório de projetos", 2);