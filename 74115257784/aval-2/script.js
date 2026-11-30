let tarefas = [];
let proximoCodigo = 1;

// 1. Cadastrar uma nova tarefa
function cadastrarTarefa() {
  const titulo = prompt("Digite o título da tarefa (mínimo 5 caracteres):");

  if (!titulo || titulo.trim().length < 5) {
    alert("Erro: O título deve ter no mínimo 5 caracteres.");
    return;
  }

  const prioridade = Number(prompt("Digite a prioridade: 1 (Alta), 2 (Média) ou 3 (Baixa):"));

  if (prioridade < 1 || prioridade > 3 || !Number.isInteger(prioridade)) {
    alert("Erro: A prioridade deve ser um número entre 1 e 3.");
    return;
  }

  const novaTarefa = {
    codigo: proximoCodigo++,
    titulo: titulo.trim(),
    prioridade: prioridade,
    concluida: false
  };

  tarefas.push(novaTarefa);
  alert(`Tarefa "${novaTarefa.titulo}" cadastrada com sucesso! (Código: ${novaTarefa.codigo})`);
}

// 2. Listar as tarefas cadastradas
function listarTarefas() {
  if (tarefas.length === 0) {
    alert("Nenhuma tarefa cadastrada no momento.");
    return;
  }

  let listaTexto = "=== LISTA DE TAREFAS ===\n\n";

  for (let i = 0; i < tarefas.length; i++) {
    const t = tarefas[i];
    const status = t.concluida ? "Concluída" : "Pendente";
    listaTexto += `Código: ${t.codigo} | Título: ${t.titulo} | Prioridade: ${t.prioridade} | Status: ${status}\n`;
  }

  alert(listaTexto);
  console.log(listaTexto);
}

// 3. Marcar uma tarefa como concluída
function concluirTarefa() {
  const codigo = Number(prompt("Digite o código da tarefa que deseja concluir:"));
  const tarefa = tarefas.find((t) => t.codigo === codigo);

  if (!tarefa) {
    alert("Erro: Tarefa não encontrada.");
    return;
  }

  tarefa.concluida = true;
  alert(`A tarefa "${tarefa.titulo}" foi marcada como concluída!`);
}

// 4. Alterar a prioridade de uma tarefa
function alterarPrioridade() {
  const codigo = Number(prompt("Digite o código da tarefa para alterar a prioridade:"));
  const tarefa = tarefas.find((t) => t.codigo === codigo);

  if (!tarefa) {
    alert("Erro: Tarefa não encontrada.");
    return;
  }

  const novaPrioridade = Number(prompt("Digite a nova prioridade: 1 (Alta), 2 (Média) ou 3 (Baixa):"));

  if (novaPrioridade < 1 || novaPrioridade > 3 || !Number.isInteger(novaPrioridade)) {
    alert("Erro: A prioridade deve ser um valor entre 1 e 3.");
    return;
  }

  tarefa.prioridade = novaPrioridade;
  alert(`Prioridade da tarefa "${tarefa.titulo}" atualizada para ${novaPrioridade}!`);
}

// Menu principal utilizando DO WHILE e SWITCH (conteúdos vistos no módulo 1)
let opcao;

do {
  opcao = prompt(
    "GERENCIADOR DE TAREFAS\n\n" +
    "1 - Cadastrar nova tarefa\n" +
    "2 - Listar tarefas\n" +
    "3 - Marcar tarefa como concluída\n" +
    "4 - Alterar prioridade\n" +
    "0 - Sair\n\n" +
    "Escolha uma opção:"
  );

  switch (opcao) {
    case "1":
      cadastrarTarefa();
      break;
    case "2":
      listarTarefas();
      break;
    case "3":
      concluirTarefa();
      break;
    case "4":
      alterarPrioridade();
      break;
    case "0":
    case null:
      alert("Encerrando o sistema...");
      break;
    default:
      alert("Opção inválida! Tente novamente.");
  }
} while (opcao !== "0" && opcao !== null);