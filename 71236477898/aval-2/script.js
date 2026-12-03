// Lista que armazena as tarefas cadastradas
const tarefas = [];
let proximoCodigo = 1;

// Valida título (mínimo de 5 caracteres) e prioridade (inteiro entre 1 e 3)
function validarTarefa(titulo, prioridade) {
  if (typeof titulo !== "string" || titulo.trim().length < 5) {
    console.error("Erro: o título deve ter no mínimo 5 caracteres.");
    return false;
  }

  if (!Number.isInteger(prioridade) || prioridade < 1 || prioridade > 3) {
    console.error("Erro: a prioridade deve ser um número inteiro entre 1 (alta) e 3 (baixa).");
    return false;
  }

  return true;
}

// 1. Cadastrar uma nova tarefa
function cadastrarTarefa(titulo, prioridade) {
  if (!validarTarefa(titulo, prioridade)) {
    return null;
  }

  const tarefa = {
    codigo: proximoCodigo++,
    titulo: titulo.trim(),
    prioridade,
    concluida: false
  };

  tarefas.push(tarefa);
  console.log(`Tarefa cadastrada: [${tarefa.codigo}] ${tarefa.titulo} (Prioridade ${tarefa.prioridade}).`);
  return tarefa;
}

// 2. Listar as tarefas cadastradas
function listarTarefas() {
  if (tarefas.length === 0) {
    console.log("Nenhuma tarefa cadastrada.");
    return;
  }

  const descricaoPrioridade = {
    1: "Alta",
    2: "Média",
    3: "Baixa"
  };

  console.log("\n=== Tarefas Cadastradas ===");
  for (const tarefa of tarefas) {
    const status = tarefa.concluida ? "Concluída" : "Pendente";
    console.log(
      `Código: ${tarefa.codigo} | Título: ${tarefa.titulo} | Prioridade: ${tarefa.prioridade} (${descricaoPrioridade[tarefa.prioridade]}) | Status: ${status}`
    );
  }
  console.log("===========================\n");
}

// 3. Marcar uma tarefa como concluída
function marcarComoConcluida(codigo) {
  const tarefa = tarefas.find((item) => item.codigo === codigo);

  if (!tarefa) {
    console.error(`Erro: tarefa de código ${codigo} não encontrada.`);
    return false;
  }

  if (tarefa.concluida) {
    console.log(`Aviso: a tarefa [${tarefa.codigo}] "${tarefa.titulo}" já está concluída.`);
    return true;
  }

  tarefa.concluida = true;
  console.log(`Tarefa [${tarefa.codigo}] "${tarefa.titulo}" marcada como concluída.`);
  return true;
}

// 4. Alterar a prioridade de uma tarefa
function alterarPrioridade(codigo, novaPrioridade) {
  const tarefa = tarefas.find((item) => item.codigo === codigo);

  if (!tarefa) {
    console.error(`Erro: tarefa de código ${codigo} não encontrada.`);
    return false;
  }

  if (!Number.isInteger(novaPrioridade) || novaPrioridade < 1 || novaPrioridade > 3) {
    console.error("Erro: a prioridade deve ser um número inteiro entre 1 (alta) e 3 (baixa).");
    return false;
  }

  tarefa.prioridade = novaPrioridade;
  console.log(`Prioridade da tarefa [${tarefa.codigo}] "${tarefa.titulo}" alterada para ${novaPrioridade}.`);
  return true;
}

// --- Exemplo de execução ---
cadastrarTarefa("ABC", 1);                 // Inválido: título com menos de 5 caracteres
cadastrarTarefa("Revisar código", 4);      // Inválido: prioridade fora de 1 a 3

cadastrarTarefa("Estudar JavaScript", 1);
cadastrarTarefa("Atualizar documentação", 2);
cadastrarTarefa("Limpar arquivos antigos", 3);

listarTarefas();

marcarComoConcluida(1);
alterarPrioridade(3, 1);

listarTarefas();