let tarefas = [];
let proximoCodigo = 1;

function cadastrarTarefa(titulo, prioridade) {
  if (!titulo || titulo.trim().length < 5) {
    console.log("Erro: O título deve ter no mínimo 5 caracteres.");
    return;
  }

  if (prioridade < 1 || prioridade > 3 || !Number.isInteger(prioridade)) {
    console.log("Erro: A prioridade deve ser um valor inteiro entre 1 (alta) e 3 (baixa).");
    return;
  }

  const novaTarefa = {
    codigo: proximoCodigo++,
    titulo: titulo.trim(),
    prioridade: prioridade,
    concluida: false
  };

  tarefas.push(novaTarefa);
  console.log(`Tarefa "${novaTarefa.titulo}" cadastrada com o código ${novaTarefa.codigo}.`);
}

function listarTarefas() {
  if (tarefas.length === 0) {
    console.log("Nenhuma tarefa cadastrada.");
    return;
  }

  const prioridades = { 1: "Alta", 2: "Média", 3: "Baixa" };

  tarefas.forEach((tarefa) => {
    const status = tarefa.concluida ? "Concluída" : "Pendente";
    console.log(
      `Código: ${tarefa.codigo} | Título: ${tarefa.titulo} | Prioridade: ${tarefa.prioridade} (${prioridades[tarefa.prioridade]}) | Status: ${status}`
    );
  });
}

function concluirTarefa(codigo) {
  const tarefa = tarefas.find((t) => t.codigo === codigo);

  if (!tarefa) {
    console.log(`Erro: Tarefa com código ${codigo} não encontrada.`);
    return;
  }

  tarefa.concluida = true;
  console.log(`Tarefa "${tarefa.titulo}" marcada como concluída.`);
}

function alterarPrioridade(codigo, novaPrioridade) {
  const tarefa = tarefas.find((t) => t.codigo === codigo);

  if (!tarefa) {
    console.log(`Erro: Tarefa com código ${codigo} não encontrada.`);
    return;
  }

  if (novaPrioridade < 1 || novaPrioridade > 3 || !Number.isInteger(novaPrioridade)) {
    console.log("Erro: A prioridade deve ser um valor inteiro entre 1 (alta) e 3 (baixa).");
    return;
  }

  tarefa.prioridade = novaPrioridade;
  console.log(`Prioridade da tarefa "${tarefa.titulo}" alterada para ${novaPrioridade}.`);
}
