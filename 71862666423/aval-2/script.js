// Lista para armazenar as tarefas
let tarefas = [];
let proximoCodigo = 1;

// 1. Cadastrar uma nova tarefa
function cadastrarTarefa(titulo, prioridade) {
  // Regra 1: O título deve ter no mínimo 5 caracteres
  if (!titulo || titulo.trim().length < 5) {
    console.log("Erro: O título deve ter no mínimo 5 caracteres.");
    return;
  }

  // Regra 2: A prioridade deve ser um valor entre 1 (alta) e 3 (baixa)
  if (prioridade < 1 || prioridade > 3 || !Number.isInteger(prioridade)) {
    console.log("Erro: A prioridade deve ser um número inteiro entre 1 (alta) e 3 (baixa).");
    return;
  }

  const novaTarefa = {
    codigo: proximoCodigo++,
    titulo: titulo.trim(),
    prioridade: prioridade,
    concluida: false // Status inicial de conclusão
  };

  tarefas.push(novaTarefa);
  console.log(`Tarefa "${novaTarefa.titulo}" cadastrada com sucesso! (Código: ${novaTarefa.codigo})`);
}

// 2. Listar as tarefas cadastradas
function listarTarefas() {
  console.log("\n--- LISTA DE TAREFAS ---");
  if (tarefas.length === 0) {
    console.log("Nenhuma tarefa cadastrada.");
    return;
  }

  tarefas.forEach((tarefa) => {
    const status = tarefa.concluida ? "Concluída" : "Pendente";
    console.log(
      `Código: ${tarefa.codigo} | Título: ${tarefa.titulo} | Prioridade: ${tarefa.prioridade} | Status: ${status}`
    );
  });
  console.log("------------------------\n");
}

// 3. Marcar uma tarefa como concluída
function concluirTarefa(codigo) {
  const tarefa = tarefas.find((t) => t.codigo === codigo);

  if (!tarefa) {
    console.log(`Erro: Tarefa com código ${codigo} não encontrada.`);
    return;
  }

  tarefa.concluida = true;
  console.log(`Tarefa "${tarefa.titulo}" (Código: ${codigo}) marcada como concluída!`);
}

// 4. Alterar a prioridade de uma tarefa
function alterarPrioridade(codigo, novaPrioridade) {
  // Validação da nova prioridade
  if (novaPrioridade < 1 || novaPrioridade > 3 || !Number.isInteger(novaPrioridade)) {
    console.log("Erro: A nova prioridade deve ser um valor entre 1 (alta) e 3 (baixa).");
    return;
  }

  const tarefa = tarefas.find((t) => t.codigo === codigo);

  if (!tarefa) {
    console.log(`Erro: Tarefa com código ${codigo} não encontrada.`);
    return;
  }

  tarefa.prioridade = novaPrioridade;
  console.log(`Prioridade da tarefa "${tarefa.titulo}" alterada para ${novaPrioridade}.`);
}

// --- TESTANDO O ALGORITMO ---
cadastrarTarefa("Estudar JS", 1);        // Válida
cadastrarTarefa("Ler", 2);               // Inválida (título curto)
cadastrarTarefa("Fazer exercícios", 5);  // Inválida (prioridade fora de 1 a 3)
cadastrarTarefa("Revisar aula 2.03", 2); // Válida

listarTarefas();

concluirTarefa(1);
alterarPrioridade(2, 1);

listarTarefas();
