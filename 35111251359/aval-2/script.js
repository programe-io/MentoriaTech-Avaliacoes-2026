// Sistema de gerenciamento de tarefas
// Cada tarefa: { codigo, titulo, prioridade (1 = alta ... 3 = baixa), concluida }

const tarefas = [];
let proximoCodigo = 1;

const PRIORIDADES = { 1: "Alta", 2: "Média", 3: "Baixa" };

// ---------- Validações ----------

function tituloValido(titulo) {
  return typeof titulo === "string" && titulo.trim().length >= 5;
}

function prioridadeValida(prioridade) {
  return Number.isInteger(prioridade) && prioridade >= 1 && prioridade <= 3;
}

function buscarTarefa(codigo) {
  return tarefas.find((t) => t.codigo === codigo);
}

// ---------- Funcionalidades ----------

// 1. Cadastrar uma nova tarefa
function cadastrarTarefa(titulo, prioridade) {
  if (!tituloValido(titulo)) {
    console.log("Erro: o título deve ter no mínimo 5 caracteres.");
    return null;
  }
  if (!prioridadeValida(prioridade)) {
    console.log("Erro: a prioridade deve ser um valor entre 1 (alta) e 3 (baixa).");
    return null;
  }

  const tarefa = {
    codigo: proximoCodigo++,
    titulo: titulo.trim(),
    prioridade,
    concluida: false,
  };
  tarefas.push(tarefa);
  console.log(`Tarefa #${tarefa.codigo} cadastrada com sucesso.`);
  return tarefa;
}

// 2. Listar as tarefas cadastradas
function listarTarefas() {
  if (tarefas.length === 0) {
    console.log("Nenhuma tarefa cadastrada.");
    return;
  }
  console.log("\n=== TAREFAS ===");
  tarefas.forEach((t) => {
    const status = t.concluida ? "Concluída" : "Pendente";
    console.log(
      `[${t.codigo}] ${t.titulo} | Prioridade: ${t.prioridade} (${PRIORIDADES[t.prioridade]}) | ${status}`
    );
  });
  console.log("===============\n");
}

// 3. Marcar uma tarefa como concluída
function concluirTarefa(codigo) {
  const tarefa = buscarTarefa(codigo);
  if (!tarefa) {
    console.log(`Erro: tarefa #${codigo} não encontrada.`);
    return false;
  }
  if (tarefa.concluida) {
    console.log(`A tarefa #${codigo} já estava concluída.`);
    return true;
  }
  tarefa.concluida = true;
  console.log(`Tarefa #${codigo} marcada como concluída.`);
  return true;
}

// 4. Alterar a prioridade de uma tarefa
function alterarPrioridade(codigo, novaPrioridade) {
  const tarefa = buscarTarefa(codigo);
  if (!tarefa) {
    console.log(`Erro: tarefa #${codigo} não encontrada.`);
    return false;
  }
  if (!prioridadeValida(novaPrioridade)) {
    console.log("Erro: a prioridade deve ser um valor entre 1 (alta) e 3 (baixa).");
    return false;
  }
  tarefa.prioridade = novaPrioridade;
  console.log(`Prioridade da tarefa #${codigo} alterada para ${novaPrioridade}.`);
  return true;
}

// ---------- Demonstração ----------

cadastrarTarefa("Estudar JavaScript", 1);
cadastrarTarefa("Lavar o carro", 3);
cadastrarTarefa("Ler", 2);                       // inválida: título curto
cadastrarTarefa("Fazer compras", 5);             // inválida: prioridade fora do intervalo
cadastrarTarefa("Entregar o projeto", 2);

listarTarefas();

concluirTarefa(1);
alterarPrioridade(2, 1);
alterarPrioridade(2, 9);                         // inválida
concluirTarefa(99);                              // não existe

listarTarefas();
