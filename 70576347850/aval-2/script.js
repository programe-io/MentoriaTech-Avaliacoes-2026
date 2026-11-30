
const tarefas = [];
let proximoCodigo = 1;

function cadastrarTarefa(titulo, prioridade) {
  if (!titulo || titulo.trim().length < 5) {
    console.log("Erro: O título deve ter no mínimo 5 caracteres.");
    return;
  }

  if (prioridade < 1 || prioridade > 3 || !Number.isInteger(prioridade)) {
    console.log("Erro: A prioridade deve ser um número inteiro entre 1 (alta) e 3 (baixa).");
    return;
  }

  const novaTarefa = {
    codigo: proximoCodigo++,
    titulo: titulo.trim(),
    prioridade: prioridade,
    concluida: false
  };

  tarefas.push(novaTarefa);
  console.log(`Tarefa "${novaTarefa.titulo}" cadastrada com sucesso! (Código: ${novaTarefa.codigo})`);
}

function listarTarefas() {
  console.log("\n--- LISTA DE TAREFAS ---");
  
  if (tarefas.length === 0) {
    console.log("Nenhuma tarefa cadastrada no momento.");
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

function concluirTarefa(codigo) {
  const tarefa = tarefas.find((t) => t.codigo === codigo);

  if (!tarefa) {
    console.log(`Erro: Tarefa com código ${codigo} não encontrada.`);
    return;
  }

  tarefa.concluida = true;
  console.log(`Tarefa "${tarefa.titulo}" marcada como concluída!`);
}

function alterarPrioridade(codigo, novaPrioridade) {
  const tarefa = tarefas.find((t) => t.codigo === codigo);

  if (!tarefa) {
    console.log(`Erro: Tarefa com código ${codigo} não encontrada.`);
    return;
  }

  if (novaPrioridade < 1 || novaPrioridade > 3 || !Number.isInteger(novaPrioridade)) {
    console.log("Erro: A nova prioridade deve ser um número inteiro entre 1 (alta) e 3 (baixa).");
    return;
  }

  tarefa.prioridade = novaPrioridade;
  console.log(`Prioridade da tarefa "${tarefa.titulo}" alterada para ${novaPrioridade}.`);
}

cadastrarTarefa("Ler", 1);
cadastrarTarefa("Estudar JavaScript", 5);

cadastrarTarefa("Estudar JavaScript", 1);
cadastrarTarefa("Fazer exercícios da aula", 2);
cadastrarTarefa("Organizar mesa", 3);

listarTarefas();

concluirTarefa(1);

alterarPrioridade(3, 1);

listarTarefas();
